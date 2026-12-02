# dsh-math

![tests](https://github.com/VictorKozachek/dsh-math/actions/workflows/tests.yml/badge.svg)
![npm](https://img.shields.io/npm/v/@vkozachek/dsh-math)

A plugin for **DeepSeek Harness** (DSH) that brings LaTeX to the chat:

- renders formulas in **your own messages** — `$...$`, `$$...$$`, `\(...\)`, `\[...\]`;
- adds a **physics macro pack** (`\abs`, `\ket`, `\dv`, `\Tr`, …) and **mhchem** (`\ce{}`);
- turns a formula the built-in renderer could not parse into a **tidy badge** instead of a wall of red source.

English | [Русский](README.ru.md)

## Compatibility

- **DeepSeek Harness Desktop** 0.2.1 — written and tested against it; requires a
  profile that mounts the `ui-chat` client package (`desktop` or `web`);
- Node.js 20+ for development and the test suite;
- no runtime dependencies: KaTeX 0.18.7 and mhchem are vendored into
  `lib/client.js` (0.18.7 is the version the shell itself bundles, so the CSS
  matches exactly).

## Why

Two different problems, one cause — the chat shows formulas in two ways:

1. **User messages are plain text.** DSH renders them with the `UserText`
   primitive (`white-space: pre-wrap`), not markdown. So `$E=mc^2$` typed by you
   stays literal text with dollar signs visible.
2. **Assistant replies are markdown with KaTeX**, but bare KaTeX: `\abs{x}`,
   `\ket{\psi}`, `\ce{H2O}` are unknown commands. The renderer retries with
   `strict: "ignore"` and, failing that, shows the raw source in a red
   `.katex-error` span.

The plugin fixes both: user messages get a matcher + renderer, assistant replies
get a second chance with a wider macro pack.

## What is recognized (user messages)

| Delimiter | Meaning | Notes |
|---|---|---|
| `$tex$` | inline | no space right after the opening `$`; no newline inside; closing `$` must not be followed by a digit (`$5` stays money) |
| `$$tex$$` | display | may span several lines |
| `\(tex\)` | inline | works here because user text has no markdown escaping |
| `\[tex\]` | display | same |

- an escaped `\$` never opens math;
- an unclosed delimiter is not math: leftover text never turns into a formula;
- a formula that KaTeX cannot parse **stays plain text** and the search continues
  after it — no surprises, no broken markup.

## Macro pack

Available in user messages and in the second chance for assistant replies:

| Macro | Renders as | Macro | Renders as |
|---|---|---|---|
| `\abs{x}` | \|x\| | `\Tr A` | Tr A |
| `\norm{x}` | ‖x‖ | `\tr A` | tr A |
| `\ket{\psi}` | \|ψ⟩ | `\dv{f}{x}` | df/dx |
| `\bra{\psi}` | ⟨ψ\| | `\pdv{f}{x}` | ∂f/∂x |
| `\braket{\phi}{\psi}` | ⟨φ\|ψ⟩ | `\dv[2]{f}{x}` | d²f/dx² |
| `\R`, `\C`, `\N`, `\Z`, `\Q` | ℝ, ℂ, ℕ, ℤ, ℚ | `\half` | ½ |
| `\eqdef` | ≝ | `\ip{a}{b}` | ⟨a\|b⟩ |

Also fixed automatically: the common typo `\left{` → `\left\{` and physics-style
derivative orders (`\dv[2]{f}{x}` → `\dfrac{d^2 f}{dx^2}`).

## Chemistry

mhchem is included: `\ce{H2O + CO2 -> H2CO3}`, `\pu{1.5 mol/L}`.

## Assistant replies

- a formula shown as red raw source (`.katex-error`) is re-rendered with the
  plugin's KaTeX and the macro pack — if it succeeds, the red text is replaced by
  the formula and the click-to-copy works as usual;
- if it still cannot be parsed, the raw source is replaced by a compact
  **`formula` badge**: the error is in the tooltip, the source expands on click;
- click on any rendered formula copies its TeX to the clipboard.

## DSH extension points

User messages ride the documented mechanisms (see the `ui-chat` and
`ui-conversation` package docs, section “Sent user text”):

- `ctx.uiConversation.userText.register({ id, order, match(text, from) })` — a
  synchronous matcher returning a candidate `{ id, start, end, data }`;
- the `conversation.user.text.node` slot — the node renderer keyed by the same
  `id`.

Assistant markdown has no documented node-level extension point, and DSH
documentation forbids plugins to import client primitives as modules. So the
second half of the plugin is a careful DOM post-processing pass: it touches only
`.katex-error` and already rendered `.katex` markup, marks everything it changes
with `data-dsh-math-*` attributes and never processes a node twice.

The host half is empty: `lib/index.js` exports `apply() {}`. It exists only so
the row appears in the profile's cordis tree.

## Installation

The plugin installs into a DSH profile (`desktop` or `web`). Tested on
DSH Desktop 0.2.1.

### From npm

```bash
dsh plugin --profile desktop add @vkozachek/dsh-math
```

The plugin manager installs the package and records it in the profile's
`package.json` and `dsh.profile.bundles`; the plugin loads on the next DSH start.

### From GitHub (available now, before the npm release)

```bash
dsh plugin --profile desktop add github:VictorKozachek/dsh-math
```

The plugin manager forwards `add` to pnpm, which understands `github:` specifiers:
the repository is fetched, built files ship as committed, and the bundle row is
recorded in the profile.

### From source

```bash
git clone https://github.com/VictorKozachek/dsh-math.git
cd dsh-math
./install.sh          # default profile: ~/.dsh/profiles/desktop
```

The script backs up the profile manifest, adds the package to `dependencies`
(`link:`) and to `dsh.profile.bundles`, and creates the `node_modules` symlink.
Another profile is selected with a variable:

```bash
DSH_PROFILE_DIR="$HOME/.dsh/profiles/web" ./install.sh
```

### With the CLI from a local checkout

```bash
dsh plugin --profile desktop add /path/to/dsh-math
```

## Verification

1. Send yourself a message with a formula:
   `энергия $E=mc^2$, состояние \(\ket{\psi}\)` — both should render as math.
2. Ask the assistant for a formula with a physics macro: `\abs{x}`, `\ket{\psi}`
   or `\ce{H2O}` — it should render instead of showing red source.
3. Ask for a broken formula — it should appear as a `formula` badge, not as a
   wall of TeX.

## Development

KaTeX must be vendored: client plugins cannot require npm packages, so
`lib/client.js` is a single built file.

```bash
npm install          # dev dependency: katex 0.18.7
npm run build        # src/pure.js + src/client.js + KaTeX + mhchem → lib/client.js
npm test             # node --test test/*.test.mjs
```

- `src/pure.js` — matching and rendering logic, no DOM, no React;
- `src/client.js` — the browser half: `userText` rule, slot renderer, DOM pass;
- `lib/client.js` — built file, committed; CI rebuilds it and fails if the
  committed copy is stale;
- tests: `test/matcher.test.mjs` (rules, macros, mhchem) and
  `test/plugin.test.mjs` (manifest, patch layer, and the built bundle executed in
  an emulated browser with a React stub).

CI runs on GitHub Actions, Node 20/22/24 on Ubuntu and macOS
(`.github/workflows/tests.yml`).

## Limitations

- `\(...\)` and `\[...\]` work in **user** messages only: in assistant replies
  markdown eats the backslash before the plugin ever sees the text;
- assistant replies get the macro pack only as a second chance for formulas the
  shell failed to parse; formulas the shell rendered fine are left as they are
  (but click-to-copy is added);
- no equation numbering or references;
- no `\ce` support in the shell itself: only formulas repaired by the plugin get
  it.

## Uninstall

```bash
./uninstall.sh
```

Or manually: drop `dsh-math` from `dsh.profile.bundles`, remove the symlink from
the profile's `node_modules`, and restart the application.

## License

MIT — see [LICENSE](LICENSE). KaTeX © Khan Academy (MIT) and mhchem (MIT) are
vendored into the built file.
