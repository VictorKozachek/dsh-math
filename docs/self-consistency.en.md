# Self-consistency conditions for the two-sublattice model

This note shows how the branch conditions of the mean-field solution follow from
the model, and how to check every step with the plugin. The commands below are
typed into a DSH chat — the formulas render in the bubble right away.

## Model

Dissertation Hamiltonian (2.1), a uniaxial spin nematic with `S = 1`:

$$
\hat H = -\frac{1}{2}\sum_{n_1,n_2}\left[J_{n_1n_2}\,(\mathbf S_{n_1}\cdot\mathbf S_{n_2}) + K_{n_1n_2}\,(\mathbf S_{n_1}\cdot\mathbf S_{n_2})^2\right] - \frac{\beta}{2}\sum_n\left(S_n^z\right)^2
$$

Two-sublattice version of the task: the `S = 1` sublattice with `J`, `K`, the
`σ = 1/2` sublattice with `J̃`, and the inter-sublattice coupling `A` (no
single-ion anisotropy in the task's formulas):

$$
\hat H = -\frac{1}{2}\sum_{\langle i,j\rangle}\left[J\,\mathbf S_i\cdot\mathbf S_j + K\,(\mathbf S_i\cdot\mathbf S_j)^2\right] - \frac{\tilde J}{2}\sum_{\langle i,j\rangle}\boldsymbol\sigma_i\cdot\boldsymbol\sigma_j - A\sum_{\langle i,j\rangle}\mathbf S_i\cdot\boldsymbol\sigma_j
$$

Mean-field quantities:

$$
H_S = \left(J - \frac{K}{2}\right)\langle S^z\rangle - \frac{A}{2}\langle\sigma^z\rangle,
\qquad
B_2^2 = \frac{K}{2}q_2^2,
\qquad
q_2^2 = m\sin 2\alpha,
\qquad
\langle S^z\rangle = q_2^0 = m\cos 2\alpha .
$$

## Derivation

The self-consistency equation for the angle `α` is
`H_S sin 2α = B₂² cos 2α`, i.e., after substituting `B₂²` and `q₂²`,

$$
H_S\sin 2\alpha - \frac{K}{2}\,m\sin 2\alpha\cos 2\alpha = 0 .
$$

Ask the plugin to factor the left-hand side:

```
= factor(H_S*sin(2*alpha) - (K/2)*m*sin(2*alpha)*cos(2*alpha))
```

It answers with the product and its branches:

$$
\sin 2\alpha\left(H_S - \frac{K}{2}\,m\cos 2\alpha\right) = 0
\quad\Rightarrow\quad
\sin 2\alpha = 0
\quad\text{or}\quad
H_S - \frac{K}{2}\,m\cos 2\alpha = 0 .
$$

* **Branch 1** — `sin 2α = 0`: `α = 0` (collinear phase; the `α = π/2` choice is
  the same state with redefined populations).
* **Branch 2** — `H_S = (K/2)⟨S^z⟩`, because `m cos 2α = ⟨S^z⟩`. Substituting
  `H_S = (J − K/2)⟨S^z⟩ − A⟨σ^z⟩/2` gives

$$
(J - K)\langle S^z\rangle = \frac{A}{2}\langle\sigma^z\rangle .
$$

This is the "nematic" branch: it fixes the ratio of the two sublattice moments.
For `A = −2`, `J = 1.5`, `K = 1` the plugin gives the ratio

```
= -2/(2*(1.5-1))
```

→ `−2`, i.e. `⟨S^z⟩ = −2⟨σ^z⟩`.

## Stationary angles

The same kind of question ("which angle makes the angular part stationary?") is
answered by `#stationary` — it differentiates symbolically and lists the roots
numerically:

```
#stationary sin(2*alpha)^2, alpha, 0, 1.5708
```

→ `4 sin(2α)·cos(2α) = 0` ⇒ `α = 0, 0.785398, 1.5708` — the `π/4` angle of the
spin-nematic phase is one of the stationary angles.

## Note on signs

In the working draft the sign of the `B₂²` term in equation (4) is opposite to
equations (5), (7), (8); the consistent pair is (5)+(7),(8), which matches the
dissertation equation `H sin 2θ = B₂² cos 2θ`. Equation (4) apparently carries a
typo in the sign — this is what the derivation above confirms.
