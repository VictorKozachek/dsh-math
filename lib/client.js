/*!
 * dsh-math — формулы в чате DeepSeek Harness.
 * Собранный файл, не редактировать: источник — src/pure.js + src/client.js,
 * сборка — tools/build.mjs.
 *
 * KaTeX 0.18.7 © Khan Academy, MIT — https://katex.org
 * mhchem — расширение KaTeX, MIT.
 */
(function () {
/* ---- KaTeX 0.18.7: UMD, принудительно глобальная ветка ---- */
(function (module, exports, define, require) {
!function(e,t){"object"==typeof exports&&"object"==typeof module?module.exports=t():"function"==typeof define&&define.amd?define([],t):"object"==typeof exports?exports.katex=t():e.katex=t()}("undefined"!=typeof self?self:this,function(){return function(){"use strict";var e={d:function(t,r){for(var n in r)e.o(r,n)&&!e.o(t,n)&&Object.defineProperty(t,n,{enumerable:!0,get:r[n]})},o:function(e,t){return Object.prototype.hasOwnProperty.call(e,t)}},t={};e.d(t,{default:function(){return po}});class r extends Error{constructor(e,t){let n,o,s="KaTeX parse error: "+e;const i=t&&t.loc;if(i&&i.start<=i.end){const e=i.lexer.input;n=i.start,o=i.end,n===e.length?s+=" at end of input: ":s+=" at position "+(n+1)+": ";const t=e.slice(n,o).replace(/[^]/g,"$&\u0332");let r,a;r=n>15?"\u2026"+e.slice(n-15,n):e.slice(0,n),a=o+15<e.length?e.slice(o,o+15)+"\u2026":e.slice(o),s+=r+t+a}super(s),this.name="ParseError",this.position=void 0,this.length=void 0,this.rawMessage=void 0,Object.setPrototypeOf(this,r.prototype),this.position=n,null!=n&&null!=o&&(this.length=o-n),this.rawMessage=e}}var n=r;const o=/([A-Z])/g,s=e=>e.replace(o,"-$1").toLowerCase(),i={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},a=/[&><"']/g,l=e=>String(e).replace(a,e=>i[e]),c=e=>"ordgroup"===e.type||"color"===e.type?1===e.body.length?c(e.body[0]):e:"font"===e.type?c(e.body):e,h=new Set(["mathord","textord","atom"]),m=e=>h.has(c(e).type),u={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:e=>"#"+e},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(e,t)=>(t.push(e),t)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:e=>Math.max(0,e),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:e=>Math.max(0,e),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:e=>Math.max(0,e),cli:"-e, --max-expand <n>",cliProcessor:e=>"Infinity"===e?1/0:parseInt(e)},globalGroup:{type:"boolean",cli:!1}};function p(e){if(Object.prototype.hasOwnProperty.call(e,"default")&&void 0!==e.default)return e.default;return function(e){if("string"!=typeof e)return e.enum[0];switch(e){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{};default:throw new Error("Unexpected schema type; settings must declare an explicit default.")}}(Array.isArray(e.type)?e.type[0]:e.type)}function d(e,t,r,n){const o=Object.prototype.hasOwnProperty.call(r,t)?r[t]:void 0,s=Object.prototype.hasOwnProperty.call(n,"processor")?n.processor:void 0;e[t]=void 0!==o?s?s(o):o:p(n)}class g{constructor(e){void 0===e&&(e={}),this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,e=e||{};for(const t of Object.keys(u)){const r=u[t];r&&d(this,t,e,r)}}reportNonstrict(e,t,r){let o=this.strict;if("function"==typeof o&&(o=o(e,t,r)),o&&"ignore"!==o){if(!0===o||"error"===o)throw new n("LaTeX-incompatible input and strict mode is set to 'error': "+t+" ["+e+"]",r);"warn"===o?"undefined"!=typeof console&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+t+" ["+e+"]"):"undefined"!=typeof console&&console.warn("LaTeX-incompatible input and strict mode is set to unrecognized '"+o+"': "+t+" ["+e+"]")}}useStrictBehavior(e,t,r){let n=this.strict;if("function"==typeof n)try{n=n(e,t,r)}catch(e){n="error"}return!(!n||"ignore"===n)&&(!0===n||"error"===n||("warn"===n?("undefined"!=typeof console&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+t+" ["+e+"]"),!1):("undefined"!=typeof console&&console.warn("LaTeX-incompatible input and strict mode is set to unrecognized '"+n+"': "+t+" ["+e+"]"),!1)))}isTrusted(e){if("url"in e&&e.url&&!e.protocol){const t=(e=>{const t=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(e);return t?":"!==t[2]?null:/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(t[1])?t[1].toLowerCase():null:"_relative"})(e.url);if(null==t)return!1;e.protocol=t}const t="function"==typeof this.trust?this.trust(e):this.trust;return Boolean(t)}}class f{constructor(e,t,r){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=e,this.size=t,this.cramped=r}sup(){return b[y[this.id]]}sub(){return b[x[this.id]]}fracNum(){return b[w[this.id]]}fracDen(){return b[v[this.id]]}cramp(){return b[k[this.id]]}text(){return b[z[this.id]]}isTight(){return this.size>=2}}const b=[new f(0,0,!1),new f(1,0,!0),new f(2,1,!1),new f(3,1,!0),new f(4,2,!1),new f(5,2,!0),new f(6,3,!1),new f(7,3,!0)],y=[4,5,4,5,6,7,6,7],x=[5,5,5,5,7,7,7,7],w=[2,3,4,5,6,7,6,7],v=[3,3,5,5,7,7,7,7],k=[1,1,3,3,5,5,7,7],z=[0,1,2,3,2,3,2,3];var S={DISPLAY:b[0],TEXT:b[2],SCRIPT:b[4],SCRIPTSCRIPT:b[6]};const M=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];const A=[];function T(e){for(let t=0;t<A.length;t+=2)if(e>=A[t]&&e<=A[t+1])return!0;return!1}M.forEach(e=>e.blocks.forEach(e=>A.push(...e)));const C=e=>e+" "+e,B=80,q={doubleleftarrow:"M262 157\nl10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3\n 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28\n 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5\nc2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5\n 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87\n-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7\n-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z\nm8 0v40h399730v-40zm0 194v40h399730v-40z",doublerightarrow:"M399738 392l\n-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5\n 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88\n-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68\n-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18\n-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782\nc-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3\n-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z",leftarrow:"M400000 241H110l3-3c68.7-52.7 113.7-120\n 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8\n-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247\nc-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208\n 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3\n 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202\n l-3-3h399890zM100 241v40h399900v-40z",leftbrace:"M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117\n-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7\n 5-6 9-10 13-.7 1-7.3 1-20 1H6z",leftbraceunder:"M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13\n 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688\n 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7\n-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z",leftgroup:"M400000 80\nH435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0\n 435 0h399565z",leftgroupunder:"M400000 262\nH435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219\n 435 219h399565z",leftharpoon:"M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3\n-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5\n-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7\n-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z",leftharpoonplus:"M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5\n 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3\n-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7\n-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z\nm0 0v40h400000v-40z",leftharpoondown:"M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333\n 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5\n 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667\n-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z",leftharpoondownplus:"M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12\n 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7\n-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0\nv40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z",lefthook:"M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5\n-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3\n-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21\n 71.5 23h399859zM103 281v-40h399897v40z",leftlinesegment:C("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),leftbracketunder:C("M0 0 h120 V290 H399995 v120 H0z"),leftbracketover:C("M0 440 h120 V150 H399995 v-120 H0z"),leftmapsto:C("M40 281 V448H0V74H40V241H400000v40z"),leftToFrom:"M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23\n-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8\nc28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3\n 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z",longequal:C("M0 50 h400000 v40H0z m0 194h40000v40H0z"),midbrace:"M200428 334\nc-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14\n-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7\n 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11\n 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z",midbraceunder:"M199572 214\nc100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14\n 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3\n 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0\n-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z",oiintSize1:"M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6\n-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z\nm368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8\n60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z",oiintSize2:"M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8\n-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z\nm502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2\nc0 110 84 276 504 276s502.4-166 502.4-276z",oiiintSize1:"M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6\n-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z\nm525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0\n85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z",oiiintSize2:"M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8\n-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z\nm770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1\nc0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z",rightarrow:"M0 241v40h399891c-47.3 35.3-84 78-110 128\n-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20\n 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7\n 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85\n-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5\n-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67\n 151.7 139 205zm0 0v40h399900v-40z",rightbrace:"M400000 542l\n-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5\ns-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1\nc124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z",rightbraceunder:"M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3\n 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237\n-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z",rightgroup:"M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0\n 3-1 3-3v-38c-76-158-257-219-435-219H0z",rightgroupunder:"M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18\n 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z",rightharpoon:"M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3\n-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2\n-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58\n 69.2 92 94.5zm0 0v40h399900v-40z",rightharpoonplus:"M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11\n-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7\n 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z\nm0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z",rightharpoondown:"M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8\n 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5\n-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95\n-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z",rightharpoondownplus:"M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8\n 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3\n 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3\n-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z\nm0-194v40h400000v-40zm0 0v40h400000v-40z",righthook:"M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3\n 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0\n-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21\n 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z",rightlinesegment:C("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),rightbracketunder:C("M399995 0 h-120 V290 H0 v120 H400000z"),rightbracketover:C("M399995 440 h-120 V150 H0 v-120 H399995z"),rightToFrom:"M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23\n 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32\n-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142\n-167z M100 147v40h399900v-40zM0 341v40h399900v-40z",twoheadleftarrow:"M0 167c68 40\n 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69\n-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3\n-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19\n-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101\n 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z",twoheadrightarrow:"M400000 167\nc-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3\n 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42\n 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333\n-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70\n 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z",tilde1:"M200 55.538c-77 0-168 73.953-177 73.953-3 0-7\n-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0\n 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0\n 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128\n-68.267.847-113-73.952-191-73.952z",tilde2:"M344 55.266c-142 0-300.638 81.316-311.5 86.418\n-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9\n 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114\nc1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751\n 181.476 676 181.476c-149 0-189-126.21-332-126.21z",tilde3:"M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457\n-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0\n 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697\n 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696\n -338 0-409-156.573-744-156.573z",tilde4:"M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345\n-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409\n 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9\n 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409\n -175.236-744-175.236z",vec:"M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5\n3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11\n10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63\n-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1\n-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59\nH213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359\nc-16-25.333-24-45-24-59z",widehat1:"M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22\nc-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z",widehat2:"M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z",widehat3:"M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z",widehat4:"M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z",widecheck1:"M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,\n-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z",widecheck2:"M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z",widecheck3:"M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z",widecheck4:"M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z",baraboveleftarrow:"M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202\nc4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5\nc-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130\ns-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47\n121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6\ns2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11\nc0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z\nM100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z",rightarrowabovebar:"M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32\n-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0\n13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39\n-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5\n-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5\n-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67\n151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z",baraboveshortleftharpoon:"M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11\nc1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17\nc2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21\nc-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40\nc-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z\nM0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z",rightharpoonaboveshortbar:"M0,241 l0,40c399126,0,399993,0,399993,0\nc4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,\n-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6\nc-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z\nM0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z",shortbaraboveleftharpoon:"M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11\nc1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,\n1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,\n-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z\nM93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z",shortrightharpoonabovebar:"M53,241l0,40c398570,0,399437,0,399437,0\nc4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,\n-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6\nc-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z\nM500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z"};class I{constructor(e){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=e,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(e){return this.classes.includes(e)}toNode(){const e=document.createDocumentFragment();for(let t=0;t<this.children.length;t++)e.appendChild(this.children[t].toNode());return e}toMarkup(){let e="";for(let t=0;t<this.children.length;t++)e+=this.children[t].toMarkup();return e}toText(){return this.children.map(e=>{if("toText"in e)return e.toText();throw new Error("Expected MathDomNode with toText, got "+e.constructor.name)}).join("")}}const R={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:1.00375,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:1.00375},O={ex:!0,em:!0,mu:!0},E=function(e){return"string"!=typeof e&&(e=e.unit),e in R||e in O||"ex"===e},H=function(e,t){let r;if(e.unit in R)r=R[e.unit]/t.fontMetrics().ptPerEm/t.sizeMultiplier;else if("mu"===e.unit)r=t.fontMetrics().cssEmPerMu;else{let o;if(o=t.style.isTight()?t.havingStyle(t.style.text()):t,"ex"===e.unit)r=o.fontMetrics().xHeight;else{if("em"!==e.unit)throw new n("Invalid unit: '"+e.unit+"'");r=o.fontMetrics().quad}o!==t&&(r*=o.sizeMultiplier/t.sizeMultiplier)}return Math.min(e.number*r,t.maxSize)},N=function(e){return+e.toFixed(4)+"em"},D=function(e){return e.filter(e=>e).join(" ")},L=function(e){let t="";for(const r of Object.keys(e)){const n=e[r];void 0!==n&&(t+=s(r)+":"+n+";")}return t},F=function(e,t,r){if(this.classes=e||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=r||{},t){t.style.isTight()&&this.classes.push("mtight");const e=t.getColor();e&&(this.style.color=e)}},P=function(e){const t=document.createElement(e);t.className=D(this.classes),Object.assign(t.style,this.style);for(const e of Object.keys(this.attributes))t.setAttribute(e,this.attributes[e]);for(let e=0;e<this.children.length;e++)t.appendChild(this.children[e].toNode());return t},V=/[\s"'>/=\x00-\x1f]/,G=function(e){let t="<"+e;this.classes.length&&(t+=' class="'+l(D(this.classes))+'"');const r=L(this.style);r&&(t+=' style="'+l(r)+'"');for(const e of Object.keys(this.attributes)){if(V.test(e))throw new n("Invalid attribute name '"+e+"'");t+=" "+e+'="'+l(this.attributes[e])+'"'}t+=">";for(let e=0;e<this.children.length;e++)t+=this.children[e].toMarkup();return t+="</"+e+">",t};class j{constructor(e,t,r,n){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,this.italic=void 0,F.call(this,e,r,n),this.children=t||[]}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return this.classes.includes(e)}toNode(){return P.call(this,"span")}toMarkup(){return G.call(this,"span")}}class U{constructor(e,t,r,n){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,F.call(this,t,n),this.children=r||[],this.setAttribute("href",e)}setAttribute(e,t){this.attributes[e]=t}hasClass(e){return this.classes.includes(e)}toNode(){return P.call(this,"a")}toMarkup(){return G.call(this,"a")}}class X{constructor(e,t,r){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=t,this.src=e,this.classes=["mord"],this.height=0,this.depth=0,this.maxFontSize=0,this.style=r}hasClass(e){return this.classes.includes(e)}toNode(){const e=document.createElement("img");return e.src=this.src,e.alt=this.alt,e.className="mord",Object.assign(e.style,this.style),e}toMarkup(){let e='<img src="'+l(this.src)+'" alt="'+l(this.alt)+'"';const t=L(this.style);return t&&(e+=' style="'+l(t)+'"'),e+="'/>",e}}const Y={"\xee":"\u0131\u0302","\xef":"\u0131\u0308","\xed":"\u0131\u0301","\xec":"\u0131\u0300"};class W{constructor(e,t,r,n,o,s,i,a){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=e,this.height=t||0,this.depth=r||0,this.italic=n||0,this.skew=o||0,this.width=s||0,this.classes=i||[],this.style=a||{},this.maxFontSize=0;const l=function(e){for(let t=0;t<M.length;t++){const r=M[t];for(let t=0;t<r.blocks.length;t++){const n=r.blocks[t];if(e>=n[0]&&e<=n[1])return r.name}}return null}(this.text.charCodeAt(0));l&&this.classes.push(l+"_fallback"),/[\xee\xef\xed\xec]/.test(this.text)&&(this.text=Y[this.text])}hasClass(e){return this.classes.includes(e)}toNode(){const e=document.createTextNode(this.text);let t=null;return this.italic>0&&(t=document.createElement("span"),t.style.marginRight=N(this.italic)),this.classes.length>0&&(t=t||document.createElement("span"),t.className=D(this.classes)),Object.keys(this.style).length>0&&(t=t||document.createElement("span"),Object.assign(t.style,this.style)),t?(t.appendChild(e),t):e}toMarkup(){let e=!1,t="<span";this.classes.length&&(e=!0,t+=' class="',t+=l(D(this.classes)),t+='"');let r="";this.italic>0&&(r+="margin-right:"+N(this.italic)+";"),r+=L(this.style),r&&(e=!0,t+=' style="'+l(r)+'"');const n=l(this.text);return e?(t+=">",t+=n,t+="</span>",t):n}}class _{constructor(e,t){this.children=void 0,this.attributes=void 0,this.children=e||[],this.attributes=t||{}}toNode(){const e=document.createElementNS("http://www.w3.org/2000/svg","svg");for(const t of Object.keys(this.attributes))e.setAttribute(t,this.attributes[t]);for(let t=0;t<this.children.length;t++)e.appendChild(this.children[t].toNode());return e}toMarkup(){let e='<svg xmlns="http://www.w3.org/2000/svg"';for(const t of Object.keys(this.attributes))e+=" "+t+'="'+l(this.attributes[t])+'"';e+=">";for(let t=0;t<this.children.length;t++)e+=this.children[t].toMarkup();return e+="</svg>",e}}class ${constructor(e,t){this.pathName=void 0,this.alternate=void 0,this.pathName=e,this.alternate=t}toNode(){const e=document.createElementNS("http://www.w3.org/2000/svg","path");return this.alternate?e.setAttribute("d",this.alternate):e.setAttribute("d",q[this.pathName]),e}toMarkup(){return this.alternate?'<path d="'+l(this.alternate)+'"/>':'<path d="'+l(q[this.pathName])+'"/>'}}class Z{constructor(e){this.attributes=void 0,this.attributes=e||{}}toNode(){const e=document.createElementNS("http://www.w3.org/2000/svg","line");for(const t of Object.keys(this.attributes))e.setAttribute(t,this.attributes[t]);return e}toMarkup(){let e="<line";for(const t of Object.keys(this.attributes))e+=" "+t+'="'+l(this.attributes[t])+'"';return e+="/>",e}}var K={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}};const J={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},Q={"\xc5":"A","\xd0":"D","\xde":"o","\xe5":"a","\xf0":"d","\xfe":"o","\u0410":"A","\u0411":"B","\u0412":"B","\u0413":"F","\u0414":"A","\u0415":"E","\u0416":"K","\u0417":"3","\u0418":"N","\u0419":"N","\u041a":"K","\u041b":"N","\u041c":"M","\u041d":"H","\u041e":"O","\u041f":"N","\u0420":"P","\u0421":"C","\u0422":"T","\u0423":"y","\u0424":"O","\u0425":"X","\u0426":"U","\u0427":"h","\u0428":"W","\u0429":"W","\u042a":"B","\u042b":"X","\u042c":"B","\u042d":"3","\u042e":"X","\u042f":"R","\u0430":"a","\u0431":"b","\u0432":"a","\u0433":"r","\u0434":"y","\u0435":"e","\u0436":"m","\u0437":"e","\u0438":"n","\u0439":"n","\u043a":"n","\u043b":"n","\u043c":"m","\u043d":"n","\u043e":"o","\u043f":"n","\u0440":"p","\u0441":"c","\u0442":"o","\u0443":"y","\u0444":"b","\u0445":"x","\u0446":"n","\u0447":"n","\u0448":"w","\u0449":"w","\u044a":"a","\u044b":"m","\u044c":"a","\u044d":"e","\u044e":"m","\u044f":"r"};function ee(e,t,r){if(!K[t])throw new Error("Font metrics not found for font: "+t+".");let n=e.charCodeAt(0),o=K[t][n];if(!o&&e[0]in Q&&(n=Q[e[0]].charCodeAt(0),o=K[t][n]),o||"text"!==r||T(n)&&(o=K[t][77]),o)return{depth:o[0],height:o[1],italic:o[2],skew:o[3],width:o[4]}}const te={};const re={math:{},text:{}};var ne=re;function oe(e,t,r,n,o,s){re[e][o]={font:t,group:r,replace:n},s&&n&&(re[e][n]=re[e][o])}const se="math",ie="text",ae="main",le="ams",ce="accent-token",he="bin",me="close",ue="inner",pe="mathord",de="op-token",ge="open",fe="punct",be="rel",ye="spacing",xe="textord";oe(se,ae,be,"\u2261","\\equiv",!0),oe(se,ae,be,"\u227a","\\prec",!0),oe(se,ae,be,"\u227b","\\succ",!0),oe(se,ae,be,"\u223c","\\sim",!0),oe(se,ae,be,"\u22a5","\\perp"),oe(se,ae,be,"\u2aaf","\\preceq",!0),oe(se,ae,be,"\u2ab0","\\succeq",!0),oe(se,ae,be,"\u2243","\\simeq",!0),oe(se,ae,be,"\u2223","\\mid",!0),oe(se,ae,be,"\u226a","\\ll",!0),oe(se,ae,be,"\u226b","\\gg",!0),oe(se,ae,be,"\u224d","\\asymp",!0),oe(se,ae,be,"\u2225","\\parallel"),oe(se,ae,be,"\u22c8","\\bowtie",!0),oe(se,ae,be,"\u2323","\\smile",!0),oe(se,ae,be,"\u2291","\\sqsubseteq",!0),oe(se,ae,be,"\u2292","\\sqsupseteq",!0),oe(se,ae,be,"\u2250","\\doteq",!0),oe(se,ae,be,"\u2322","\\frown",!0),oe(se,ae,be,"\u220b","\\ni",!0),oe(se,ae,be,"\u221d","\\propto",!0),oe(se,ae,be,"\u22a2","\\vdash",!0),oe(se,ae,be,"\u22a3","\\dashv",!0),oe(se,ae,be,"\u220b","\\owns"),oe(se,ae,fe,".","\\ldotp"),oe(se,ae,fe,"\u22c5","\\cdotp"),oe(se,ae,fe,"\u22c5","\xb7"),oe(ie,ae,xe,"\u22c5","\xb7"),oe(se,ae,xe,"#","\\#"),oe(ie,ae,xe,"#","\\#"),oe(se,ae,xe,"&","\\&"),oe(ie,ae,xe,"&","\\&"),oe(se,ae,xe,"\u2135","\\aleph",!0),oe(se,ae,xe,"\u2200","\\forall",!0),oe(se,ae,xe,"\u210f","\\hbar",!0),oe(se,ae,xe,"\u2203","\\exists",!0),oe(se,ae,xe,"\u2207","\\nabla",!0),oe(se,ae,xe,"\u266d","\\flat",!0),oe(se,ae,xe,"\u2113","\\ell",!0),oe(se,ae,xe,"\u266e","\\natural",!0),oe(se,ae,xe,"\u2663","\\clubsuit",!0),oe(se,ae,xe,"\u2118","\\wp",!0),oe(se,ae,xe,"\u266f","\\sharp",!0),oe(se,ae,xe,"\u2662","\\diamondsuit",!0),oe(se,ae,xe,"\u211c","\\Re",!0),oe(se,ae,xe,"\u2661","\\heartsuit",!0),oe(se,ae,xe,"\u2111","\\Im",!0),oe(se,ae,xe,"\u2660","\\spadesuit",!0),oe(se,ae,xe,"\xa7","\\S",!0),oe(ie,ae,xe,"\xa7","\\S"),oe(se,ae,xe,"\xb6","\\P",!0),oe(ie,ae,xe,"\xb6","\\P"),oe(se,ae,xe,"\u2020","\\dag"),oe(ie,ae,xe,"\u2020","\\dag"),oe(ie,ae,xe,"\u2020","\\textdagger"),oe(se,ae,xe,"\u2021","\\ddag"),oe(ie,ae,xe,"\u2021","\\ddag"),oe(ie,ae,xe,"\u2021","\\textdaggerdbl"),oe(se,ae,me,"\u23b1","\\rmoustache",!0),oe(se,ae,ge,"\u23b0","\\lmoustache",!0),oe(se,ae,me,"\u27ef","\\rgroup",!0),oe(se,ae,ge,"\u27ee","\\lgroup",!0),oe(se,ae,he,"\u2213","\\mp",!0),oe(se,ae,he,"\u2296","\\ominus",!0),oe(se,ae,he,"\u228e","\\uplus",!0),oe(se,ae,he,"\u2293","\\sqcap",!0),oe(se,ae,he,"\u2217","\\ast"),oe(se,ae,he,"\u2294","\\sqcup",!0),oe(se,ae,he,"\u25ef","\\bigcirc",!0),oe(se,ae,he,"\u2219","\\bullet",!0),oe(se,ae,he,"\u2021","\\ddagger"),oe(se,ae,he,"\u2240","\\wr",!0),oe(se,ae,he,"\u2a3f","\\amalg"),oe(se,ae,he,"&","\\And"),oe(se,ae,be,"\u27f5","\\longleftarrow",!0),oe(se,ae,be,"\u21d0","\\Leftarrow",!0),oe(se,ae,be,"\u27f8","\\Longleftarrow",!0),oe(se,ae,be,"\u27f6","\\longrightarrow",!0),oe(se,ae,be,"\u21d2","\\Rightarrow",!0),oe(se,ae,be,"\u27f9","\\Longrightarrow",!0),oe(se,ae,be,"\u2194","\\leftrightarrow",!0),oe(se,ae,be,"\u27f7","\\longleftrightarrow",!0),oe(se,ae,be,"\u21d4","\\Leftrightarrow",!0),oe(se,ae,be,"\u27fa","\\Longleftrightarrow",!0),oe(se,ae,be,"\u21a6","\\mapsto",!0),oe(se,ae,be,"\u27fc","\\longmapsto",!0),oe(se,ae,be,"\u2197","\\nearrow",!0),oe(se,ae,be,"\u21a9","\\hookleftarrow",!0),oe(se,ae,be,"\u21aa","\\hookrightarrow",!0),oe(se,ae,be,"\u2198","\\searrow",!0),oe(se,ae,be,"\u21bc","\\leftharpoonup",!0),oe(se,ae,be,"\u21c0","\\rightharpoonup",!0),oe(se,ae,be,"\u2199","\\swarrow",!0),oe(se,ae,be,"\u21bd","\\leftharpoondown",!0),oe(se,ae,be,"\u21c1","\\rightharpoondown",!0),oe(se,ae,be,"\u2196","\\nwarrow",!0),oe(se,ae,be,"\u21cc","\\rightleftharpoons",!0),oe(se,le,be,"\u226e","\\nless",!0),oe(se,le,be,"\ue010","\\@nleqslant"),oe(se,le,be,"\ue011","\\@nleqq"),oe(se,le,be,"\u2a87","\\lneq",!0),oe(se,le,be,"\u2268","\\lneqq",!0),oe(se,le,be,"\ue00c","\\@lvertneqq"),oe(se,le,be,"\u22e6","\\lnsim",!0),oe(se,le,be,"\u2a89","\\lnapprox",!0),oe(se,le,be,"\u2280","\\nprec",!0),oe(se,le,be,"\u22e0","\\npreceq",!0),oe(se,le,be,"\u22e8","\\precnsim",!0),oe(se,le,be,"\u2ab9","\\precnapprox",!0),oe(se,le,be,"\u2241","\\nsim",!0),oe(se,le,be,"\ue006","\\@nshortmid"),oe(se,le,be,"\u2224","\\nmid",!0),oe(se,le,be,"\u22ac","\\nvdash",!0),oe(se,le,be,"\u22ad","\\nvDash",!0),oe(se,le,be,"\u22ea","\\ntriangleleft"),oe(se,le,be,"\u22ec","\\ntrianglelefteq",!0),oe(se,le,be,"\u228a","\\subsetneq",!0),oe(se,le,be,"\ue01a","\\@varsubsetneq"),oe(se,le,be,"\u2acb","\\subsetneqq",!0),oe(se,le,be,"\ue017","\\@varsubsetneqq"),oe(se,le,be,"\u226f","\\ngtr",!0),oe(se,le,be,"\ue00f","\\@ngeqslant"),oe(se,le,be,"\ue00e","\\@ngeqq"),oe(se,le,be,"\u2a88","\\gneq",!0),oe(se,le,be,"\u2269","\\gneqq",!0),oe(se,le,be,"\ue00d","\\@gvertneqq"),oe(se,le,be,"\u22e7","\\gnsim",!0),oe(se,le,be,"\u2a8a","\\gnapprox",!0),oe(se,le,be,"\u2281","\\nsucc",!0),oe(se,le,be,"\u22e1","\\nsucceq",!0),oe(se,le,be,"\u22e9","\\succnsim",!0),oe(se,le,be,"\u2aba","\\succnapprox",!0),oe(se,le,be,"\u2246","\\ncong",!0),oe(se,le,be,"\ue007","\\@nshortparallel"),oe(se,le,be,"\u2226","\\nparallel",!0),oe(se,le,be,"\u22af","\\nVDash",!0),oe(se,le,be,"\u22eb","\\ntriangleright"),oe(se,le,be,"\u22ed","\\ntrianglerighteq",!0),oe(se,le,be,"\ue018","\\@nsupseteqq"),oe(se,le,be,"\u228b","\\supsetneq",!0),oe(se,le,be,"\ue01b","\\@varsupsetneq"),oe(se,le,be,"\u2acc","\\supsetneqq",!0),oe(se,le,be,"\ue019","\\@varsupsetneqq"),oe(se,le,be,"\u22ae","\\nVdash",!0),oe(se,le,be,"\u2ab5","\\precneqq",!0),oe(se,le,be,"\u2ab6","\\succneqq",!0),oe(se,le,be,"\ue016","\\@nsubseteqq"),oe(se,le,he,"\u22b4","\\unlhd"),oe(se,le,he,"\u22b5","\\unrhd"),oe(se,le,be,"\u219a","\\nleftarrow",!0),oe(se,le,be,"\u219b","\\nrightarrow",!0),oe(se,le,be,"\u21cd","\\nLeftarrow",!0),oe(se,le,be,"\u21cf","\\nRightarrow",!0),oe(se,le,be,"\u21ae","\\nleftrightarrow",!0),oe(se,le,be,"\u21ce","\\nLeftrightarrow",!0),oe(se,le,be,"\u25b3","\\vartriangle"),oe(se,le,xe,"\u210f","\\hslash"),oe(se,le,xe,"\u25bd","\\triangledown"),oe(se,le,xe,"\u25ca","\\lozenge"),oe(se,le,xe,"\u24c8","\\circledS"),oe(se,le,xe,"\xae","\\circledR"),oe(ie,le,xe,"\xae","\\circledR"),oe(se,le,xe,"\u2221","\\measuredangle",!0),oe(se,le,xe,"\u2204","\\nexists"),oe(se,le,xe,"\u2127","\\mho"),oe(se,le,xe,"\u2132","\\Finv",!0),oe(se,le,xe,"\u2141","\\Game",!0),oe(se,le,xe,"\u2035","\\backprime"),oe(se,le,xe,"\u25b2","\\blacktriangle"),oe(se,le,xe,"\u25bc","\\blacktriangledown"),oe(se,le,xe,"\u25a0","\\blacksquare"),oe(se,le,xe,"\u29eb","\\blacklozenge"),oe(se,le,xe,"\u2605","\\bigstar"),oe(se,le,xe,"\u2222","\\sphericalangle",!0),oe(se,le,xe,"\u2201","\\complement",!0),oe(se,le,xe,"\xf0","\\eth",!0),oe(ie,ae,xe,"\xf0","\xf0"),oe(se,le,xe,"\u2571","\\diagup"),oe(se,le,xe,"\u2572","\\diagdown"),oe(se,le,xe,"\u25a1","\\square"),oe(se,le,xe,"\u25a1","\\Box"),oe(se,le,xe,"\u25ca","\\Diamond"),oe(se,le,xe,"\xa5","\\yen",!0),oe(ie,le,xe,"\xa5","\\yen",!0),oe(se,le,xe,"\u2713","\\checkmark",!0),oe(ie,le,xe,"\u2713","\\checkmark"),oe(se,le,xe,"\u2136","\\beth",!0),oe(se,le,xe,"\u2138","\\daleth",!0),oe(se,le,xe,"\u2137","\\gimel",!0),oe(se,le,xe,"\u03dd","\\digamma",!0),oe(se,le,xe,"\u03f0","\\varkappa"),oe(se,le,ge,"\u250c","\\@ulcorner",!0),oe(se,le,me,"\u2510","\\@urcorner",!0),oe(se,le,ge,"\u2514","\\@llcorner",!0),oe(se,le,me,"\u2518","\\@lrcorner",!0),oe(se,le,be,"\u2266","\\leqq",!0),oe(se,le,be,"\u2a7d","\\leqslant",!0),oe(se,le,be,"\u2a95","\\eqslantless",!0),oe(se,le,be,"\u2272","\\lesssim",!0),oe(se,le,be,"\u2a85","\\lessapprox",!0),oe(se,le,be,"\u224a","\\approxeq",!0),oe(se,le,he,"\u22d6","\\lessdot"),oe(se,le,be,"\u22d8","\\lll",!0),oe(se,le,be,"\u2276","\\lessgtr",!0),oe(se,le,be,"\u22da","\\lesseqgtr",!0),oe(se,le,be,"\u2a8b","\\lesseqqgtr",!0),oe(se,le,be,"\u2251","\\doteqdot"),oe(se,le,be,"\u2253","\\risingdotseq",!0),oe(se,le,be,"\u2252","\\fallingdotseq",!0),oe(se,le,be,"\u223d","\\backsim",!0),oe(se,le,be,"\u22cd","\\backsimeq",!0),oe(se,le,be,"\u2ac5","\\subseteqq",!0),oe(se,le,be,"\u22d0","\\Subset",!0),oe(se,le,be,"\u228f","\\sqsubset",!0),oe(se,le,be,"\u227c","\\preccurlyeq",!0),oe(se,le,be,"\u22de","\\curlyeqprec",!0),oe(se,le,be,"\u227e","\\precsim",!0),oe(se,le,be,"\u2ab7","\\precapprox",!0),oe(se,le,be,"\u22b2","\\vartriangleleft"),oe(se,le,be,"\u22b4","\\trianglelefteq"),oe(se,le,be,"\u22a8","\\vDash",!0),oe(se,le,be,"\u22aa","\\Vvdash",!0),oe(se,le,be,"\u2323","\\smallsmile"),oe(se,le,be,"\u2322","\\smallfrown"),oe(se,le,be,"\u224f","\\bumpeq",!0),oe(se,le,be,"\u224e","\\Bumpeq",!0),oe(se,le,be,"\u2267","\\geqq",!0),oe(se,le,be,"\u2a7e","\\geqslant",!0),oe(se,le,be,"\u2a96","\\eqslantgtr",!0),oe(se,le,be,"\u2273","\\gtrsim",!0),oe(se,le,be,"\u2a86","\\gtrapprox",!0),oe(se,le,he,"\u22d7","\\gtrdot"),oe(se,le,be,"\u22d9","\\ggg",!0),oe(se,le,be,"\u2277","\\gtrless",!0),oe(se,le,be,"\u22db","\\gtreqless",!0),oe(se,le,be,"\u2a8c","\\gtreqqless",!0),oe(se,le,be,"\u2256","\\eqcirc",!0),oe(se,le,be,"\u2257","\\circeq",!0),oe(se,le,be,"\u225c","\\triangleq",!0),oe(se,le,be,"\u223c","\\thicksim"),oe(se,le,be,"\u2248","\\thickapprox"),oe(se,le,be,"\u2ac6","\\supseteqq",!0),oe(se,le,be,"\u22d1","\\Supset",!0),oe(se,le,be,"\u2290","\\sqsupset",!0),oe(se,le,be,"\u227d","\\succcurlyeq",!0),oe(se,le,be,"\u22df","\\curlyeqsucc",!0),oe(se,le,be,"\u227f","\\succsim",!0),oe(se,le,be,"\u2ab8","\\succapprox",!0),oe(se,le,be,"\u22b3","\\vartriangleright"),oe(se,le,be,"\u22b5","\\trianglerighteq"),oe(se,le,be,"\u22a9","\\Vdash",!0),oe(se,le,be,"\u2223","\\shortmid"),oe(se,le,be,"\u2225","\\shortparallel"),oe(se,le,be,"\u226c","\\between",!0),oe(se,le,be,"\u22d4","\\pitchfork",!0),oe(se,le,be,"\u221d","\\varpropto"),oe(se,le,be,"\u25c0","\\blacktriangleleft"),oe(se,le,be,"\u2234","\\therefore",!0),oe(se,le,be,"\u220d","\\backepsilon"),oe(se,le,be,"\u25b6","\\blacktriangleright"),oe(se,le,be,"\u2235","\\because",!0),oe(se,le,be,"\u22d8","\\llless"),oe(se,le,be,"\u22d9","\\gggtr"),oe(se,le,he,"\u22b2","\\lhd"),oe(se,le,he,"\u22b3","\\rhd"),oe(se,le,be,"\u2242","\\eqsim",!0),oe(se,ae,be,"\u22c8","\\Join"),oe(se,le,be,"\u2251","\\Doteq",!0),oe(se,le,he,"\u2214","\\dotplus",!0),oe(se,le,he,"\u2216","\\smallsetminus"),oe(se,le,he,"\u22d2","\\Cap",!0),oe(se,le,he,"\u22d3","\\Cup",!0),oe(se,le,he,"\u2a5e","\\doublebarwedge",!0),oe(se,le,he,"\u229f","\\boxminus",!0),oe(se,le,he,"\u229e","\\boxplus",!0),oe(se,le,he,"\u22c7","\\divideontimes",!0),oe(se,le,he,"\u22c9","\\ltimes",!0),oe(se,le,he,"\u22ca","\\rtimes",!0),oe(se,le,he,"\u22cb","\\leftthreetimes",!0),oe(se,le,he,"\u22cc","\\rightthreetimes",!0),oe(se,le,he,"\u22cf","\\curlywedge",!0),oe(se,le,he,"\u22ce","\\curlyvee",!0),oe(se,le,he,"\u229d","\\circleddash",!0),oe(se,le,he,"\u229b","\\circledast",!0),oe(se,le,he,"\u22c5","\\centerdot"),oe(se,le,he,"\u22ba","\\intercal",!0),oe(se,le,he,"\u22d2","\\doublecap"),oe(se,le,he,"\u22d3","\\doublecup"),oe(se,le,he,"\u22a0","\\boxtimes",!0),oe(se,le,be,"\u21e2","\\dashrightarrow",!0),oe(se,le,be,"\u21e0","\\dashleftarrow",!0),oe(se,le,be,"\u21c7","\\leftleftarrows",!0),oe(se,le,be,"\u21c6","\\leftrightarrows",!0),oe(se,le,be,"\u21da","\\Lleftarrow",!0),oe(se,le,be,"\u219e","\\twoheadleftarrow",!0),oe(se,le,be,"\u21a2","\\leftarrowtail",!0),oe(se,le,be,"\u21ab","\\looparrowleft",!0),oe(se,le,be,"\u21cb","\\leftrightharpoons",!0),oe(se,le,be,"\u21b6","\\curvearrowleft",!0),oe(se,le,be,"\u21ba","\\circlearrowleft",!0),oe(se,le,be,"\u21b0","\\Lsh",!0),oe(se,le,be,"\u21c8","\\upuparrows",!0),oe(se,le,be,"\u21bf","\\upharpoonleft",!0),oe(se,le,be,"\u21c3","\\downharpoonleft",!0),oe(se,ae,be,"\u22b6","\\origof",!0),oe(se,ae,be,"\u22b7","\\imageof",!0),oe(se,le,be,"\u22b8","\\multimap",!0),oe(se,le,be,"\u21ad","\\leftrightsquigarrow",!0),oe(se,le,be,"\u21c9","\\rightrightarrows",!0),oe(se,le,be,"\u21c4","\\rightleftarrows",!0),oe(se,le,be,"\u21a0","\\twoheadrightarrow",!0),oe(se,le,be,"\u21a3","\\rightarrowtail",!0),oe(se,le,be,"\u21ac","\\looparrowright",!0),oe(se,le,be,"\u21b7","\\curvearrowright",!0),oe(se,le,be,"\u21bb","\\circlearrowright",!0),oe(se,le,be,"\u21b1","\\Rsh",!0),oe(se,le,be,"\u21ca","\\downdownarrows",!0),oe(se,le,be,"\u21be","\\upharpoonright",!0),oe(se,le,be,"\u21c2","\\downharpoonright",!0),oe(se,le,be,"\u21dd","\\rightsquigarrow",!0),oe(se,le,be,"\u21dd","\\leadsto"),oe(se,le,be,"\u21db","\\Rrightarrow",!0),oe(se,le,be,"\u21be","\\restriction"),oe(se,ae,xe,"\u2018","`"),oe(se,ae,xe,"$","\\$"),oe(ie,ae,xe,"$","\\$"),oe(ie,ae,xe,"$","\\textdollar"),oe(se,ae,xe,"%","\\%"),oe(ie,ae,xe,"%","\\%"),oe(se,ae,xe,"_","\\_"),oe(ie,ae,xe,"_","\\_"),oe(ie,ae,xe,"_","\\textunderscore"),oe(se,ae,xe,"\u2220","\\angle",!0),oe(se,ae,xe,"\u221e","\\infty",!0),oe(se,ae,xe,"\u2032","\\prime"),oe(se,ae,xe,"\u25b3","\\triangle"),oe(se,ae,xe,"\u0393","\\Gamma",!0),oe(se,ae,xe,"\u0394","\\Delta",!0),oe(se,ae,xe,"\u0398","\\Theta",!0),oe(se,ae,xe,"\u039b","\\Lambda",!0),oe(se,ae,xe,"\u039e","\\Xi",!0),oe(se,ae,xe,"\u03a0","\\Pi",!0),oe(se,ae,xe,"\u03a3","\\Sigma",!0),oe(se,ae,xe,"\u03a5","\\Upsilon",!0),oe(se,ae,xe,"\u03a6","\\Phi",!0),oe(se,ae,xe,"\u03a8","\\Psi",!0),oe(se,ae,xe,"\u03a9","\\Omega",!0),oe(se,ae,xe,"A","\u0391"),oe(se,ae,xe,"B","\u0392"),oe(se,ae,xe,"E","\u0395"),oe(se,ae,xe,"Z","\u0396"),oe(se,ae,xe,"H","\u0397"),oe(se,ae,xe,"I","\u0399"),oe(se,ae,xe,"K","\u039a"),oe(se,ae,xe,"M","\u039c"),oe(se,ae,xe,"N","\u039d"),oe(se,ae,xe,"O","\u039f"),oe(se,ae,xe,"P","\u03a1"),oe(se,ae,xe,"T","\u03a4"),oe(se,ae,xe,"X","\u03a7"),oe(se,ae,xe,"\xac","\\neg",!0),oe(se,ae,xe,"\xac","\\lnot"),oe(se,ae,xe,"\u22a4","\\top"),oe(se,ae,xe,"\u22a5","\\bot"),oe(se,ae,xe,"\u2205","\\emptyset"),oe(se,le,xe,"\u2205","\\varnothing"),oe(se,ae,pe,"\u03b1","\\alpha",!0),oe(se,ae,pe,"\u03b2","\\beta",!0),oe(se,ae,pe,"\u03b3","\\gamma",!0),oe(se,ae,pe,"\u03b4","\\delta",!0),oe(se,ae,pe,"\u03f5","\\epsilon",!0),oe(se,ae,pe,"\u03b6","\\zeta",!0),oe(se,ae,pe,"\u03b7","\\eta",!0),oe(se,ae,pe,"\u03b8","\\theta",!0),oe(se,ae,pe,"\u03b9","\\iota",!0),oe(se,ae,pe,"\u03ba","\\kappa",!0),oe(se,ae,pe,"\u03bb","\\lambda",!0),oe(se,ae,pe,"\u03bc","\\mu",!0),oe(se,ae,pe,"\u03bd","\\nu",!0),oe(se,ae,pe,"\u03be","\\xi",!0),oe(se,ae,pe,"\u03bf","\\omicron",!0),oe(se,ae,pe,"\u03c0","\\pi",!0),oe(se,ae,pe,"\u03c1","\\rho",!0),oe(se,ae,pe,"\u03c3","\\sigma",!0),oe(se,ae,pe,"\u03c4","\\tau",!0),oe(se,ae,pe,"\u03c5","\\upsilon",!0),oe(se,ae,pe,"\u03d5","\\phi",!0),oe(se,ae,pe,"\u03c7","\\chi",!0),oe(se,ae,pe,"\u03c8","\\psi",!0),oe(se,ae,pe,"\u03c9","\\omega",!0),oe(se,ae,pe,"\u03b5","\\varepsilon",!0),oe(se,ae,pe,"\u03d1","\\vartheta",!0),oe(se,ae,pe,"\u03d6","\\varpi",!0),oe(se,ae,pe,"\u03f1","\\varrho",!0),oe(se,ae,pe,"\u03c2","\\varsigma",!0),oe(se,ae,pe,"\u03c6","\\varphi",!0),oe(se,ae,he,"\u2217","*",!0),oe(se,ae,he,"+","+"),oe(se,ae,he,"\u2212","-",!0),oe(se,ae,he,"\u22c5","\\cdot",!0),oe(se,ae,he,"\u2218","\\circ",!0),oe(se,ae,he,"\xf7","\\div",!0),oe(se,ae,he,"\xb1","\\pm",!0),oe(se,ae,he,"\xd7","\\times",!0),oe(se,ae,he,"\u2229","\\cap",!0),oe(se,ae,he,"\u222a","\\cup",!0),oe(se,ae,he,"\u2216","\\setminus",!0),oe(se,ae,he,"\u2227","\\land"),oe(se,ae,he,"\u2228","\\lor"),oe(se,ae,he,"\u2227","\\wedge",!0),oe(se,ae,he,"\u2228","\\vee",!0),oe(se,ae,xe,"\u221a","\\surd"),oe(se,ae,ge,"\u27e8","\\langle",!0),oe(se,ae,ge,"\u2223","\\lvert"),oe(se,ae,ge,"\u2225","\\lVert"),oe(se,ae,me,"?","?"),oe(se,ae,me,"!","!"),oe(se,ae,me,"\u27e9","\\rangle",!0),oe(se,ae,me,"\u2223","\\rvert"),oe(se,ae,me,"\u2225","\\rVert"),oe(se,ae,be,"=","="),oe(se,ae,be,":",":"),oe(se,ae,be,"\u2248","\\approx",!0),oe(se,ae,be,"\u2245","\\cong",!0),oe(se,ae,be,"\u2265","\\ge"),oe(se,ae,be,"\u2265","\\geq",!0),oe(se,ae,be,"\u2190","\\gets"),oe(se,ae,be,">","\\gt",!0),oe(se,ae,be,"\u2208","\\in",!0),oe(se,ae,be,"\ue020","\\@not"),oe(se,ae,be,"\u2282","\\subset",!0),oe(se,ae,be,"\u2283","\\supset",!0),oe(se,ae,be,"\u2286","\\subseteq",!0),oe(se,ae,be,"\u2287","\\supseteq",!0),oe(se,le,be,"\u2288","\\nsubseteq",!0),oe(se,le,be,"\u2289","\\nsupseteq",!0),oe(se,ae,be,"\u22a8","\\models"),oe(se,ae,be,"\u2190","\\leftarrow",!0),oe(se,ae,be,"\u2264","\\le"),oe(se,ae,be,"\u2264","\\leq",!0),oe(se,ae,be,"<","\\lt",!0),oe(se,ae,be,"\u2192","\\rightarrow",!0),oe(se,ae,be,"\u2192","\\to"),oe(se,le,be,"\u2271","\\ngeq",!0),oe(se,le,be,"\u2270","\\nleq",!0),oe(se,ae,ye,"\xa0","\\ "),oe(se,ae,ye,"\xa0","\\space"),oe(se,ae,ye,"\xa0","\\nobreakspace"),oe(ie,ae,ye,"\xa0","\\ "),oe(ie,ae,ye,"\xa0"," "),oe(ie,ae,ye,"\xa0","\\space"),oe(ie,ae,ye,"\xa0","\\nobreakspace"),oe(se,ae,ye,"","\\nobreak"),oe(se,ae,ye,"","\\allowbreak"),oe(se,ae,fe,",",","),oe(se,ae,fe,";",";"),oe(se,le,he,"\u22bc","\\barwedge",!0),oe(se,le,he,"\u22bb","\\veebar",!0),oe(se,ae,he,"\u2299","\\odot",!0),oe(se,ae,he,"\u2295","\\oplus",!0),oe(se,ae,he,"\u2297","\\otimes",!0),oe(se,ae,xe,"\u2202","\\partial",!0),oe(se,ae,he,"\u2298","\\oslash",!0),oe(se,le,he,"\u229a","\\circledcirc",!0),oe(se,le,he,"\u22a1","\\boxdot",!0),oe(se,ae,he,"\u25b3","\\bigtriangleup"),oe(se,ae,he,"\u25bd","\\bigtriangledown"),oe(se,ae,he,"\u2020","\\dagger"),oe(se,ae,he,"\u22c4","\\diamond"),oe(se,ae,he,"\u22c6","\\star"),oe(se,ae,he,"\u25c3","\\triangleleft"),oe(se,ae,he,"\u25b9","\\triangleright"),oe(se,ae,ge,"{","\\{"),oe(ie,ae,xe,"{","\\{"),oe(ie,ae,xe,"{","\\textbraceleft"),oe(se,ae,me,"}","\\}"),oe(ie,ae,xe,"}","\\}"),oe(ie,ae,xe,"}","\\textbraceright"),oe(se,ae,ge,"{","\\lbrace"),oe(se,ae,me,"}","\\rbrace"),oe(se,ae,ge,"[","\\lbrack",!0),oe(ie,ae,xe,"[","\\lbrack",!0),oe(se,ae,me,"]","\\rbrack",!0),oe(ie,ae,xe,"]","\\rbrack",!0),oe(se,ae,ge,"(","\\lparen",!0),oe(se,ae,me,")","\\rparen",!0),oe(ie,ae,xe,"<","\\textless",!0),oe(ie,ae,xe,">","\\textgreater",!0),oe(se,ae,ge,"\u230a","\\lfloor",!0),oe(se,ae,me,"\u230b","\\rfloor",!0),oe(se,ae,ge,"\u2308","\\lceil",!0),oe(se,ae,me,"\u2309","\\rceil",!0),oe(se,ae,xe,"\\","\\backslash"),oe(se,ae,xe,"\u2223","|"),oe(se,ae,xe,"\u2223","\\vert"),oe(ie,ae,xe,"|","\\textbar",!0),oe(se,ae,xe,"\u2225","\\|"),oe(se,ae,xe,"\u2225","\\Vert"),oe(ie,ae,xe,"\u2225","\\textbardbl"),oe(ie,ae,xe,"~","\\textasciitilde"),oe(ie,ae,xe,"\\","\\textbackslash"),oe(ie,ae,xe,"^","\\textasciicircum"),oe(se,ae,be,"\u2191","\\uparrow",!0),oe(se,ae,be,"\u21d1","\\Uparrow",!0),oe(se,ae,be,"\u2193","\\downarrow",!0),oe(se,ae,be,"\u21d3","\\Downarrow",!0),oe(se,ae,be,"\u2195","\\updownarrow",!0),oe(se,ae,be,"\u21d5","\\Updownarrow",!0),oe(se,ae,de,"\u2210","\\coprod"),oe(se,ae,de,"\u22c1","\\bigvee"),oe(se,ae,de,"\u22c0","\\bigwedge"),oe(se,ae,de,"\u2a04","\\biguplus"),oe(se,ae,de,"\u22c2","\\bigcap"),oe(se,ae,de,"\u22c3","\\bigcup"),oe(se,ae,de,"\u222b","\\int"),oe(se,ae,de,"\u222b","\\intop"),oe(se,ae,de,"\u222c","\\iint"),oe(se,ae,de,"\u222d","\\iiint"),oe(se,ae,de,"\u220f","\\prod"),oe(se,ae,de,"\u2211","\\sum"),oe(se,ae,de,"\u2a02","\\bigotimes"),oe(se,ae,de,"\u2a01","\\bigoplus"),oe(se,ae,de,"\u2a00","\\bigodot"),oe(se,ae,de,"\u222e","\\oint"),oe(se,ae,de,"\u222f","\\oiint"),oe(se,ae,de,"\u2230","\\oiiint"),oe(se,ae,de,"\u2a06","\\bigsqcup"),oe(se,ae,de,"\u222b","\\smallint"),oe(ie,ae,ue,"\u2026","\\textellipsis"),oe(se,ae,ue,"\u2026","\\mathellipsis"),oe(ie,ae,ue,"\u2026","\\ldots",!0),oe(se,ae,ue,"\u2026","\\ldots",!0),oe(se,ae,ue,"\u22ef","\\@cdots",!0),oe(se,ae,ue,"\u22f1","\\ddots",!0),oe(se,ae,xe,"\u22ee","\\varvdots"),oe(ie,ae,xe,"\u22ee","\\varvdots"),oe(se,ae,ce,"\u02ca","\\acute"),oe(se,ae,ce,"\u02cb","\\grave"),oe(se,ae,ce,"\xa8","\\ddot"),oe(se,ae,ce,"~","\\tilde"),oe(se,ae,ce,"\u02c9","\\bar"),oe(se,ae,ce,"\u02d8","\\breve"),oe(se,ae,ce,"\u02c7","\\check"),oe(se,ae,ce,"^","\\hat"),oe(se,ae,ce,"\u20d7","\\vec"),oe(se,ae,ce,"\u02d9","\\dot"),oe(se,ae,ce,"\u02da","\\mathring"),oe(se,ae,pe,"\ue131","\\@imath"),oe(se,ae,pe,"\ue237","\\@jmath"),oe(se,ae,xe,"\u0131","\u0131"),oe(se,ae,xe,"\u0237","\u0237"),oe(ie,ae,xe,"\u0131","\\i",!0),oe(ie,ae,xe,"\u0237","\\j",!0),oe(ie,ae,xe,"\xdf","\\ss",!0),oe(ie,ae,xe,"\xe6","\\ae",!0),oe(ie,ae,xe,"\u0153","\\oe",!0),oe(ie,ae,xe,"\xf8","\\o",!0),oe(ie,ae,xe,"\xc6","\\AE",!0),oe(ie,ae,xe,"\u0152","\\OE",!0),oe(ie,ae,xe,"\xd8","\\O",!0),oe(ie,ae,ce,"\u02ca","\\'"),oe(ie,ae,ce,"\u02cb","\\`"),oe(ie,ae,ce,"\u02c6","\\^"),oe(ie,ae,ce,"\u02dc","\\~"),oe(ie,ae,ce,"\u02c9","\\="),oe(ie,ae,ce,"\u02d8","\\u"),oe(ie,ae,ce,"\u02d9","\\."),oe(ie,ae,ce,"\xb8","\\c"),oe(ie,ae,ce,"\u02da","\\r"),oe(ie,ae,ce,"\u02c7","\\v"),oe(ie,ae,ce,"\xa8",'\\"'),oe(ie,ae,ce,"\u02dd","\\H"),oe(ie,ae,ce,"\u25ef","\\textcircled");const we={"--":!0,"---":!0,"``":!0,"''":!0};oe(ie,ae,xe,"\u2013","--",!0),oe(ie,ae,xe,"\u2013","\\textendash"),oe(ie,ae,xe,"\u2014","---",!0),oe(ie,ae,xe,"\u2014","\\textemdash"),oe(ie,ae,xe,"\u2018","`",!0),oe(ie,ae,xe,"\u2018","\\textquoteleft"),oe(ie,ae,xe,"\u2019","'",!0),oe(ie,ae,xe,"\u2019","\\textquoteright"),oe(ie,ae,xe,"\u201c","``",!0),oe(ie,ae,xe,"\u201c","\\textquotedblleft"),oe(ie,ae,xe,"\u201d","''",!0),oe(ie,ae,xe,"\u201d","\\textquotedblright"),oe(se,ae,xe,"\xb0","\\degree",!0),oe(ie,ae,xe,"\xb0","\\degree"),oe(ie,ae,xe,"\xb0","\\textdegree",!0),oe(se,ae,xe,"\xa3","\\pounds"),oe(se,ae,xe,"\xa3","\\mathsterling",!0),oe(ie,ae,xe,"\xa3","\\pounds"),oe(ie,ae,xe,"\xa3","\\textsterling",!0),oe(se,le,xe,"\u2720","\\maltese"),oe(ie,le,xe,"\u2720","\\maltese");const ve='0123456789/@."';for(let e=0;e<14;e++){const t=ve.charAt(e);oe(se,ae,xe,t,t)}const ke='0123456789!@*()-=+";:?/.,';for(let e=0;e<25;e++){const t=ke.charAt(e);oe(ie,ae,xe,t,t)}const ze="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(let e=0;e<52;e++){const t=ze.charAt(e);oe(se,ae,pe,t,t),oe(ie,ae,xe,t,t)}let Se;oe(se,le,xe,"C","\u2102"),oe(ie,le,xe,"C","\u2102"),oe(se,le,xe,"H","\u210d"),oe(ie,le,xe,"H","\u210d"),oe(se,le,xe,"N","\u2115"),oe(ie,le,xe,"N","\u2115"),oe(se,le,xe,"P","\u2119"),oe(ie,le,xe,"P","\u2119"),oe(se,le,xe,"Q","\u211a"),oe(ie,le,xe,"Q","\u211a"),oe(se,le,xe,"R","\u211d"),oe(ie,le,xe,"R","\u211d"),oe(se,le,xe,"Z","\u2124"),oe(ie,le,xe,"Z","\u2124"),oe(se,ae,pe,"h","\u210e"),oe(ie,ae,pe,"h","\u210e");for(let e=0;e<52;e++){const t=ze.charAt(e);Se=String.fromCharCode(55349,56320+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),Se=String.fromCharCode(55349,56372+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),Se=String.fromCharCode(55349,56424+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),Se=String.fromCharCode(55349,56580+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),Se=String.fromCharCode(55349,56684+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),Se=String.fromCharCode(55349,56736+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),Se=String.fromCharCode(55349,56788+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),Se=String.fromCharCode(55349,56840+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),Se=String.fromCharCode(55349,56944+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),e<26&&(Se=String.fromCharCode(55349,56632+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),Se=String.fromCharCode(55349,56476+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se))}Se=String.fromCharCode(55349,56668),oe(se,ae,pe,"k",Se),oe(ie,ae,xe,"k",Se);for(let e=0;e<10;e++){const t=e.toString();Se=String.fromCharCode(55349,57294+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),Se=String.fromCharCode(55349,57314+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),Se=String.fromCharCode(55349,57324+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se),Se=String.fromCharCode(55349,57334+e),oe(se,ae,pe,t,Se),oe(ie,ae,xe,t,Se)}const Me="\xd0\xde\xfe";for(let e=0;e<3;e++){const t=Me.charAt(e);oe(se,ae,pe,t,t),oe(ie,ae,xe,t,t)}const Ae={mathClass:"mathbf",textClass:"textbf",font:"Main-Bold"},Te={mathClass:"mathnormal",textClass:"textit",font:"Math-Italic"},Ce={mathClass:"boldsymbol",textClass:"boldsymbol",font:"Main-BoldItalic"},Be={mathClass:"",textClass:"",font:""},qe={mathClass:"mathfrak",textClass:"textfrak",font:"Fraktur-Regular"},Ie={mathClass:"mathbb",textClass:"textbb",font:"AMS-Regular"},Re={mathClass:"mathboldfrak",textClass:"textboldfrak",font:"Fraktur-Regular"},Oe={mathClass:"mathsf",textClass:"textsf",font:"SansSerif-Regular"},Ee={mathClass:"mathboldsf",textClass:"textboldsf",font:"SansSerif-Bold"},He={mathClass:"mathitsf",textClass:"textitsf",font:"SansSerif-Italic"},Ne={mathClass:"mathtt",textClass:"texttt",font:"Typewriter-Regular"},De=[Ae,Ae,Te,Te,Ce,Ce,{mathClass:"mathscr",textClass:"textscr",font:"Script-Regular"},Be,Be,Be,qe,qe,Ie,Ie,Re,Re,Oe,Oe,Ee,Ee,He,He,Be,Be,Ne,Ne],Le=[Ae,Be,Oe,Ee,Ne],Fe=function(e,t,r){if(ne[r][e]){const t=ne[r][e].replace;t&&(e=t)}return{value:e,metrics:ee(e,t,r)}},Pe=function(e,t,r,n,o){const s=Fe(e,t,r),i=s.metrics;let a;if(e=s.value,i){let t=i.italic;("text"===r||n&&"mathit"===n.font)&&(t=0),a=new W(e,i.height,i.depth,t,i.skew,i.width,o)}else"undefined"!=typeof console&&console.warn("No character metrics for '"+e+"' in style '"+t+"' and mode '"+r+"'"),a=new W(e,0,0,0,0,0,o);if(n){a.maxFontSize=n.sizeMultiplier,n.style.isTight()&&a.classes.push("mtight");const e=n.getColor();e&&(a.style.color=e)}return a},Ve=function(e,t,r,n){return void 0===n&&(n=[]),"boldsymbol"===r.font&&Fe(e,"Main-Bold",t).metrics?Pe(e,"Main-Bold",t,r,n.concat(["mathbf"])):"\\"===e||"main"===ne[t][e].font?Pe(e,"Main-Regular",t,r,n):Pe(e,"AMS-Regular",t,r,n.concat(["amsrm"]))},Ge=function(e,t){const r="mathord"===e.type?"mathord":"textord",o=e.mode,s=e.text,i=["mord"],a=t.font,l=t.fontFamily,c=t.fontWeight,h=t.fontShape,m="math"===o||"text"===o&&!!a,u=m?a:l;let p="",d="";if(55349===s.charCodeAt(0)){const e=(e=>{const t=1024*(e.charCodeAt(0)-55296)+(e.charCodeAt(1)-56320)+65536;if(119808<=t&&t<120484){const e=Math.floor((t-119808)/26);return De[e]}if(120782<=t&&t<=120831){const e=Math.floor((t-120782)/10);return Le[e]}if(120485===t||120486===t)return De[0];if(120486<t&&t<120782)return Be;throw new n("Unsupported character: "+e)})(s);p=e.font,d=e[o+"Class"]}if(p)return Pe(s,p,o,t,i.concat(d));if(u){let e,n;if("boldsymbol"===u){const t=function(e,t,r){return"textord"!==r&&Fe(e,"Math-BoldItalic",t).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}}(s,o,r);e=t.fontName,n=[t.fontClass]}else m?(e=et[a].fontName,n=[a]):(e=Qe(l,c,h),n=[l,c,h]);if(Fe(s,e,o).metrics)return Pe(s,e,o,t,i.concat(n));if(Object.prototype.hasOwnProperty.call(we,s)&&"Typewriter"===e.slice(0,10)){const r=[];for(let a=0;a<s.length;a++)r.push(Pe(s[a],e,o,t,i.concat(n)));return $e(r)}}if("mathord"===r)return Pe(s,"Math-Italic",o,t,i.concat(["mathnormal"]));if("textord"===r){const e=ne[o][s]&&ne[o][s].font;if("ams"===e){const e=Qe("amsrm",c,h);return Pe(s,e,o,t,i.concat("amsrm",c,h))}if("main"!==e&&e){const r=Qe(e,c,h);return Pe(s,r,o,t,i.concat(r,c,h))}{const e=Qe("textrm",c,h);return Pe(s,e,o,t,i.concat(c,h))}}throw new Error("unexpected type: "+r+" in makeOrd")},je=(e,t)=>{if(D(e.classes)!==D(t.classes)||e.skew!==t.skew||e.maxFontSize!==t.maxFontSize||0!==e.italic&&e.hasClass("mathnormal"))return!1;if(1===e.classes.length){const t=e.classes[0];if("mbin"===t||"mord"===t)return!1}for(const r of Object.keys(e.style))if(e.style[r]!==t.style[r])return!1;for(const r of Object.keys(t.style))if(e.style[r]!==t.style[r])return!1;return!0},Ue=e=>{for(let t=0;t<e.length-1;t++){const r=e[t],n=e[t+1];r instanceof W&&n instanceof W&&je(r,n)&&(r.text+=n.text,r.height=Math.max(r.height,n.height),r.depth=Math.max(r.depth,n.depth),r.italic=n.italic,e.splice(t+1,1),t--)}return e},Xe=function(e){let t=0,r=0,n=0;for(let o=0;o<e.children.length;o++){const s=e.children[o];s.height>t&&(t=s.height),s.depth>r&&(r=s.depth),s.maxFontSize>n&&(n=s.maxFontSize)}e.height=t,e.depth=r,e.maxFontSize=n},Ye=function(e,t,r,n){const o=new j(e,t,r,n);return Xe(o),o},We=(e,t,r,n)=>new j(e,t,r,n),_e=function(e,t,r){const n=Ye([e],[],t);return n.height=Math.max(r||t.fontMetrics().defaultRuleThickness,t.minRuleThickness),n.style.borderBottomWidth=N(n.height),n.maxFontSize=1,n},$e=function(e){const t=new I(e);return Xe(t),t},Ze=function(e,t){return e instanceof I?Ye([],[e],t):e},Ke=function(e,t){const r=function(e){if("individualShift"===e.positionType){const t=e.children,r=[t[0]],n=-t[0].shift-t[0].elem.depth;let o=n;for(let e=1;e<t.length;e++){const n=-t[e].shift-o-t[e].elem.depth,s=n-(t[e-1].elem.height+t[e-1].elem.depth);o+=n,r.push({type:"kern",size:s}),r.push(t[e])}return{children:r,depth:n}}let t;if("top"===e.positionType){let r=e.positionData;for(let t=0;t<e.children.length;t++){const n=e.children[t];r-="kern"===n.type?n.size:n.elem.height+n.elem.depth}t=r}else if("bottom"===e.positionType)t=-e.positionData;else{const r=e.children[0];if("elem"!==r.type)throw new Error('First child must have type "elem".');if("shift"===e.positionType)t=-r.elem.depth-e.positionData;else{if("firstBaseline"!==e.positionType)throw new Error("Invalid positionType "+e.positionType+".");t=-r.elem.depth}}return{children:e.children,depth:t}}(e),n=r.children,o=r.depth;let s=0;for(let e=0;e<n.length;e++){const t=n[e];if("elem"===t.type){const e=t.elem;s=Math.max(s,e.maxFontSize,e.height)}}s+=2;const i=Ye(["pstrut"],[]);i.style.height=N(s);const a=[];let l=o,c=o,h=o;for(let e=0;e<n.length;e++){const t=n[e];if("kern"===t.type)h+=t.size;else{const e=t.elem,r=t.wrapperClasses||[],n=t.wrapperStyle||{},o=Ye(r,[i,e],void 0,n);o.style.top=N(-s-h-e.depth),t.marginLeft&&(o.style.marginLeft=t.marginLeft),t.marginRight&&(o.style.marginRight=t.marginRight),a.push(o),h+=e.height+e.depth}l=Math.min(l,h),c=Math.max(c,h)}const m=Ye(["vlist"],a);let u;if(m.style.height=N(c),l<0){const e=Ye([],[]),t=Ye(["vlist"],[e]);t.style.height=N(-l);const r=Ye(["vlist-s"],[new W("\u200b")]);u=[Ye(["vlist-r"],[m,r]),Ye(["vlist-r"],[t])]}else u=[Ye(["vlist-r"],[m])];const p=Ye(["vlist-t"],u);return 2===u.length&&p.classes.push("vlist-t2"),p.height=c,p.depth=-l,p},Je=(e,t)=>{const r=Ye(["mspace"],[],t),n=H(e,t);return r.style.marginRight=N(n),r},Qe=(e,t,r)=>{let n,o;switch(e){case"amsrm":n="AMS";break;case"textrm":n="Main";break;case"textsf":n="SansSerif";break;case"texttt":n="Typewriter";break;default:n=e}return o="textbf"===t&&"textit"===r?"BoldItalic":"textbf"===t?"Bold":"textit"===r?"Italic":"Regular",n+"-"+o},et={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},tt={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},rt=function(e,t){const r=tt[e],n=r[0],o=r[1],s=r[2],i=new $(n),a=new _([i],{width:N(o),height:N(s),style:"width:"+N(o),viewBox:"0 0 "+1e3*o+" "+1e3*s,preserveAspectRatio:"xMinYMin"}),l=We(["katex-overlay"],[a],t);return l.height=s,l.style.height=N(s),l.style.width=N(o),l},nt={number:3,unit:"mu"},ot={number:4,unit:"mu"},st={number:5,unit:"mu"},it={mord:{mop:nt,mbin:ot,mrel:st,minner:nt},mop:{mord:nt,mop:nt,mrel:st,minner:nt},mbin:{mord:ot,mop:ot,mopen:ot,minner:ot},mrel:{mord:st,mop:st,mopen:st,minner:st},mopen:{},mclose:{mop:nt,mbin:ot,mrel:st,minner:nt},mpunct:{mord:nt,mop:nt,mrel:st,mopen:nt,mclose:nt,mpunct:nt,minner:nt},minner:{mord:nt,mop:nt,mbin:ot,mrel:st,mopen:nt,mpunct:nt,minner:nt}},at={mord:{mop:nt},mop:{mord:nt,mop:nt},mbin:{},mrel:{},mopen:{},mclose:{mop:nt},mpunct:{},minner:{mop:nt}},lt={},ct={},ht={};function mt(e){const t=e.type,r=e.names,n=e.htmlBuilder,o=e.mathmlBuilder;for(let t=0;t<r.length;++t)lt[r[t]]=e;t&&(n&&(ct[t]=n),o&&(ht[t]=o))}function ut(e){let t=e.type,r=e.htmlBuilder,n=e.mathmlBuilder;r&&(ct[t]=r),n&&(ht[t]=n)}const pt=function(e){return"ordgroup"===e.type&&1===e.body.length?e.body[0]:e},dt=function(e){return"ordgroup"===e.type?e.body:[e]},gt=new Set(["leftmost","mbin","mopen","mrel","mop","mpunct"]),ft=new Set(["rightmost","mrel","mclose","mpunct"]),bt={display:S.DISPLAY,text:S.TEXT,script:S.SCRIPT,scriptscript:S.SCRIPTSCRIPT},yt={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},xt=function(e,t,r,n){void 0===n&&(n=[null,null]);const o=[];for(let r=0;r<e.length;r++){const n=Mt(e[r],t);if(n instanceof I){const e=n.children;o.push(...e)}else o.push(n)}if(Ue(o),!r)return o;let s=t;if(1===e.length){const r=e[0];"sizing"===r.type?s=t.havingSize(r.size):"styling"===r.type&&(s=t.havingStyle(bt[r.style]))}const i=Ye([n[0]||"leftmost"],[],t),a=Ye([n[1]||"rightmost"],[],t),l="root"===r;return wt(o,(e,t)=>{const r=t.classes[0],n=e.classes[0];"mbin"===r&&ft.has(n)?t.classes[0]="mord":"mbin"===n&&gt.has(r)&&(e.classes[0]="mord")},{node:i},a,l),wt(o,(e,t)=>{var r,n;const o=zt(t),i=zt(e),a=o&&i?e.hasClass("mtight")?null==(r=at[o])?void 0:r[i]:null==(n=it[o])?void 0:n[i]:null;if(a)return Je(a,s)},{node:i},a,l),o},wt=function(e,t,r,n,o){n&&e.push(n);let s=0;for(;s<e.length;s++){const n=e[s],i=vt(n);if(i){wt(i.children,t,r,null,o);continue}const a=!n.hasClass("mspace");if(a){const o=t(n,r.node);o&&(r.insertAfter?r.insertAfter(o):(e.unshift(o),s++))}a?r.node=n:o&&n.hasClass("katex-newline")&&(r.node=Ye(["leftmost"])),r.insertAfter=(t=>r=>{e.splice(t+1,0,r),s++})(s)}n&&e.pop()},vt=function(e){return e instanceof I||e instanceof U||e instanceof j&&e.hasClass("enclosing")?e:null},kt=function(e,t){const r=vt(e);if(r){const e=r.children;if(e.length){if("right"===t)return kt(e[e.length-1],"right");if("left"===t)return kt(e[0],"left")}}return e},zt=function(e,t){if(!e)return null;t&&(e=kt(e,t));const r=e.classes[0];return yt[r]||null},St=function(e,t){const r=["nulldelimiter"].concat(e.baseSizingClasses());return Ye(t.concat(r))},Mt=function(e,t,r){if(!e)return Ye();if(ct[e.type]){let n=ct[e.type](e,t);if(r&&t.size!==r.size){n=Ye(t.sizingClasses(r),[n],t);const e=t.sizeMultiplier/r.sizeMultiplier;n.height*=e,n.depth*=e}return n}throw new n("Got group of unknown type: '"+e.type+"'")};function At(e,t){const r=Ye(["katex-base"],e,t),n=Ye(["katex-strut"]);return n.style.height=N(r.height+r.depth),r.depth&&(n.style.verticalAlign=N(-r.depth)),r.children.unshift(n),r}function Tt(e,t){let r=null;1===e.length&&"tag"===e[0].type&&(r=e[0].tag,e=e[0].body);const n=xt(e,t,"root");let o;2===n.length&&n[1].hasClass("katex-tag")&&(o=n.pop());const s=[];let i,a=[];for(let e=0;e<n.length;e++)if(a.push(n[e]),n[e].hasClass("mbin")||n[e].hasClass("mrel")||n[e].hasClass("allowbreak")){let r=!1;for(;e<n.length-1&&n[e+1].hasClass("mspace")&&!n[e+1].hasClass("katex-newline");)e++,a.push(n[e]),n[e].hasClass("nobreak")&&(r=!0);r||(s.push(At(a,t)),a=[])}else n[e].hasClass("katex-newline")&&(a.pop(),a.length>0&&(s.push(At(a,t)),a=[]),s.push(n[e]));a.length>0&&s.push(At(a,t)),r?(i=At(xt(r,t,!0),t),i.classes=["katex-tag"],s.push(i)):o&&s.push(o);const l=Ye(["katex-html"],s);if(l.setAttribute("aria-hidden","true"),i){const e=i.children[0];e.style.height=N(l.height+l.depth),l.depth&&(e.style.verticalAlign=N(-l.depth))}return l}function Ct(e){return new I(e)}class Bt{constructor(e,t,r){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=e,this.attributes={},this.children=t||[],this.classes=r||[]}setAttribute(e,t){this.attributes[e]=t}getAttribute(e){return this.attributes[e]}toNode(){const e=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(const t of Object.entries(this.attributes)){const r=t[0],n=t[1];e.setAttribute(r,n)}this.classes.length>0&&(e.className=D(this.classes));for(let t=0;t<this.children.length;t++)if(this.children[t]instanceof qt&&this.children[t+1]instanceof qt){let r=this.children[t].toText()+this.children[++t].toText();for(;this.children[t+1]instanceof qt;)r+=this.children[++t].toText();e.appendChild(new qt(r).toNode())}else e.appendChild(this.children[t].toNode());return e}toMarkup(){let e="<"+this.type;for(const t of Object.entries(this.attributes)){const r=t[0],n=t[1];e+=" "+r+'="',e+=l(n),e+='"'}this.classes.length>0&&(e+=' class ="'+l(D(this.classes))+'"'),e+=">";for(let t=0;t<this.children.length;t++)e+=this.children[t].toMarkup();return e+="</"+this.type+">",e}toText(){return this.children.map(e=>e.toText()).join("")}}class qt{constructor(e){this.text=void 0,this.text=e}toNode(){return document.createTextNode(this.text)}toMarkup(){return l(this.toText())}toText(){return this.text}}class It{constructor(e){this.width=void 0,this.character=void 0,this.width=e,this.character=e>=.05555&&e<=.05556?"\u200a":e>=.1666&&e<=.1667?"\u2009":e>=.2222&&e<=.2223?"\u2005":e>=.2777&&e<=.2778?"\u2005\u200a":e>=-.05556&&e<=-.05555?"\u200a\u2063":e>=-.1667&&e<=-.1666?"\u2009\u2063":e>=-.2223&&e<=-.2222?"\u205f\u2063":e>=-.2778&&e<=-.2777?"\u2005\u2063":null}toNode(){if(this.character)return document.createTextNode(this.character);{const e=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return e.setAttribute("width",N(this.width)),e}}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+N(this.width)+'"/>'}toText(){return this.character?this.character:" "}}const Rt=new Set(["\\imath","\\jmath"]),Ot=new Set(["mrow","mtable"]),Et=function(e,t,r){var n,o;return ne[t][e]&&ne[t][e].replace&&55349!==e.charCodeAt(0)&&(!Object.prototype.hasOwnProperty.call(we,e)||"tt"!==(null==r||null==(n=r.fontFamily)?void 0:n.slice(4,6))&&"tt"!==(null==r||null==(o=r.font)?void 0:o.slice(4,6)))&&(e=ne[t][e].replace),new qt(e)},Ht=function(e){return 1===e.length?e[0]:new Bt("mrow",e)},Nt={mathit:"italic",boldsymbol:e=>"textord"===e.type?"bold":"bold-italic",mathbf:"bold",mathbb:"double-struck",mathsfit:"sans-serif-italic",mathfrak:"fraktur",mathscr:"script",mathcal:"script",mathsf:"sans-serif",mathtt:"monospace"},Dt=(e,t)=>{if("text"===e.mode){if("texttt"===t.fontFamily)return"monospace";if("textsf"===t.fontFamily)return"textit"===t.fontShape&&"textbf"===t.fontWeight?"sans-serif-bold-italic":"textit"===t.fontShape?"sans-serif-italic":"textbf"===t.fontWeight?"bold-sans-serif":"sans-serif";if("textit"===t.fontShape&&"textbf"===t.fontWeight)return"bold-italic";if("textit"===t.fontShape)return"italic";if("textbf"===t.fontWeight)return"bold"}const r=t.font;if(!r||"mathnormal"===r)return null;const n=e.mode,o=Nt[r];if(o)return"function"==typeof o?o(e):o;let s=e.text;if(Rt.has(s))return null;if(ne[n][s]){const e=ne[n][s].replace;e&&(s=e)}return ee(s,et[r].fontName,n)?et[r].variant:null};function Lt(e){if(!e)return!1;if("mi"===e.type&&1===e.children.length){const t=e.children[0];return t instanceof qt&&"."===t.text}if("mo"===e.type&&1===e.children.length&&"true"===e.getAttribute("separator")&&"0em"===e.getAttribute("lspace")&&"0em"===e.getAttribute("rspace")){const t=e.children[0];return t instanceof qt&&","===t.text}return!1}const Ft=function(e,t,r){if(1===e.length){const n=Vt(e[0],t);return r&&n instanceof Bt&&"mo"===n.type&&(n.setAttribute("lspace","0em"),n.setAttribute("rspace","0em")),[n]}const n=[];let o;for(let r=0;r<e.length;r++){const s=Vt(e[r],t);if(s instanceof Bt&&o instanceof Bt){if("mtext"===s.type&&"mtext"===o.type&&s.getAttribute("mathvariant")===o.getAttribute("mathvariant")){o.children.push(...s.children);continue}if("mn"===s.type&&"mn"===o.type){o.children.push(...s.children);continue}if(Lt(s)&&"mn"===o.type){o.children.push(...s.children);continue}if("mn"===s.type&&Lt(o))s.children=[...o.children,...s.children],n.pop();else if(("msup"===s.type||"msub"===s.type)&&s.children.length>=1&&("mn"===o.type||Lt(o))){const e=s.children[0];e instanceof Bt&&"mn"===e.type&&(e.children=[...o.children,...e.children],n.pop())}else if("mi"===o.type&&1===o.children.length){const e=o.children[0];if(e instanceof qt&&"\u0338"===e.text&&("mo"===s.type||"mi"===s.type||"mn"===s.type)){const e=s.children[0];e instanceof qt&&e.text.length>0&&(e.text=e.text.slice(0,1)+"\u0338"+e.text.slice(1),n.pop())}}}n.push(s),o=s}return n},Pt=function(e,t,r){return Ht(Ft(e,t,r))},Vt=function(e,t){if(!e)return new Bt("mrow");if(ht[e.type])return ht[e.type](e,t);throw new n("Got group of unknown type: '"+e.type+"'")};function Gt(e,t,r,n,o){const s=Ft(e,r);let i;i=1===s.length&&s[0]instanceof Bt&&Ot.has(s[0].type)?s[0]:new Bt("mrow",s);const a=new Bt("annotation",[new qt(t)]);a.setAttribute("encoding","application/x-tex");const l=new Bt("semantics",[i,a]),c=new Bt("math",[l]);c.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),n&&c.setAttribute("display","block");return Ye([o?"katex":"katex-mathml"],[c])}const jt=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],Ut=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],Xt=function(e,t){return t.size<2?e:jt[e-1][t.size-1]};class Yt{constructor(e){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.style=e.style,this.color=e.color,this.size=e.size||Yt.BASESIZE,this.textSize=e.textSize||this.size,this.phantom=!!e.phantom,this.font=e.font||"",this.fontFamily=e.fontFamily||"",this.fontWeight=e.fontWeight||"",this.fontShape=e.fontShape||"",this.sizeMultiplier=Ut[this.size-1],this.maxSize=e.maxSize,this.minRuleThickness=e.minRuleThickness,this._fontMetrics=void 0}extend(e){const t={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness};return Object.assign(t,e),new Yt(t)}havingStyle(e){return this.style===e?this:this.extend({style:e,size:Xt(this.textSize,e)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(e){return this.size===e&&this.textSize===e?this:this.extend({style:this.style.text(),size:e,textSize:e,sizeMultiplier:Ut[e-1]})}havingBaseStyle(e){e=e||this.style.text();const t=Xt(Yt.BASESIZE,e);return this.size===t&&this.textSize===Yt.BASESIZE&&this.style===e?this:this.extend({style:e,size:t})}havingBaseSizing(){let e;switch(this.style.id){case 4:case 5:e=3;break;case 6:case 7:e=1;break;default:e=6}return this.extend({style:this.style.text(),size:e})}withColor(e){return this.extend({color:e})}withPhantom(){return this.extend({phantom:!0})}withFont(e){return this.extend({font:e})}withTextFontFamily(e){return this.extend({fontFamily:e,font:""})}withTextFontWeight(e){return this.extend({fontWeight:e,font:""})}withTextFontShape(e){return this.extend({fontShape:e,font:""})}sizingClasses(e){return e.size!==this.size?["katex-sizing","reset-size"+e.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==Yt.BASESIZE?["katex-sizing","reset-size"+this.size,"size"+Yt.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=function(e){let t;if(t=e>=5?0:e>=3?1:2,!te[t]){const e=te[t]={cssEmPerMu:J.quad[t]/18};for(const r of Object.keys(J))e[r]=J[r][t]}return te[t]}(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}}Yt.BASESIZE=6;var Wt=Yt;const _t=function(e){return new Wt({style:e.displayMode?S.DISPLAY:S.TEXT,maxSize:e.maxSize,minRuleThickness:e.minRuleThickness})},$t=function(e,t){if(t.displayMode){const r=["katex-display"];t.leqno&&r.push("leqno"),t.fleqn&&r.push("fleqn"),e=Ye(r,[e])}return e},Zt=function(e,t,r){const n=_t(r);let o;if("mathml"===r.output)return Gt(e,t,n,r.displayMode,!0);if("html"===r.output){const t=Tt(e,n);o=Ye(["katex"],[t])}else{const s=Gt(e,t,n,r.displayMode,!1),i=Tt(e,n);o=Ye(["katex"],[s,i])}return $t(o,r)};const Kt={widehat:"^",widecheck:"\u02c7",widetilde:"~",utilde:"~",overleftarrow:"\u2190",underleftarrow:"\u2190",xleftarrow:"\u2190",overrightarrow:"\u2192",underrightarrow:"\u2192",xrightarrow:"\u2192",underbrace:"\u23df",overbrace:"\u23de",underbracket:"\u23b5",overbracket:"\u23b4",overgroup:"\u23e0",undergroup:"\u23e1",overleftrightarrow:"\u2194",underleftrightarrow:"\u2194",xleftrightarrow:"\u2194",Overrightarrow:"\u21d2",xRightarrow:"\u21d2",overleftharpoon:"\u21bc",xleftharpoonup:"\u21bc",overrightharpoon:"\u21c0",xrightharpoonup:"\u21c0",xLeftarrow:"\u21d0",xLeftrightarrow:"\u21d4",xhookleftarrow:"\u21a9",xhookrightarrow:"\u21aa",xmapsto:"\u21a6",xrightharpoondown:"\u21c1",xleftharpoondown:"\u21bd",xrightleftharpoons:"\u21cc",xleftrightharpoons:"\u21cb",xtwoheadleftarrow:"\u219e",xtwoheadrightarrow:"\u21a0",xlongequal:"=",xtofrom:"\u21c4",xrightleftarrows:"\u21c4",xrightequilibrium:"\u21cc",xleftequilibrium:"\u21cb","\\cdrightarrow":"\u2192","\\cdleftarrow":"\u2190","\\cdlongequal":"="},Jt=function(e){const t=new Bt("mo",[new qt(Kt[e.replace(/^\\/,"")])]);return t.setAttribute("stretchy","true"),t},Qt={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overbracket:[["leftbracketover","rightbracketover"],1.6,440],underbracket:[["leftbracketunder","rightbracketunder"],1.6,410],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},er=new Set(["widehat","widecheck","widetilde","utilde"]),tr=function(e,t){const r=function(){let r=4e5;const n=e.label.slice(1);if(er.has(n)&&"base"in e){const o="ordgroup"===e.base.type?e.base.body.length:1;let s,i,a;if(o>5)"widehat"===n||"widecheck"===n?(s=420,r=2364,a=.42,i=n+"4"):(s=312,r=2340,a=.34,i="tilde4");else{const e=[1,1,2,2,3,3][o];"widehat"===n||"widecheck"===n?(r=[0,1062,2364,2364,2364][e],s=[0,239,300,360,420][e],a=[0,.24,.3,.3,.36,.42][e],i=n+e):(r=[0,600,1033,2339,2340][e],s=[0,260,286,306,312][e],a=[0,.26,.286,.3,.306,.34][e],i="tilde"+e)}const l=new $(i),c=new _([l],{width:"100%",height:N(a),viewBox:"0 0 "+r+" "+s,preserveAspectRatio:"none"});return{span:We([],[c],t),minWidth:0,height:a}}{const e=[],o=Qt[n];if(!o)throw new Error('No SVG data for "'+n+'".');const s=o[0],i=o[1],a=o[2],l=a/1e3,c=s.length;let h,m;if(1===c){if(4!==o.length)throw new Error('Expected 4-tuple for single-path SVG data "'+n+'".');h=["hide-tail"],m=[o[3]]}else if(2===c)h=["halfarrow-left","halfarrow-right"],m=["xMinYMin","xMaxYMin"];else{if(3!==c)throw new Error("Correct katexImagesData or update code here to support\n                    "+c+" children.");h=["brace-left","brace-center","brace-right"],m=["xMinYMin","xMidYMin","xMaxYMin"]}for(let n=0;n<c;n++){const o=new $(s[n]),u=new _([o],{width:"400em",height:N(l),viewBox:"0 0 "+r+" "+a,preserveAspectRatio:m[n]+" slice"}),p=We([h[n]],[u],t);if(1===c)return{span:p,minWidth:i,height:l};p.style.height=N(l),e.push(p)}return{span:Ye(["katex-stretchy"],e,t),minWidth:i,height:l}}}(),n=r.span,o=r.minWidth,s=r.height;return n.height=s,n.style.height=N(s),o>0&&(n.style.minWidth=N(o)),n},rr=new Set(["bin","close","inner","open","punct","rel"]),nr=new Set(["accent-token","mathord","op-token","spacing","textord"]);function or(e,t){if(!e||e.type!==t)throw new Error("Expected node of type "+t+", but got "+(e?"node of type "+e.type:String(e)));return e}function sr(e){const t=ir(e);if(!t)throw new Error("Expected node of symbol group type, but got "+(e?"node of type "+e.type:String(e)));return t}function ir(e){return"atom"===e.type||nr.has(e.type)?e:null}function ar(e,t,r){let o="";for(const s of e.body)if("textord"===s.type)o+=s.text;else{if(!r||"spacing"!==s.type||" "!==s.text)throw new n(t,e);o+=" "}return o}const lr=e=>{return e instanceof W?e:((t=e)instanceof j||t instanceof U||t instanceof I)&&1===e.children.length?lr(e.children[0]):void 0;var t},cr=(e,t)=>{let r,n,o;e&&"supsub"===e.type?(n=or(e.base,"accent"),r=n.base,e.base=r,o=function(e){if(e instanceof j)return e;throw new Error("Expected span<HtmlDomNode> but got "+String(e)+".")}(Mt(e,t)),e.base=n):(n=or(e,"accent"),r=n.base);const s=Mt(r,t.havingCrampedStyle());let i=0;var a,l;n.isShifty&&m(r)&&(i=null!=(a=null==(l=lr(s))?void 0:l.skew)?a:0);const c="\\c"===n.label;let h,u=c?s.height+s.depth:Math.min(s.height,t.fontMetrics().xHeight);if(n.isStretchy)h=tr(n,t),h=Ke({positionType:"firstBaseline",children:[{type:"elem",elem:s},{type:"elem",elem:h,wrapperClasses:["svg-align"],wrapperStyle:i>0?{width:"calc(100% - "+N(2*i)+")",marginLeft:N(2*i)}:void 0}]});else{let e,r;"\\vec"===n.label?(e=rt("vec",t),r=tt.vec[1]):(e=Ge({type:"textord",mode:n.mode,text:n.label},t),e=function(e){if(e instanceof W)return e;throw new Error("Expected symbolNode but got "+String(e)+".")}(e),e.italic=0,r=e.width,c&&(u+=e.depth)),h=Ye(["accent-body"],[e]);const o="\\textcircled"===n.label;o&&(h.classes.push("accent-full"),u=s.height);let a=i;o||(a-=r/2),h.style.left=N(a),"\\textcircled"===n.label&&(h.style.top=".2em"),h=Ke({positionType:"firstBaseline",children:[{type:"elem",elem:s},{type:"kern",size:-u},{type:"elem",elem:h}]})}const p=Ye(["mord","katex-accent"],[h],t);return o?(o.children[0]=p,o.height=Math.max(p.height,o.height),o.classes[0]="mord",o):p},hr=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(e=>"\\"+e).join("|"));mt({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],numArgs:1,handler:(e,t)=>{const r=pt(t[0]),n=!hr.test(e.funcName),o=!n||"\\widehat"===e.funcName||"\\widetilde"===e.funcName||"\\widecheck"===e.funcName;return{type:"accent",mode:e.parser.mode,label:e.funcName,isStretchy:n,isShifty:o,base:r}},htmlBuilder:cr,mathmlBuilder:(e,t)=>{const r=e.isStretchy?Jt(e.label):new Bt("mo",[Et(e.label,e.mode)]),n=new Bt("mover",[Vt(e.base,t),r]);return n.setAttribute("accent","true"),n}}),mt({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"],handler:(e,t)=>{const r=t[0];let n=e.parser.mode;return"math"===n&&(e.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+e.funcName+" works only in text mode"),n="text"),{type:"accent",mode:n,label:e.funcName,isStretchy:!1,isShifty:!0,base:r}}}),mt({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],numArgs:1,handler:(e,t)=>{let r=e.parser,n=e.funcName;const o=t[0];return{type:"accentUnder",mode:r.mode,label:n,base:o}},htmlBuilder:(e,t)=>{const r=Mt(e.base,t),n=tr(e,t),o="\\utilde"===e.label?.12:0,s=Ke({positionType:"top",positionData:r.height,children:[{type:"elem",elem:n,wrapperClasses:["svg-align"]},{type:"kern",size:o},{type:"elem",elem:r}]});return Ye(["mord","accentunder"],[s],t)},mathmlBuilder:(e,t)=>{const r=Jt(e.label),n=new Bt("munder",[Vt(e.base,t),r]);return n.setAttribute("accentunder","true"),n}});const mr=e=>{const t=new Bt("mpadded",e?[e]:[]);return t.setAttribute("width","+0.6em"),t.setAttribute("lspace","0.3em"),t};mt({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],numArgs:1,numOptionalArgs:1,handler(e,t,r){let n=e.parser,o=e.funcName;return{type:"xArrow",mode:n.mode,label:o,body:t[0],below:r[0]}},htmlBuilder(e,t){const r=t.style;let n=t.havingStyle(r.sup());const o=Ze(Mt(e.body,n,t),t),s="\\x"===e.label.slice(0,2)?"x":"cd";let i;o.classes.push(s+"-arrow-pad"),e.below&&(n=t.havingStyle(r.sub()),i=Ze(Mt(e.below,n,t),t),i.classes.push(s+"-arrow-pad"));const a=tr(e,t),l=-t.fontMetrics().axisHeight+.5*a.height;let c,h=-t.fontMetrics().axisHeight-.5*a.height-.111;if((o.depth>.25||"\\xleftequilibrium"===e.label)&&(h-=o.depth),i){const e=-t.fontMetrics().axisHeight+i.height+.5*a.height+.111;c=Ke({positionType:"individualShift",children:[{type:"elem",elem:o,shift:h},{type:"elem",elem:a,shift:l,wrapperClasses:["svg-align"]},{type:"elem",elem:i,shift:e}]})}else c=Ke({positionType:"individualShift",children:[{type:"elem",elem:o,shift:h},{type:"elem",elem:a,shift:l,wrapperClasses:["svg-align"]}]});return Ye(["mrel","x-arrow"],[c],t)},mathmlBuilder(e,t){const r=Jt(e.label);let n;if(r.setAttribute("minsize","x"===e.label.charAt(0)?"1.75em":"3.0em"),e.body){const o=mr(Vt(e.body,t));if(e.below){const s=mr(Vt(e.below,t));n=new Bt("munderover",[r,s,o])}else n=new Bt("mover",[r,o])}else if(e.below){const o=mr(Vt(e.below,t));n=new Bt("munder",[r,o])}else n=mr(),n=new Bt("mover",[r,n]);return n}}),mt({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],numArgs:1,primitive:!0,handler(e,t){let r=e.parser,n=e.funcName;const o=t[0];return{type:"mclass",mode:r.mode,mclass:"m"+n.slice(5),body:dt(o),isCharacterBox:m(o)}},htmlBuilder:function(e,t){const r=xt(e.body,t,!0);return Ye([e.mclass],r,t)},mathmlBuilder:function(e,t){let r;const n=Ft(e.body,t);return"minner"===e.mclass?r=new Bt("mpadded",n):"mord"===e.mclass?e.isCharacterBox?(r=n[0],r.type="mi"):r=new Bt("mi",n):(e.isCharacterBox?(r=n[0],r.type="mo"):r=new Bt("mo",n),"mbin"===e.mclass?(r.attributes.lspace="0.22em",r.attributes.rspace="0.22em"):"mpunct"===e.mclass?(r.attributes.lspace="0em",r.attributes.rspace="0.17em"):"mopen"!==e.mclass&&"mclose"!==e.mclass||(r.attributes.lspace="0em",r.attributes.rspace="0em")),r}});const ur=e=>{const t="ordgroup"===e.type&&e.body.length?e.body[0]:e;return"atom"!==t.type||"bin"!==t.family&&"rel"!==t.family?"mord":"m"+t.family};mt({type:"mclass",names:["\\@binrel"],numArgs:2,handler(e,t){return{type:"mclass",mode:e.parser.mode,mclass:ur(t[0]),body:dt(t[1]),isCharacterBox:m(t[1])}}}),mt({type:"mclass",names:["\\stackrel","\\overset","\\underset"],numArgs:2,handler(e,t){let r=e.parser,n=e.funcName;const o=t[1],s=t[0];let i;i="\\stackrel"!==n?ur(o):"mrel";const a={type:"op",mode:o.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:"\\stackrel"!==n,body:dt(o)},l="\\underset"===n?{type:"supsub",mode:s.mode,base:a,sub:s}:{type:"supsub",mode:s.mode,base:a,sup:s};return{type:"mclass",mode:r.mode,mclass:i,body:[l],isCharacterBox:m(l)}}}),mt({type:"pmb",names:["\\pmb"],numArgs:1,allowedInText:!0,handler(e,t){return{type:"pmb",mode:e.parser.mode,mclass:ur(t[0]),body:dt(t[0])}},htmlBuilder(e,t){const r=xt(e.body,t,!0),n=Ye([e.mclass],r,t);return n.style.textShadow="0.02em 0.01em 0.04px",n},mathmlBuilder(e,t){const r=Ft(e.body,t),n=new Bt("mstyle",r);return n.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),n}});const pr={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},dr=()=>({type:"styling",body:[],mode:"math",style:"display",resetFont:!0}),gr=e=>"textord"===e.type&&"@"===e.text,fr=(e,t)=>("mathord"===e.type||"atom"===e.type)&&e.text===t;function br(e,t,r){const n=pr[e];switch(n){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return r.callFunction(n,[t[0]],[t[1]]);case"\\uparrow":case"\\downarrow":{const e={type:"atom",text:n,mode:"math",family:"rel"},o={type:"ordgroup",mode:"math",body:[r.callFunction("\\\\cdleft",[t[0]],[]),r.callFunction("\\Big",[e],[]),r.callFunction("\\\\cdright",[t[1]],[])]};return r.callFunction("\\\\cdparent",[o],[])}case"\\\\cdlongequal":return r.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{const e={type:"textord",text:"\\Vert",mode:"math"};return r.callFunction("\\Big",[e],[])}default:return{type:"textord",text:" ",mode:"math"}}}mt({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],numArgs:1,handler(e,t){let r=e.parser,n=e.funcName;return{type:"cdlabel",mode:r.mode,side:n.slice(4),label:t[0]}},htmlBuilder(e,t){const r=t.havingStyle(t.style.sup()),n=Ze(Mt(e.label,r,t),t);return n.classes.push("cd-label-"+e.side),n.style.bottom=N(.8-n.depth),n.height=0,n.depth=0,n},mathmlBuilder(e,t){let r=new Bt("mrow",[Vt(e.label,t)]);return r=new Bt("mpadded",[r]),r.setAttribute("width","0"),"left"===e.side&&r.setAttribute("lspace","-1width"),r.setAttribute("voffset","0.7em"),r=new Bt("mstyle",[r]),r.setAttribute("displaystyle","false"),r.setAttribute("scriptlevel","1"),r}}),mt({type:"cdlabelparent",names:["\\\\cdparent"],numArgs:1,handler(e,t){return{type:"cdlabelparent",mode:e.parser.mode,fragment:t[0]}},htmlBuilder(e,t){const r=Ze(Mt(e.fragment,t),t);return r.classes.push("cd-vert-arrow"),r},mathmlBuilder(e,t){return new Bt("mrow",[Vt(e.fragment,t)])}}),mt({type:"textord",names:["\\@char"],numArgs:1,allowedInText:!0,handler(e,t){let r=e.parser;const o=ar(or(t[0],"ordgroup"),"\\@char has non-numeric argument");let s,i=parseInt(o);if(isNaN(i))throw new n("\\@char has non-numeric argument "+o);if(i<0||i>1114111)throw new n("\\@char with invalid code point "+o);return i<=65535?s=String.fromCharCode(i):(i-=65536,s=String.fromCharCode(55296+(i>>10),56320+(1023&i))),{type:"textord",mode:r.mode,text:s}}});mt({type:"color",names:["\\textcolor"],numArgs:2,allowedInText:!0,argTypes:["color","original"],handler(e,t){let r=e.parser;const n=or(t[0],"color-token").color,o=t[1];return{type:"color",mode:r.mode,color:n,body:dt(o)}},htmlBuilder:(e,t)=>{const r=xt(e.body,t.withColor(e.color),!1);return $e(r)},mathmlBuilder:(e,t)=>{const r=Ft(e.body,t.withColor(e.color)),n=new Bt("mstyle",r);return n.setAttribute("mathcolor",e.color),n}}),mt({type:"color",names:["\\color"],numArgs:1,allowedInText:!0,argTypes:["color"],handler(e,t){let r=e.parser,n=e.breakOnTokenText;const o=or(t[0],"color-token").color;r.gullet.macros.set("\\current@color",o);const s=r.parseExpression(!0,n);return{type:"color",mode:r.mode,color:o,body:s}}}),mt({type:"cr",names:["\\\\"],numArgs:0,numOptionalArgs:0,allowedInText:!0,handler(e,t,r){let n=e.parser;const o="["===n.gullet.future().text?n.parseSizeGroup(!0):null,s=!n.settings.displayMode||!n.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:n.mode,newLine:s,size:o&&or(o,"size").value}},htmlBuilder(e,t){const r=Ye(["mspace"],[],t);return e.newLine&&(r.classes.push("katex-newline"),e.size&&(r.style.marginTop=N(H(e.size,t)))),r},mathmlBuilder(e,t){const r=new Bt("mspace");return e.newLine&&(r.setAttribute("linebreak","newline"),e.size&&r.setAttribute("height",N(H(e.size,t)))),r}});const yr={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},xr=e=>{const t=e.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(t))throw new n("Expected a control sequence",e);return t},wr=(e,t,r,n)=>{let o=e.gullet.macros.get(r.text);null==o&&(r.noexpand=!0,o={tokens:[r],numArgs:0,unexpandable:!e.gullet.isExpandable(r.text)}),e.gullet.macros.set(t,o,n)};mt({type:"internal",names:["\\global","\\long","\\\\globallong"],numArgs:0,allowedInText:!0,handler(e){let t=e.parser,r=e.funcName;t.consumeSpaces();const o=t.fetch();if(yr[o.text])return"\\global"!==r&&"\\\\globallong"!==r||(o.text=yr[o.text]),or(t.parseFunction(),"internal");throw new n("Invalid token after macro prefix",o)}}),mt({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],numArgs:0,allowedInText:!0,primitive:!0,handler(e){let t=e.parser,r=e.funcName,o=t.gullet.popToken();const s=o.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(s))throw new n("Expected a control sequence",o);let i,a=0;const l=[[]];for(;"{"!==t.gullet.future().text;)if(o=t.gullet.popToken(),"#"===o.text){if("{"===t.gullet.future().text){i=t.gullet.future(),l[a].push("{");break}if(o=t.gullet.popToken(),!/^[1-9]$/.test(o.text))throw new n('Invalid argument number "'+o.text+'"');if(parseInt(o.text)!==a+1)throw new n('Argument number "'+o.text+'" out of order');a++,l.push([])}else{if("EOF"===o.text)throw new n("Expected a macro definition");l[a].push(o.text)}let c=t.gullet.consumeArg().tokens;return i&&c.unshift(i),"\\edef"!==r&&"\\xdef"!==r||(c=t.gullet.expandTokens(c),c.reverse()),t.gullet.macros.set(s,{tokens:c,numArgs:a,delimiters:l},r===yr[r]),{type:"internal",mode:t.mode}}}),mt({type:"internal",names:["\\let","\\\\globallet"],numArgs:0,allowedInText:!0,primitive:!0,handler(e){let t=e.parser,r=e.funcName;const n=xr(t.gullet.popToken());t.gullet.consumeSpaces();const o=(e=>{let t=e.gullet.popToken();return"="===t.text&&(t=e.gullet.popToken()," "===t.text&&(t=e.gullet.popToken())),t})(t);return wr(t,n,o,"\\\\globallet"===r),{type:"internal",mode:t.mode}}}),mt({type:"internal",names:["\\futurelet","\\\\globalfuture"],numArgs:0,allowedInText:!0,primitive:!0,handler(e){let t=e.parser,r=e.funcName;const n=xr(t.gullet.popToken()),o=t.gullet.popToken(),s=t.gullet.popToken();return wr(t,n,s,"\\\\globalfuture"===r),t.gullet.pushToken(s),t.gullet.pushToken(o),{type:"internal",mode:t.mode}}});const vr=function(e,t,r){const n=ee(ne.math[e]&&ne.math[e].replace||e,t,r);if(!n)throw new Error("Unsupported symbol "+e+" and font size "+t+".");return n},kr=function(e,t,r,n){const o=r.havingBaseStyle(t),s=Ye(n.concat(o.sizingClasses(r)),[e],r),i=o.sizeMultiplier/r.sizeMultiplier;return s.height*=i,s.depth*=i,s.maxFontSize=o.sizeMultiplier,s},zr=function(e,t,r){const n=t.havingBaseStyle(r),o=(1-t.sizeMultiplier/n.sizeMultiplier)*t.fontMetrics().axisHeight;e.classes.push("delimcenter"),e.style.top=N(o),e.height-=o,e.depth+=o},Sr=function(e,t,r,n,o,s){const i=function(e,t,r,n){return Pe(e,"Size"+t+"-Regular",r,n)}(e,t,o,n),a=kr(Ye(["delimsizing","size"+t],[i],n),S.TEXT,n,s);return r&&zr(a,n,S.TEXT),a},Mr=function(e,t,r){let n;n="Size1-Regular"===t?"delim-size1":"delim-size4";return{type:"elem",elem:Ye(["delimsizinginner",n],[Ye([],[Pe(e,t,r)])])}},Ar=function(e,t,r){const n=K["Size4-Regular"][e.charCodeAt(0)]?K["Size4-Regular"][e.charCodeAt(0)][4]:K["Size1-Regular"][e.charCodeAt(0)][4],o=new $("inner",function(e,t){switch(e){case"\u239c":return C("M291 0 H417 V"+t+" H291z");case"\u2223":return C("M145 0 H188 V"+t+" H145z");case"\u2225":return C("M145 0 H188 V"+t+" H145z")+C("M367 0 H410 V"+t+" H367z");case"\u239f":return C("M457 0 H583 V"+t+" H457z");case"\u23a2":return C("M319 0 H403 V"+t+" H319z");case"\u23a5":return C("M263 0 H347 V"+t+" H263z");case"\u23aa":return C("M384 0 H504 V"+t+" H384z");case"\u23d0":return C("M312 0 H355 V"+t+" H312z");case"\u2016":return C("M257 0 H300 V"+t+" H257z")+C("M478 0 H521 V"+t+" H478z");default:return""}}(e,Math.round(1e3*t))),s=new _([o],{width:N(n),height:N(t),style:"width:"+N(n),viewBox:"0 0 "+1e3*n+" "+Math.round(1e3*t),preserveAspectRatio:"xMinYMin"}),i=We([],[s],r);return i.height=t,i.style.height=N(t),i.style.width=N(n),{type:"elem",elem:i}},Tr={type:"kern",size:-.008},Cr=new Set(["|","\\lvert","\\rvert","\\vert"]),Br=new Set(["\\|","\\lVert","\\rVert","\\Vert"]),qr=function(e,t,r,n,o,s){let i,a,l,c,h="",m=0;i=l=c=e,a=null;let u="Size1-Regular";"\\uparrow"===e?l=c="\u23d0":"\\Uparrow"===e?l=c="\u2016":"\\downarrow"===e?i=l="\u23d0":"\\Downarrow"===e?i=l="\u2016":"\\updownarrow"===e?(i="\\uparrow",l="\u23d0",c="\\downarrow"):"\\Updownarrow"===e?(i="\\Uparrow",l="\u2016",c="\\Downarrow"):Cr.has(e)?(l="\u2223",h="vert",m=333):Br.has(e)?(l="\u2225",h="doublevert",m=556):"["===e||"\\lbrack"===e?(i="\u23a1",l="\u23a2",c="\u23a3",u="Size4-Regular",h="lbrack",m=667):"]"===e||"\\rbrack"===e?(i="\u23a4",l="\u23a5",c="\u23a6",u="Size4-Regular",h="rbrack",m=667):"\\lfloor"===e||"\u230a"===e?(l=i="\u23a2",c="\u23a3",u="Size4-Regular",h="lfloor",m=667):"\\lceil"===e||"\u2308"===e?(i="\u23a1",l=c="\u23a2",u="Size4-Regular",h="lceil",m=667):"\\rfloor"===e||"\u230b"===e?(l=i="\u23a5",c="\u23a6",u="Size4-Regular",h="rfloor",m=667):"\\rceil"===e||"\u2309"===e?(i="\u23a4",l=c="\u23a5",u="Size4-Regular",h="rceil",m=667):"("===e||"\\lparen"===e?(i="\u239b",l="\u239c",c="\u239d",u="Size4-Regular",h="lparen",m=875):")"===e||"\\rparen"===e?(i="\u239e",l="\u239f",c="\u23a0",u="Size4-Regular",h="rparen",m=875):"\\{"===e||"\\lbrace"===e?(i="\u23a7",a="\u23a8",c="\u23a9",l="\u23aa",u="Size4-Regular"):"\\}"===e||"\\rbrace"===e?(i="\u23ab",a="\u23ac",c="\u23ad",l="\u23aa",u="Size4-Regular"):"\\lgroup"===e||"\u27ee"===e?(i="\u23a7",c="\u23a9",l="\u23aa",u="Size4-Regular"):"\\rgroup"===e||"\u27ef"===e?(i="\u23ab",c="\u23ad",l="\u23aa",u="Size4-Regular"):"\\lmoustache"===e||"\u23b0"===e?(i="\u23a7",c="\u23ad",l="\u23aa",u="Size4-Regular"):"\\rmoustache"!==e&&"\u23b1"!==e||(i="\u23ab",c="\u23a9",l="\u23aa",u="Size4-Regular");const p=vr(i,u,o),d=p.height+p.depth,g=vr(l,u,o),f=g.height+g.depth,b=vr(c,u,o),y=b.height+b.depth;let x=0,w=1;if(null!==a){const e=vr(a,u,o);x=e.height+e.depth,w=2}const v=d+y+x,k=v+Math.max(0,Math.ceil((t-v)/(w*f)))*w*f;let z=n.fontMetrics().axisHeight;r&&(z*=n.sizeMultiplier);const M=k/2-z,A=[];if(h.length>0){const e=k-d-y,t=Math.round(1e3*k),r=function(e,t){switch(e){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+t+" v1759 v84 h347 v-84\nH403z M403 1759 V0 H319 V1759 v"+t+" v1759 v84 h84z";case"rbrack":return"M347 1759 V0 H0 V84 H263 V1759 v"+t+" v1759 H0 v84 H347z\nM347 1759 V0 H263 V1759 v"+t+" v1759 h84z";case"vert":return"M145 15 v585 v"+t+" v585 c2.667,10,9.667,15,21,15\nc10,0,16.667,-5,20,-15 v-585 v"+-t+" v-585 c-2.667,-10,-9.667,-15,-21,-15\nc-10,0,-16.667,5,-20,15z M188 15 H145 v585 v"+t+" v585 h43z";case"doublevert":return"M145 15 v585 v"+t+" v585 c2.667,10,9.667,15,21,15\nc10,0,16.667,-5,20,-15 v-585 v"+-t+" v-585 c-2.667,-10,-9.667,-15,-21,-15\nc-10,0,-16.667,5,-20,15z M188 15 H145 v585 v"+t+" v585 h43z\nM367 15 v585 v"+t+" v585 c2.667,10,9.667,15,21,15\nc10,0,16.667,-5,20,-15 v-585 v"+-t+" v-585 c-2.667,-10,-9.667,-15,-21,-15\nc-10,0,-16.667,5,-20,15z M410 15 H367 v585 v"+t+" v585 h43z";case"lfloor":return"M319 602 V0 H403 V602 v"+t+" v1715 h263 v84 H319z\nMM319 602 V0 H403 V602 v"+t+" v1715 H319z";case"rfloor":return"M319 602 V0 H403 V602 v"+t+" v1799 H0 v-84 H319z\nMM319 602 V0 H403 V602 v"+t+" v1715 H319z";case"lceil":return"M403 1759 V84 H666 V0 H319 V1759 v"+t+" v602 h84z\nM403 1759 V0 H319 V1759 v"+t+" v602 h84z";case"rceil":return"M347 1759 V0 H0 V84 H263 V1759 v"+t+" v602 h84z\nM347 1759 V0 h-84 V1759 v"+t+" v602 h84z";case"lparen":return"M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1\nc-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,\n-36,557 l0,"+(t+84)+"c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,\n949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9\nc0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,\n-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189\nl0,-"+(t+92)+"c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,\n-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z";case"rparen":return"M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,\n63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5\nc11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,"+(t+9)+"\nc-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664\nc-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11\nc0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17\nc242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558\nl0,-"+(t+144)+"c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,\n-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z";default:throw new Error("Unknown stretchy delimiter.")}}(h,Math.round(1e3*e)),o=new $(h,r),s=N(m/1e3),i=N(t/1e3),a=new _([o],{width:s,height:i,viewBox:"0 0 "+m+" "+t}),l=We([],[a],n);l.height=t/1e3,l.style.width=s,l.style.height=i,A.push({type:"elem",elem:l})}else{if(A.push(Mr(c,u,o)),A.push(Tr),null===a){const e=k-d-y+.016;A.push(Ar(l,e,n))}else{const e=(k-d-y-x)/2+.016;A.push(Ar(l,e,n)),A.push(Tr),A.push(Mr(a,u,o)),A.push(Tr),A.push(Ar(l,e,n))}A.push(Tr),A.push(Mr(i,u,o))}const T=n.havingBaseStyle(S.TEXT),C=Ke({positionType:"bottom",positionData:M,children:A});return kr(Ye(["delimsizing","mult"],[C],T),S.TEXT,n,s)},Ir=.08,Rr=function(e,t,r,n,o){const s=function(e,t,r){t*=1e3;let n="";switch(e){case"sqrtMain":n=function(e,t){return"M95,"+(622+e+t)+"\nc-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14\nc0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54\nc44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10\ns173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429\nc69,-144,104.5,-217.7,106.5,-221\nl"+e/2.075+" -"+e+"\nc5.3,-9.3,12,-14,20,-14\nH400000v"+(40+e)+"H845.2724\ns-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7\nc-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z\nM"+(834+e)+" "+t+"h400000v"+(40+e)+"h-400000z"}(t,B);break;case"sqrtSize1":n=function(e,t){return"M263,"+(601+e+t)+"c0.7,0,18,39.7,52,119\nc34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120\nc340,-704.7,510.7,-1060.3,512,-1067\nl"+e/2.084+" -"+e+"\nc4.7,-7.3,11,-11,19,-11\nH40000v"+(40+e)+"H1012.3\ns-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232\nc-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1\ns-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26\nc-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z\nM"+(1001+e)+" "+t+"h400000v"+(40+e)+"h-400000z"}(t,B);break;case"sqrtSize2":n=function(e,t){return"M983 "+(10+e+t)+"\nl"+e/3.13+" -"+e+"\nc4,-6.7,10,-10,18,-10 H400000v"+(40+e)+"\nH1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7\ns-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744\nc-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30\nc26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722\nc56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5\nc53.7,-170.3,84.5,-266.8,92.5,-289.5z\nM"+(1001+e)+" "+t+"h400000v"+(40+e)+"h-400000z"}(t,B);break;case"sqrtSize3":n=function(e,t){return"M424,"+(2398+e+t)+"\nc-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514\nc0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20\ns-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121\ns209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081\nl"+e/4.223+" -"+e+"c4,-6.7,10,-10,18,-10 H400000\nv"+(40+e)+"H1014.6\ns-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185\nc-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2z M"+(1001+e)+" "+t+"\nh400000v"+(40+e)+"h-400000z"}(t,B);break;case"sqrtSize4":n=function(e,t){return"M473,"+(2713+e+t)+"\nc339.3,-1799.3,509.3,-2700,510,-2702 l"+e/5.298+" -"+e+"\nc3.3,-7.3,9.3,-11,18,-11 H400000v"+(40+e)+"H1017.7\ns-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200\nc0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26\ns76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,\n606zM"+(1001+e)+" "+t+"h400000v"+(40+e)+"H1017.7z"}(t,B);break;case"sqrtTall":n=function(e,t,r){return"M702 "+(e+t)+"H400000"+(40+e)+"\nH742v"+(r-54-t-e)+"l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1\nh-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170\nc-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667\n219 661 l218 661zM702 "+t+"H400000v"+(40+e)+"H742z"}(t,B,r)}return n}(e,n,r),i=new $(e,s),a=new _([i],{width:"400em",height:N(t),viewBox:"0 0 400000 "+r,preserveAspectRatio:"xMinYMin slice"});return We(["hide-tail"],[a],o)},Or=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230a","\u230b","\\lceil","\\rceil","\u2308","\u2309","\\surd"]),Er=new Set(["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27ee","\u27ef","\\lmoustache","\\rmoustache","\u23b0","\u23b1"]),Hr=new Set(["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"]),Nr=[0,1.2,1.8,2.4,3],Dr=function(e,t,r,o,s){if("<"===e||"\\lt"===e||"\u27e8"===e?e="\\langle":">"!==e&&"\\gt"!==e&&"\u27e9"!==e||(e="\\rangle"),Or.has(e)||Hr.has(e))return Sr(e,t,!1,r,o,s);if(Er.has(e))return qr(e,Nr[t],!1,r,o,s);throw new n("Illegal delimiter: '"+e+"'")},Lr=[{type:"small",style:S.SCRIPTSCRIPT},{type:"small",style:S.SCRIPT},{type:"small",style:S.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],Fr=[{type:"small",style:S.SCRIPTSCRIPT},{type:"small",style:S.SCRIPT},{type:"small",style:S.TEXT},{type:"stack"}],Pr=[{type:"small",style:S.SCRIPTSCRIPT},{type:"small",style:S.SCRIPT},{type:"small",style:S.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],Vr=function(e){if("small"===e.type)return"Main-Regular";if("large"===e.type)return"Size"+e.size+"-Regular";if("stack"===e.type)return"Size4-Regular";{const t=e.type;throw new Error("Add support for delim type '"+t+"' here.")}},Gr=function(e,t,r,n){for(let o=Math.min(2,3-n.style.size);o<r.length;o++){const s=r[o];if("stack"===s.type)break;const i=vr(e,Vr(s),"math");let a=i.height+i.depth;if("small"===s.type){a*=n.havingBaseStyle(s.style).sizeMultiplier}if(a>t)return s}return r[r.length-1]},jr=function(e,t,r,n,o,s){let i;"<"===e||"\\lt"===e||"\u27e8"===e?e="\\langle":">"!==e&&"\\gt"!==e&&"\u27e9"!==e||(e="\\rangle"),i=Hr.has(e)?Lr:Or.has(e)?Pr:Fr;const a=Gr(e,t,i,n);return"small"===a.type?function(e,t,r,n,o,s){const i=Pe(e,"Main-Regular",o,n),a=kr(i,t,n,s);return r&&zr(a,n,t),a}(e,a.style,r,n,o,s):"large"===a.type?Sr(e,a.size,r,n,o,s):qr(e,t,r,n,o,s)},Ur=function(e,t,r,n,o,s){const i=n.fontMetrics().axisHeight*n.sizeMultiplier,a=5/n.fontMetrics().ptPerEm,l=Math.max(t-i,r+i),c=Math.max(l/500*901,2*l-a);return jr(e,c,!0,n,o,s)},Xr={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},Yr=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230a","\u230b","\\lceil","\\rceil","\u2308","\u2309","<",">","\\langle","\u27e8","\\rangle","\u27e9","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27ee","\u27ef","\\lmoustache","\\rmoustache","\u23b0","\u23b1","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."]);function Wr(e){return"isMiddle"in e}function _r(e,t){const r=ir(e);if(r&&Yr.has(r.text))return r;throw new n(r?"Invalid delimiter '"+r.text+"' after '"+t.funcName+"'":"Invalid delimiter type '"+e.type+"'",e)}function $r(e){if(!e.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}mt({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],numArgs:1,argTypes:["primitive"],handler:(e,t)=>{const r=_r(pt(t[0]),e);return{type:"delimsizing",mode:e.parser.mode,size:Xr[e.funcName].size,mclass:Xr[e.funcName].mclass,delim:r.text}},htmlBuilder:(e,t)=>"."===e.delim?Ye([e.mclass]):Dr(e.delim,e.size,t,e.mode,[e.mclass]),mathmlBuilder:e=>{const t=[];"."!==e.delim&&t.push(Et(e.delim,e.mode));const r=new Bt("mo",t);"mopen"===e.mclass||"mclose"===e.mclass?r.setAttribute("fence","true"):r.setAttribute("fence","false"),r.setAttribute("stretchy","true");const n=N(Nr[e.size]);return r.setAttribute("minsize",n),r.setAttribute("maxsize",n),r}}),mt({type:"leftright-right",names:["\\right"],numArgs:1,primitive:!0,handler:(e,t)=>{const r=e.parser.gullet.macros.get("\\current@color");if(r&&"string"!=typeof r)throw new n("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:e.parser.mode,delim:_r(t[0],e).text,color:r}}}),mt({type:"leftright",names:["\\left"],numArgs:1,primitive:!0,handler:(e,t)=>{const r=_r(t[0],e),n=e.parser;++n.leftrightDepth;const o=n.parseExpression(!1);--n.leftrightDepth,n.expect("\\right",!1);const s=or(n.parseFunction(),"leftright-right");return{type:"leftright",mode:n.mode,body:o,left:r.text,right:s.delim,rightColor:s.color}},htmlBuilder:(e,t)=>{$r(e);const r=xt(e.body,t,!0,["mopen","mclose"]);let n,o,s=0,i=0,a=!1;for(let e=0;e<r.length;e++){Wr(r[e])?a=!0:(s=Math.max(r[e].height,s),i=Math.max(r[e].depth,i))}if(s*=t.sizeMultiplier,i*=t.sizeMultiplier,n="."===e.left?St(t,["mopen"]):Ur(e.left,s,i,t,e.mode,["mopen"]),r.unshift(n),a)for(let t=1;t<r.length;t++){const n=r[t];if(Wr(n)){const o=n.isMiddle;r[t]=Ur(o.delim,s,i,o.options,e.mode,[])}}if("."===e.right)o=St(t,["mclose"]);else{const r=e.rightColor?t.withColor(e.rightColor):t;o=Ur(e.right,s,i,r,e.mode,["mclose"])}return r.push(o),Ye(["minner"],r,t)},mathmlBuilder:(e,t)=>{$r(e);const r=Ft(e.body,t);if("."!==e.left){const t=new Bt("mo",[Et(e.left,e.mode)]);t.setAttribute("fence","true"),r.unshift(t)}if("."!==e.right){const t=new Bt("mo",[Et(e.right,e.mode)]);t.setAttribute("fence","true"),e.rightColor&&t.setAttribute("mathcolor",e.rightColor),r.push(t)}return Ht(r)}}),mt({type:"middle",names:["\\middle"],numArgs:1,primitive:!0,handler:(e,t)=>{const r=_r(t[0],e);if(!e.parser.leftrightDepth)throw new n("\\middle without preceding \\left",r);return{type:"middle",mode:e.parser.mode,delim:r.text}},htmlBuilder:(e,t)=>{let r;return"."===e.delim?r=St(t,[]):(r=Dr(e.delim,1,t,e.mode,[]),r.isMiddle={delim:e.delim,options:t}),r},mathmlBuilder:(e,t)=>{const r="\\vert"===e.delim||"|"===e.delim?Et("|","text"):Et(e.delim,e.mode),n=new Bt("mo",[r]);return n.setAttribute("fence","true"),n.setAttribute("lspace","0.05em"),n.setAttribute("rspace","0.05em"),n}});mt({type:"enclose",names:["\\colorbox"],numArgs:2,allowedInText:!0,argTypes:["color","hbox"],handler(e,t,r){let n=e.parser,o=e.funcName;const s=or(t[0],"color-token").color,i=t[1];return{type:"enclose",mode:n.mode,label:o,backgroundColor:s,body:i}},htmlBuilder:(e,t)=>{const r=Ze(Mt(e.body,t),t),n=e.label.slice(1);let o,s,i=t.sizeMultiplier;const a=m(e.body);if("sout"===n)o=Ye(["katex-stretchy","katex-sout"]),o.height=t.fontMetrics().defaultRuleThickness/i,s=-.5*t.fontMetrics().xHeight;else if("phase"===n){const e=H({number:.6,unit:"pt"},t),n=H({number:.35,unit:"ex"},t);i/=t.havingBaseSizing().sizeMultiplier;const a=r.height+r.depth+e+n;r.style.paddingLeft=N(a/2+e);const c=Math.floor(1e3*a*i),h="M400000 "+(l=c)+" H0 L"+l/2+" 0 l65 45 L145 "+(l-80)+" H400000z",m=new _([new $("phase",h)],{width:"400em",height:N(c/1e3),viewBox:"0 0 400000 "+c,preserveAspectRatio:"xMinYMin slice"});o=We(["hide-tail"],[m],t),o.style.height=N(a),s=r.depth+e+n}else{let i,l;/cancel/.test(n)?a||r.classes.push("cancel-pad"):"angl"===n?r.classes.push("anglpad"):r.classes.push("boxpad");let c=0;/box/.test(n)?(c=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness),i=t.fontMetrics().fboxsep+("colorbox"===n?0:c),l=i):"angl"===n?(c=Math.max(t.fontMetrics().defaultRuleThickness,t.minRuleThickness),i=4*c,l=Math.max(0,.25-r.depth)):(i=a?.2:0,l=i),o=function(e,t,r,n,o){let s;const i=e.height+e.depth+r+n;if(/fbox|color|angl/.test(t)){if(s=Ye(["katex-stretchy",t],[],o),"fbox"===t){const e=o.color&&o.getColor();e&&(s.style.borderColor=e)}}else{const e=[];/^[bx]cancel$/.test(t)&&e.push(new Z({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(t)&&e.push(new Z({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));const r=new _(e,{width:"100%",height:N(i)});s=We([],[r],o)}return s.height=i,s.style.height=N(i),s}(r,n,i,l,t),/fbox|boxed|fcolorbox/.test(n)?(o.style.borderStyle="solid",o.style.borderWidth=N(c)):"angl"===n&&.049!==c&&(o.style.borderTopWidth=N(c),o.style.borderRightWidth=N(c)),s=r.depth+l,e.backgroundColor&&(o.style.backgroundColor=e.backgroundColor,e.borderColor&&(o.style.borderColor=e.borderColor))}var l;let c;if(e.backgroundColor)c=Ke({positionType:"individualShift",children:[{type:"elem",elem:o,shift:s},{type:"elem",elem:r,shift:0}]});else{const e=/cancel|phase/.test(n)?["svg-align"]:[];c=Ke({positionType:"individualShift",children:[{type:"elem",elem:r,shift:0},{type:"elem",elem:o,shift:s,wrapperClasses:e}]})}return/cancel/.test(n)&&(c.height=r.height,c.depth=r.depth),/cancel/.test(n)&&!a?Ye(["mord","cancel-lap"],[c],t):Ye(["mord"],[c],t)},mathmlBuilder:(e,t)=>{let r;const n=new Bt(e.label.includes("colorbox")?"mpadded":"menclose",[Vt(e.body,t)]);switch(e.label){case"\\cancel":n.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":n.setAttribute("notation","downdiagonalstrike");break;case"\\phase":n.setAttribute("notation","phasorangle");break;case"\\sout":n.setAttribute("notation","horizontalstrike");break;case"\\fbox":n.setAttribute("notation","box");break;case"\\angl":n.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(r=t.fontMetrics().fboxsep*t.fontMetrics().ptPerEm,n.setAttribute("width","+"+2*r+"pt"),n.setAttribute("height","+"+2*r+"pt"),n.setAttribute("lspace",r+"pt"),n.setAttribute("voffset",r+"pt"),"\\fcolorbox"===e.label){const r=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness);n.setAttribute("style","border: "+N(r)+" solid "+e.borderColor)}break;case"\\xcancel":n.setAttribute("notation","updiagonalstrike downdiagonalstrike")}return e.backgroundColor&&n.setAttribute("mathbackground",e.backgroundColor),n}}),mt({type:"enclose",names:["\\fcolorbox"],numArgs:3,allowedInText:!0,argTypes:["color","color","hbox"],handler(e,t,r){let n=e.parser,o=e.funcName;const s=or(t[0],"color-token").color,i=or(t[1],"color-token").color,a=t[2];return{type:"enclose",mode:n.mode,label:o,backgroundColor:i,borderColor:s,body:a}}}),mt({type:"enclose",names:["\\fbox"],numArgs:1,argTypes:["hbox"],allowedInText:!0,handler(e,t){return{type:"enclose",mode:e.parser.mode,label:"\\fbox",body:t[0]}}}),mt({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\phase"],numArgs:1,handler(e,t){let r=e.parser,n=e.funcName;const o=t[0];return{type:"enclose",mode:r.mode,label:n,body:o}}}),mt({type:"enclose",names:["\\sout"],numArgs:1,allowedInText:!0,handler(e,t){let r=e.parser,n=e.funcName;"math"===r.mode&&r.settings.reportNonstrict("mathVsSout","LaTeX's \\sout works only in text mode");const o=t[0];return{type:"enclose",mode:r.mode,label:n,body:o}}}),mt({type:"enclose",names:["\\angl"],numArgs:1,argTypes:["hbox"],allowedInText:!1,handler(e,t){return{type:"enclose",mode:e.parser.mode,label:"\\angl",body:t[0]}}});const Zr={};function Kr(e){let t=e.type,r=e.names,n=e.props,o=e.handler,s=e.htmlBuilder,i=e.mathmlBuilder;const a={type:t,numArgs:n.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:o};for(let e=0;e<r.length;++e)Zr[r[e]]=a;s&&(ct[t]=s),i&&(ht[t]=i)}const Jr={};function Qr(e,t){Jr[e]=t}class en{constructor(e,t,r){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=e,this.start=t,this.end=r}static range(e,t){return t?e&&e.loc&&t.loc&&e.loc.lexer===t.loc.lexer?new en(e.loc.lexer,e.loc.start,t.loc.end):null:e&&e.loc}}class tn{constructor(e,t){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=e,this.loc=t}range(e,t){return new tn(t,en.range(this,e))}}function rn(e){const t=[];e.consumeSpaces();let r=e.fetch().text;for("\\relax"===r&&(e.consume(),e.consumeSpaces(),r=e.fetch().text);"\\hline"===r||"\\hdashline"===r;)e.consume(),t.push("\\hdashline"===r),e.consumeSpaces(),r=e.fetch().text;return t}const nn=e=>{if(!e.parser.settings.displayMode)throw new n("{"+e.envName+"} can be used only in display mode.")},on=new Set(["gather","gather*"]);function sn(e){if(!e.includes("ed"))return!e.includes("*")}function an(e,t,r){let o=t.hskipBeforeAndAfter,s=t.addJot,i=t.cols,a=t.arraystretch,l=t.colSeparationType,c=t.autoTag,h=t.singleRow,m=t.emptySingleRow,u=t.maxNumCols,p=t.leqno;if(e.gullet.beginGroup(),h||e.gullet.macros.set("\\cr","\\\\\\relax"),!a){const t=e.gullet.expandMacroAsText("\\arraystretch");if(null==t)a=1;else if(a=parseFloat(t),!a||a<0)throw new n("Invalid \\arraystretch: "+t)}e.gullet.beginGroup();let d=[];const g=[d],f=[],b=[],y=null!=c?[]:void 0;function x(){c&&e.gullet.macros.set("\\@eqnsw","1",!0)}function w(){y&&(e.gullet.macros.get("\\df@tag")?(y.push(e.subparse([new tn("\\df@tag")])),e.gullet.macros.set("\\df@tag",void 0,!0)):y.push(Boolean(c)&&"1"===e.gullet.macros.get("\\@eqnsw")))}for(x(),b.push(rn(e));;){const t=e.parseExpression(!1,h?"\\end":"\\\\");e.gullet.endGroup(),e.gullet.beginGroup();let o={type:"ordgroup",mode:e.mode,body:t};r&&(o={type:"styling",mode:e.mode,style:r,resetFont:!0,body:[o]}),d.push(o);const s=e.fetch().text;if("&"===s){if(u&&d.length===u){if(h||l)throw new n("Too many tab characters: &",e.nextToken);e.settings.reportNonstrict("textEnv","Too few columns specified in the {array} column argument.")}e.consume()}else{if("\\end"===s){w(),1!==d.length||"styling"!==o.type||1!==o.body.length||"ordgroup"!==o.body[0].type||0!==o.body[0].body.length||!(g.length>1)&&m||Array.isArray(null==y?void 0:y[y.length-1])||g.pop(),b.length<g.length+1&&b.push([]);break}if("\\\\"!==s)throw new n("Expected & or \\\\ or \\cr or \\end",e.nextToken);{let t;e.consume()," "!==e.gullet.future().text&&(t=e.parseSizeGroup(!0)),f.push(t?t.value:null),w(),b.push(rn(e)),d=[],g.push(d),x()}}}return e.gullet.endGroup(),e.gullet.endGroup(),{type:"array",mode:e.mode,addJot:s,arraystretch:a,body:g,cols:i,rowGaps:f,hskipBeforeAndAfter:o,hLinesBeforeRow:b,colSeparationType:l,tags:y,leqno:p}}function ln(e){return"d"===e.slice(0,1)?"display":"text"}const cn=function(e,t){let r,o;const s=e.body.length,i=e.hLinesBeforeRow;let a=0;const l=new Array(s),c=[],h=Math.max(t.fontMetrics().arrayRuleWidth,t.minRuleThickness),m=1/t.fontMetrics().ptPerEm;let u=5*m;if(e.colSeparationType&&"small"===e.colSeparationType){u=t.havingStyle(S.SCRIPT).sizeMultiplier/t.sizeMultiplier*.2778}const p="CD"===e.colSeparationType?H({number:3,unit:"ex"},t):12*m,d=3*m,g=e.arraystretch*p,f=.7*g,b=.3*g;let y=0;function x(e){for(let t=0;t<e.length;++t)t>0&&(y+=.25),c.push({pos:y,isDashed:e[t]})}for(x(i[0]),r=0;r<e.body.length;++r){const n=e.body[r];let s=f,c=b;a<n.length&&(a=n.length);const h={cells:new Array(n.length),height:0,depth:0,pos:0};for(o=0;o<n.length;++o){const e=Mt(n[o],t);c<e.depth&&(c=e.depth),s<e.height&&(s=e.height),h.cells[o]=e}const m=e.rowGaps[r];let u=0;m&&(u=H(m,t),u>0&&(u+=b,c<u&&(c=u),u=0)),e.addJot&&r<e.body.length-1&&(c+=d),h.height=s,h.depth=c,y+=s,h.pos=y,y+=c+u,l[r]=h,x(i[r+1])}const w=y/2+t.fontMetrics().axisHeight,v=e.cols||[],k=[];let z,M;const A=[];if(e.tags&&e.tags.some(e=>e))for(r=0;r<s;++r){const n=l[r],o=n.pos-w,s=e.tags[r];let i;i=!0===s?Ye(["eqn-num"],[],t):Ye([],!1===s?[]:xt(s,t,!0),t),i.depth=n.depth,i.height=n.height,A.push({type:"elem",elem:i,shift:o})}for(o=0,M=0;o<a||M<v.length;++o,++M){var T;let i,c=v[M],m=!0;for(;"separator"===(null==(C=c)?void 0:C.type);){var C;if(m||(z=Ye(["arraycolsep"],[]),z.style.width=N(t.fontMetrics().doubleRuleSep),k.push(z)),"|"!==c.separator&&":"!==c.separator)throw new n("Invalid separator type: "+c.separator);{const e="|"===c.separator?"solid":"dashed",r=Ye(["vertical-separator"],[],t);r.style.height=N(y),r.style.borderRightWidth=N(h),r.style.borderRightStyle=e,r.style.margin="0 "+N(-h/2);const n=y-w;n&&(r.style.verticalAlign=N(-n)),k.push(r)}M++,c=v[M],m=!1}if(o>=a)continue;var B,q;if(o>0||e.hskipBeforeAndAfter)i=null!=(B=null==(q=c)?void 0:q.pregap)?B:u,0!==i&&(z=Ye(["arraycolsep"],[]),z.style.width=N(i),k.push(z));const p=[];for(r=0;r<s;++r){const e=l[r],t=e.cells[o];if(!t)continue;const n=e.pos-w;t.depth=e.depth,t.height=e.height,p.push({type:"elem",elem:t,shift:n})}const d=Ke({positionType:"individualShift",children:p}),g=Ye(["col-align-"+((null==(T=c)?void 0:T.align)||"c")],[d]);var I,R;if(k.push(g),o<a-1||e.hskipBeforeAndAfter)i=null!=(I=null==(R=c)?void 0:R.postgap)?I:u,0!==i&&(z=Ye(["arraycolsep"],[]),z.style.width=N(i),k.push(z))}let O=Ye(["mtable"],k);if(c.length>0){const e=_e("katex-hline",t,h),r=_e("katex-hdashline",t,h),n=[{type:"elem",elem:O,shift:0}];for(;c.length>0;){const t=c.pop(),o=t.pos-w;t.isDashed?n.push({type:"elem",elem:r,shift:o}):n.push({type:"elem",elem:e,shift:o})}O=Ke({positionType:"individualShift",children:n})}if(0===A.length)return Ye(["mord"],[O],t);{const e=Ke({positionType:"individualShift",children:A}),r=Ye(["katex-tag"],[e],t);return $e([O,r])}},hn={c:"center ",l:"left ",r:"right "},mn=function(e,t){const r=[],n=new Bt("mtd",[],["mtr-glue"]),o=new Bt("mtd",[],["mml-eqn-num"]);for(let s=0;s<e.body.length;s++){const i=e.body[s],a=[];for(let e=0;e<i.length;e++)a.push(new Bt("mtd",[Vt(i[e],t)]));e.tags&&e.tags[s]&&(a.unshift(n),a.push(n),e.leqno?a.unshift(o):a.push(o)),r.push(new Bt("mtr",a))}let s=new Bt("mtable",r);const i=.5===e.arraystretch?.1:.16+e.arraystretch-1+(e.addJot?.09:0);s.setAttribute("rowspacing",N(i));let a="",l="";if(e.cols&&e.cols.length>0){const t=e.cols;let r="",n=!1,o=0,i=t.length;"separator"===t[0].type&&(a+="top ",o=1),"separator"===t[t.length-1].type&&(a+="bottom ",i-=1);for(let e=o;e<i;e++){const o=t[e];"align"===o.type?(l+=hn[o.align],n&&(r+="none "),n=!0):"separator"===o.type&&n&&(r+="|"===o.separator?"solid ":"dashed ",n=!1)}s.setAttribute("columnalign",l.trim()),/[sd]/.test(r)&&s.setAttribute("columnlines",r.trim())}if("align"===e.colSeparationType){const t=e.cols||[];let r="";for(let e=1;e<t.length;e++)r+=e%2?"0em ":"1em ";s.setAttribute("columnspacing",r.trim())}else"alignat"===e.colSeparationType||"gather"===e.colSeparationType?s.setAttribute("columnspacing","0em"):"small"===e.colSeparationType?s.setAttribute("columnspacing","0.2778em"):"CD"===e.colSeparationType?s.setAttribute("columnspacing","0.5em"):s.setAttribute("columnspacing","1em");let c="";const h=e.hLinesBeforeRow;a+=h[0].length>0?"left ":"",a+=h[h.length-1].length>0?"right ":"";for(let e=1;e<h.length-1;e++)c+=0===h[e].length?"none ":h[e][0]?"dashed ":"solid ";return/[sd]/.test(c)&&s.setAttribute("rowlines",c.trim()),""!==a&&(s=new Bt("menclose",[s]),s.setAttribute("notation",a.trim())),e.arraystretch&&e.arraystretch<1&&(s=new Bt("mstyle",[s]),s.setAttribute("scriptlevel","1")),s},un=function(e,t){e.envName.includes("ed")||nn(e);const r=[],o="split"===e.envName,s=an(e.parser,{cols:r,addJot:!0,autoTag:o?void 0:sn(e.envName),emptySingleRow:!0,colSeparationType:e.envName.includes("at")?"alignat":"align",maxNumCols:o?2:void 0,leqno:e.parser.settings.leqno},"display");let i=0,a=0;const l={type:"ordgroup",mode:e.mode,body:[]};if(t[0]&&"ordgroup"===t[0].type){const e="Number of columns should be a positive integer",r=ar(t[0],e);if(!/^[0-9]+$/.test(r)||Number(r)<1)throw new n(e,t[0]);i=Number(r),a=2*i}const c=!a;s.body.forEach(function(e){for(let t=1;t<e.length;t+=2){const r=or(e[t],"styling");or(r.body[0],"ordgroup").body.unshift(l)}if(c)a<e.length&&(a=e.length);else{const t=e.length/2;if(i<t)throw new n("Too many math in a row: expected "+i+", but got "+t,e[0])}});for(let e=0;e<a;++e){let t="r",n=0;e%2==1?t="l":e>0&&c&&(n=1),r[e]={type:"align",align:t,pregap:n,postgap:0}}return s.colSeparationType=c?"align":"alignat",s};Kr({type:"array",names:["array","darray"],props:{numArgs:1},handler(e,t){const r=(ir(t[0])?[t[0]]:or(t[0],"ordgroup").body).map(function(e){const t=sr(e).text;if("lcr".includes(t))return{type:"align",align:t};if("|"===t)return{type:"separator",separator:"|"};if(":"===t)return{type:"separator",separator:":"};throw new n("Unknown column alignment: "+t,e)}),o={cols:r,hskipBeforeAndAfter:!0,maxNumCols:r.length};return an(e.parser,o,ln(e.envName))},htmlBuilder:cn,mathmlBuilder:mn}),Kr({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(e){const t={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[e.envName.replace("*","")];let r="c";const o={hskipBeforeAndAfter:!1,cols:[{type:"align",align:r}]};if("*"===e.envName.charAt(e.envName.length-1)){const t=e.parser;if(t.consumeSpaces(),"["===t.fetch().text){if(t.consume(),t.consumeSpaces(),r=t.fetch().text,!"lcr".includes(r))throw new n("Expected l or c or r",t.nextToken);t.consume(),t.consumeSpaces(),t.expect("]"),t.consume(),o.cols=[{type:"align",align:r}]}}const s=an(e.parser,o,ln(e.envName)),i=Math.max(0,...s.body.map(e=>e.length));return s.cols=new Array(i).fill({type:"align",align:r}),t?{type:"leftright",mode:e.mode,body:[s],left:t[0],right:t[1],rightColor:void 0}:s},htmlBuilder:cn,mathmlBuilder:mn}),Kr({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(e){const t=an(e.parser,{arraystretch:.5},"script");return t.colSeparationType="small",t},htmlBuilder:cn,mathmlBuilder:mn}),Kr({type:"array",names:["subarray"],props:{numArgs:1},handler(e,t){const r=(ir(t[0])?[t[0]]:or(t[0],"ordgroup").body).map(function(e){const t=sr(e).text;if("lc".includes(t))return{type:"align",align:t};throw new n("Unknown column alignment: "+t,e)});if(r.length>1)throw new n("{subarray} can contain only one column");const o={cols:r,hskipBeforeAndAfter:!1,arraystretch:.5},s=an(e.parser,o,"script");if(s.body.length>0&&s.body[0].length>1)throw new n("{subarray} can contain only one column");return s},htmlBuilder:cn,mathmlBuilder:mn}),Kr({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(e){const t=an(e.parser,{arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},ln(e.envName));return{type:"leftright",mode:e.mode,body:[t],left:e.envName.includes("r")?".":"\\{",right:e.envName.includes("r")?"\\}":".",rightColor:void 0}},htmlBuilder:cn,mathmlBuilder:mn}),Kr({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:un,htmlBuilder:cn,mathmlBuilder:mn}),Kr({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(e){on.has(e.envName)&&nn(e);const t={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:sn(e.envName),emptySingleRow:!0,leqno:e.parser.settings.leqno};return an(e.parser,t,"display")},htmlBuilder:cn,mathmlBuilder:mn}),Kr({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:un,htmlBuilder:cn,mathmlBuilder:mn}),Kr({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(e){nn(e);const t={autoTag:sn(e.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:e.parser.settings.leqno};return an(e.parser,t,"display")},htmlBuilder:cn,mathmlBuilder:mn}),Kr({type:"array",names:["CD"],props:{numArgs:0},handler(e){return nn(e),function(e){const t=[];for(e.gullet.beginGroup(),e.gullet.macros.set("\\cr","\\\\\\relax"),e.gullet.beginGroup();;){t.push(e.parseExpression(!1,"\\\\")),e.gullet.endGroup(),e.gullet.beginGroup();const r=e.fetch().text;if("&"!==r&&"\\\\"!==r){if("\\end"===r){0===t[t.length-1].length&&t.pop();break}throw new n("Expected \\\\ or \\cr or \\end",e.nextToken)}e.consume()}let r=[];const o=[r];for(let s=0;s<t.length;s++){const i=t[s];let a=dr();for(let t=0;t<i.length;t++)if(gr(i[t])){r.push(a),t+=1;const o=sr(i[t]).text,s=new Array(2);if(s[0]={type:"ordgroup",mode:"math",body:[]},s[1]={type:"ordgroup",mode:"math",body:[]},"=|.".includes(o));else{if(!"<>AV".includes(o))throw new n('Expected one of "<>AV=|." after @',i[t]);for(let e=0;e<2;e++){let r=!0;for(let a=t+1;a<i.length;a++){if(fr(i[a],o)){r=!1,t=a;break}if(gr(i[a]))throw new n("Missing a "+o+" character to complete a CD arrow.",i[a]);s[e].body.push(i[a])}if(r)throw new n("Missing a "+o+" character to complete a CD arrow.",i[t])}}const l={type:"styling",body:[br(o,s,e)],mode:"math",style:"display",resetFont:!0};r.push(l),a=dr()}else a.body.push(i[t]);s%2==0?r.push(a):r.shift(),r=[],o.push(r)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:"array",mode:"math",body:o,arraystretch:1,addJot:!0,rowGaps:[null],cols:new Array(o[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25}),colSeparationType:"CD",hLinesBeforeRow:new Array(o.length+1).fill([])}}(e.parser)},htmlBuilder:cn,mathmlBuilder:mn}),Qr("\\nonumber","\\gdef\\@eqnsw{0}"),Qr("\\notag","\\nonumber"),mt({type:"text",names:["\\hline","\\hdashline"],numArgs:0,allowedInText:!0,allowedInMath:!0,handler(e,t){throw new n(e.funcName+" valid only within array environment")}});var pn=Zr;mt({type:"environment",names:["\\begin","\\end"],numArgs:1,argTypes:["text"],handler(e,t){let r=e.parser,o=e.funcName;const s=t[0];if("ordgroup"!==s.type)throw new n("Invalid environment name",s);const i=ar(s,"Environment name should contain only text characters and spaces",!0);if("\\begin"===o){if(!Object.prototype.hasOwnProperty.call(pn,i))throw new n("No such environment: "+i,s);const e=pn[i],t=r.parseArguments("\\begin{"+i+"}",e),o=t.args,a=t.optArgs,l={mode:r.mode,envName:i,parser:r},c=e.handler(l,o,a);r.expect("\\end",!1);const h=r.nextToken,m=or(r.parseFunction(),"environment");if(m.name!==i)throw new n("Mismatch: \\begin{"+i+"} matched by \\end{"+m.name+"}",h);return c}return{type:"environment",mode:r.mode,name:i,nameGroup:s}}});const dn={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak"};mt({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],numArgs:1,allowedInArgument:!0,handler:(e,t)=>{let r=e.parser,n=e.funcName;const o=pt(t[0]),s=n in dn?dn[n]:n;return{type:"font",mode:r.mode,font:s.slice(1),body:o}},htmlBuilder:(e,t)=>{const r=e.font,n=t.withFont(r);return Mt(e.body,n)},mathmlBuilder:(e,t)=>{const r=e.font,n=t.withFont(r);return Vt(e.body,n)}}),mt({type:"mclass",names:["\\boldsymbol","\\bm"],numArgs:1,handler:(e,t)=>{let r=e.parser;const n=t[0];return{type:"mclass",mode:r.mode,mclass:ur(n),body:[{type:"font",mode:r.mode,font:"boldsymbol",body:n}],isCharacterBox:m(n)}}}),mt({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],numArgs:0,allowedInText:!0,handler:(e,t)=>{let r=e.parser,n=e.funcName,o=e.breakOnTokenText;const s=r.mode,i=r.parseExpression(!0,o);return{type:"font",mode:s,font:"math"+n.slice(1),body:{type:"ordgroup",mode:r.mode,body:i}}}});const gn=(e,t)=>{if(!t)return e;return{type:"styling",mode:e.mode,style:t,body:[e]}};mt({type:"genfrac",names:["\\cfrac","\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],numArgs:2,allowedInArgument:!0,handler:(e,t)=>{let r=e.parser,n=e.funcName;const o=t[0],s=t[1];let i,a=null,l=null;switch(n){case"\\cfrac":case"\\dfrac":case"\\frac":case"\\tfrac":i=!0;break;case"\\\\atopfrac":i=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":i=!1,a="(",l=")";break;case"\\\\bracefrac":i=!1,a="\\{",l="\\}";break;case"\\\\brackfrac":i=!1,a="[",l="]";break;default:throw new Error("Unrecognized genfrac command")}const c="\\cfrac"===n;let h=null;return c||n.startsWith("\\d")?h="display":n.startsWith("\\t")&&(h="text"),gn({type:"genfrac",mode:r.mode,numer:o,denom:s,continued:c,hasBarLine:i,leftDelim:a,rightDelim:l,barSize:null},h)},htmlBuilder:(e,t)=>{const r=t.style,n=r.fracNum(),o=r.fracDen();let s;s=t.havingStyle(n);const i=Mt(e.numer,s,t);if(e.continued){const e=8.5/t.fontMetrics().ptPerEm,r=3.5/t.fontMetrics().ptPerEm;i.height=i.height<e?e:i.height,i.depth=i.depth<r?r:i.depth}s=t.havingStyle(o);const a=Mt(e.denom,s,t);let l,c,h,m,u,p,d,g,f,b;if(e.hasBarLine?(e.barSize?(c=H(e.barSize,t),l=_e("frac-line",t,c)):l=_e("frac-line",t),c=l.height,h=l.height):(l=null,c=0,h=t.fontMetrics().defaultRuleThickness),r.size===S.DISPLAY.size?(m=t.fontMetrics().num1,u=c>0?3*h:7*h,p=t.fontMetrics().denom1):(c>0?(m=t.fontMetrics().num2,u=h):(m=t.fontMetrics().num3,u=3*h),p=t.fontMetrics().denom2),l){const e=t.fontMetrics().axisHeight;m-i.depth-(e+.5*c)<u&&(m+=u-(m-i.depth-(e+.5*c))),e-.5*c-(a.height-p)<u&&(p+=u-(e-.5*c-(a.height-p)));d=Ke({positionType:"individualShift",children:[{type:"elem",elem:a,shift:p},{type:"elem",elem:l,shift:-(e-.5*c)},{type:"elem",elem:i,shift:-m}]})}else{const e=m-i.depth-(a.height-p);e<u&&(m+=.5*(u-e),p+=.5*(u-e)),d=Ke({positionType:"individualShift",children:[{type:"elem",elem:a,shift:p},{type:"elem",elem:i,shift:-m}]})}return s=t.havingStyle(r),d.height*=s.sizeMultiplier/t.sizeMultiplier,d.depth*=s.sizeMultiplier/t.sizeMultiplier,g=r.size===S.DISPLAY.size?t.fontMetrics().delim1:r.size===S.SCRIPTSCRIPT.size?t.havingStyle(S.SCRIPT).fontMetrics().delim2:t.fontMetrics().delim2,f=null==e.leftDelim?St(t,["mopen"]):jr(e.leftDelim,g,!0,t.havingStyle(r),e.mode,["mopen"]),b=e.continued?Ye([]):null==e.rightDelim?St(t,["mclose"]):jr(e.rightDelim,g,!0,t.havingStyle(r),e.mode,["mclose"]),Ye(["mord"].concat(s.sizingClasses(t)),[f,Ye(["mfrac"],[d]),b],t)},mathmlBuilder:(e,t)=>{const r=new Bt("mfrac",[Vt(e.numer,t),Vt(e.denom,t)]);if(e.hasBarLine){if(e.barSize){const n=H(e.barSize,t);r.setAttribute("linethickness",N(n))}}else r.setAttribute("linethickness","0px");if(null!=e.leftDelim||null!=e.rightDelim){const t=[];if(null!=e.leftDelim){const r=new Bt("mo",[new qt(e.leftDelim.replace("\\",""))]);r.setAttribute("fence","true"),t.push(r)}if(t.push(r),null!=e.rightDelim){const r=new Bt("mo",[new qt(e.rightDelim.replace("\\",""))]);r.setAttribute("fence","true"),t.push(r)}return Ht(t)}return r}}),mt({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],numArgs:0,infix:!0,handler(e){let t,r=e.parser,n=e.funcName,o=e.token;switch(n){case"\\over":t="\\frac";break;case"\\choose":t="\\binom";break;case"\\atop":t="\\\\atopfrac";break;case"\\brace":t="\\\\bracefrac";break;case"\\brack":t="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:r.mode,replaceWith:t,token:o}}});const fn=["display","text","script","scriptscript"],bn=function(e){let t=null;return e.length>0&&(t=e,t="."===t?null:t),t};mt({type:"genfrac",names:["\\genfrac"],numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"],handler(e,t){let r=e.parser;const n=t[4],o=t[5],s=pt(t[0]),i="atom"===s.type&&"open"===s.family?bn(s.text):null,a=pt(t[1]),l="atom"===a.type&&"close"===a.family?bn(a.text):null,c=or(t[2],"size");let h,m=null;c.isBlank?h=!0:(m=c.value,h=m.number>0);let u=null,p=t[3];if("ordgroup"===p.type){if(p.body.length>0){const e=or(p.body[0],"textord");u=fn[Number(e.text)]}}else p=or(p,"textord"),u=fn[Number(p.text)];return gn({type:"genfrac",mode:r.mode,numer:n,denom:o,continued:!1,hasBarLine:h,barSize:m,leftDelim:i,rightDelim:l},u)}}),mt({type:"infix",names:["\\above"],numArgs:1,argTypes:["size"],infix:!0,handler(e,t){let r=e.parser,n=(e.funcName,e.token);return{type:"infix",mode:r.mode,replaceWith:"\\\\abovefrac",size:or(t[0],"size").value,token:n}}}),mt({type:"genfrac",names:["\\\\abovefrac"],numArgs:3,argTypes:["math","size","math"],handler:(e,t)=>{let r=e.parser;e.funcName;const n=t[0],o=or(t[1],"infix").size;if(!o)throw new Error("\\\\abovefrac expected size, but got "+String(o));const s=t[2],i=o.number>0;return{type:"genfrac",mode:r.mode,numer:n,denom:s,continued:!1,hasBarLine:i,barSize:o,leftDelim:null,rightDelim:null}}});const yn=(e,t)=>{const r=t.style;let n,o;"supsub"===e.type?(n=e.sup?Mt(e.sup,t.havingStyle(r.sup()),t):Mt(e.sub,t.havingStyle(r.sub()),t),o=or(e.base,"horizBrace")):o=or(e,"horizBrace");const s=Mt(o.base,t.havingBaseStyle(S.DISPLAY)),i=tr(o,t);let a;if(a=o.isOver?Ke({positionType:"firstBaseline",children:[{type:"elem",elem:s},{type:"kern",size:.1},{type:"elem",elem:i,wrapperClasses:["svg-align"]}]}):Ke({positionType:"bottom",positionData:s.depth+.1+i.height,children:[{type:"elem",elem:i,wrapperClasses:["svg-align"]},{type:"kern",size:.1},{type:"elem",elem:s}]}),n){const e=Ye(["minner",o.isOver?"mover":"munder"],[a],t);a=o.isOver?Ke({positionType:"firstBaseline",children:[{type:"elem",elem:e},{type:"kern",size:.2},{type:"elem",elem:n}]}):Ke({positionType:"bottom",positionData:e.depth+.2+n.height+n.depth,children:[{type:"elem",elem:n},{type:"kern",size:.2},{type:"elem",elem:e}]})}return Ye(["minner",o.isOver?"mover":"munder"],[a],t)};mt({type:"horizBrace",names:["\\overbrace","\\underbrace","\\overbracket","\\underbracket"],numArgs:1,handler(e,t){let r=e.parser,n=e.funcName;return{type:"horizBrace",mode:r.mode,label:n,isOver:n.includes("\\over"),base:t[0]}},htmlBuilder:yn,mathmlBuilder:(e,t)=>{const r=Jt(e.label);return new Bt(e.isOver?"mover":"munder",[Vt(e.base,t),r])}}),mt({type:"href",names:["\\href"],numArgs:2,argTypes:["url","original"],allowedInText:!0,handler:(e,t)=>{let r=e.parser;const n=t[1],o=or(t[0],"url").url;return r.settings.isTrusted({command:"\\href",url:o})?{type:"href",mode:r.mode,href:o,body:dt(n)}:r.formatUnsupportedCmd("\\href")},htmlBuilder:(e,t)=>{const r=xt(e.body,t,!1);return function(e,t,r,n){const o=new U(e,t,r,n);return Xe(o),o}(e.href,[],r,t)},mathmlBuilder:(e,t)=>{let r=Pt(e.body,t);return r instanceof Bt||(r=new Bt("mrow",[r])),r.setAttribute("href",e.href),r}}),mt({type:"href",names:["\\url"],numArgs:1,argTypes:["url"],allowedInText:!0,handler:(e,t)=>{let r=e.parser;const n=or(t[0],"url").url;if(!r.settings.isTrusted({command:"\\url",url:n}))return r.formatUnsupportedCmd("\\url");const o=[];for(let e=0;e<n.length;e++){let t=n[e];"~"===t&&(t="\\textasciitilde"),o.push({type:"textord",mode:"text",text:t})}const s={type:"text",mode:r.mode,font:"\\texttt",body:o};return{type:"href",mode:r.mode,href:n,body:dt(s)}}}),mt({type:"hbox",names:["\\hbox"],numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0,handler(e,t){return{type:"hbox",mode:e.parser.mode,body:dt(t[0])}},htmlBuilder(e,t){const r=xt(e.body,t.withFont(""),!1);return $e(r)},mathmlBuilder(e,t){return new Bt("mrow",Ft(e.body,t.withFont("")))}}),mt({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],numArgs:2,argTypes:["raw","original"],allowedInText:!0,handler:(e,t)=>{let r=e.parser,o=e.funcName;e.token;const s=or(t[0],"raw").string,i=t[1];let a;r.settings.strict&&r.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");const l={};switch(o){case"\\htmlClass":l.class=s,a={command:"\\htmlClass",class:s};break;case"\\htmlId":l.id=s,a={command:"\\htmlId",id:s};break;case"\\htmlStyle":l.style=s,a={command:"\\htmlStyle",style:s};break;case"\\htmlData":{const e="{,}",t=[];let r="";for(let n=0;n<s.length;n++)s.startsWith(e,n)?(r+=",",n+=e.length-1):","===s[n]?(t.push(r),r=""):r+=s[n];t.push(r);for(let e=0;e<t.length;e++){const r=t[e],o=r.indexOf("=");if(o<0)throw new n("\\htmlData key/value '"+r+"' missing equals sign");const s=r.slice(0,o),i=r.slice(o+1);l["data-"+s.trim()]=i}a={command:"\\htmlData",attributes:l};break}default:throw new Error("Unrecognized html command")}return r.settings.isTrusted(a)?{type:"html",mode:r.mode,attributes:l,body:dt(i)}:r.formatUnsupportedCmd(o)},htmlBuilder:(e,t)=>{const r=xt(e.body,t,!1),n=["enclosing"];e.attributes.class&&n.push(...e.attributes.class.trim().split(/\s+/));const o=Ye(n,r,t);for(const t of Object.entries(e.attributes)){const e=t[0],r=t[1];"class"!==e&&o.setAttribute(e,r)}return o},mathmlBuilder:(e,t)=>Pt(e.body,t)}),mt({type:"htmlmathml",names:["\\html@mathml"],numArgs:2,allowedInArgument:!0,allowedInText:!0,handler:(e,t)=>({type:"htmlmathml",mode:e.parser.mode,html:dt(t[0]),mathml:dt(t[1])}),htmlBuilder:(e,t)=>{const r=xt(e.html,t,!1);return $e(r)},mathmlBuilder:(e,t)=>Pt(e.mathml,t)});const xn=function(e){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))return{number:+e,unit:"bp"};{const t=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);if(!t)throw new n("Invalid size: '"+e+"' in \\includegraphics");const r={number:+(t[1]+t[2]),unit:t[3]};if(!E(r))throw new n("Invalid unit: '"+r.unit+"' in \\includegraphics.");return r}};mt({type:"includegraphics",names:["\\includegraphics"],numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1,handler:(e,t,r)=>{let o=e.parser,s={number:0,unit:"em"},i={number:.9,unit:"em"},a={number:0,unit:"em"},l="";if(r[0]){const e=or(r[0],"raw").string.split(",");for(let t=0;t<e.length;t++){const r=e[t].split("=");if(2===r.length){const e=r[1].trim();switch(r[0].trim()){case"alt":l=e;break;case"width":s=xn(e);break;case"height":i=xn(e);break;case"totalheight":a=xn(e);break;default:throw new n("Invalid key: '"+r[0]+"' in \\includegraphics.")}}}}const c=or(t[0],"url").url;return""===l&&(l=c,l=l.replace(/^.*[\\/]/,""),l=l.substring(0,l.lastIndexOf("."))),o.settings.isTrusted({command:"\\includegraphics",url:c})?{type:"includegraphics",mode:o.mode,alt:l,width:s,height:i,totalheight:a,src:c}:o.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(e,t)=>{const r=H(e.height,t);let n=0;e.totalheight.number>0&&(n=H(e.totalheight,t)-r);let o=0;e.width.number>0&&(o=H(e.width,t));const s={height:N(r+n)};o>0&&(s.width=N(o)),n>0&&(s.verticalAlign=N(-n));const i=new X(e.src,e.alt,s);return i.height=r,i.depth=n,i},mathmlBuilder:(e,t)=>{const r=new Bt("mglyph",[]);r.setAttribute("alt",e.alt);const n=H(e.height,t);let o=0;if(e.totalheight.number>0&&(o=H(e.totalheight,t)-n,r.setAttribute("valign",N(-o))),r.setAttribute("height",N(n+o)),e.width.number>0){const n=H(e.width,t);r.setAttribute("width",N(n))}return r.setAttribute("src",e.src),r}}),mt({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0,handler(e,t){let r=e.parser,n=e.funcName;const o=or(t[0],"size");if(r.settings.strict){const e="m"===n[1],t="mu"===o.value.unit;e?(t||r.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+n+" supports only mu units, not "+o.value.unit+" units"),"math"!==r.mode&&r.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+n+" works only in math mode")):t&&r.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+n+" doesn't support mu units")}return{type:"kern",mode:r.mode,dimension:o.value}},htmlBuilder(e,t){return Je(e.dimension,t)},mathmlBuilder(e,t){const r=H(e.dimension,t);return new It(r)}}),mt({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],numArgs:1,allowedInText:!0,handler:(e,t)=>{let r=e.parser,n=e.funcName;const o=t[0];return{type:"lap",mode:r.mode,alignment:n.slice(5),body:o}},htmlBuilder:(e,t)=>{let r;"clap"===e.alignment?(r=Ye([],[Mt(e.body,t)]),r=Ye(["katex-inner"],[r],t)):r=Ye(["katex-inner"],[Mt(e.body,t)]);const n=Ye(["katex-fix"],[]);let o=Ye([e.alignment],[r,n],t);const s=Ye(["katex-strut"]);return s.style.height=N(o.height+o.depth),o.depth&&(s.style.verticalAlign=N(-o.depth)),o.children.unshift(s),o=Ye(["katex-thinbox"],[o],t),Ye(["mord","katex-vbox"],[o],t)},mathmlBuilder:(e,t)=>{const r=new Bt("mpadded",[Vt(e.body,t)]);if("rlap"!==e.alignment){const t="llap"===e.alignment?"-1":"-0.5";r.setAttribute("lspace",t+"width")}return r.setAttribute("width","0px"),r}}),mt({type:"styling",names:["\\(","$"],numArgs:0,allowedInText:!0,allowedInMath:!1,handler(e,t){let r=e.funcName,n=e.parser;const o=n.mode;n.switchMode("math");const s="\\("===r?"\\)":"$",i=n.parseExpression(!1,s);return n.expect(s),n.switchMode(o),{type:"styling",mode:n.mode,style:"text",resetFont:!0,body:i}}}),mt({type:"text",names:["\\)","\\]"],numArgs:0,allowedInText:!0,allowedInMath:!1,handler(e,t){throw new n("Mismatched "+e.funcName)}});const wn=(e,t)=>{switch(t.style.size){case S.DISPLAY.size:return e.display;case S.TEXT.size:return e.text;case S.SCRIPT.size:return e.script;case S.SCRIPTSCRIPT.size:return e.scriptscript;default:return e.text}};mt({type:"mathchoice",names:["\\mathchoice"],numArgs:4,primitive:!0,handler:(e,t)=>({type:"mathchoice",mode:e.parser.mode,display:dt(t[0]),text:dt(t[1]),script:dt(t[2]),scriptscript:dt(t[3])}),htmlBuilder:(e,t)=>{const r=wn(e,t),n=xt(r,t,!1);return $e(n)},mathmlBuilder:(e,t)=>{const r=wn(e,t);return Pt(r,t)}});const vn=(e,t,r,n,o,s,i)=>{e=Ye([],[e]);const a=r&&m(r);let l,c,h;if(t){const e=Mt(t,n.havingStyle(o.sup()),n);c={elem:e,kern:Math.max(n.fontMetrics().bigOpSpacing1,n.fontMetrics().bigOpSpacing3-e.depth)}}if(r){const e=Mt(r,n.havingStyle(o.sub()),n);l={elem:e,kern:Math.max(n.fontMetrics().bigOpSpacing2,n.fontMetrics().bigOpSpacing4-e.height)}}if(c&&l){const t=n.fontMetrics().bigOpSpacing5+l.elem.height+l.elem.depth+l.kern+e.depth+i;h=Ke({positionType:"bottom",positionData:t,children:[{type:"kern",size:n.fontMetrics().bigOpSpacing5},{type:"elem",elem:l.elem,marginLeft:N(-s)},{type:"kern",size:l.kern},{type:"elem",elem:e},{type:"kern",size:c.kern},{type:"elem",elem:c.elem,marginLeft:N(s)},{type:"kern",size:n.fontMetrics().bigOpSpacing5}]})}else if(l){const t=e.height-i;h=Ke({positionType:"top",positionData:t,children:[{type:"kern",size:n.fontMetrics().bigOpSpacing5},{type:"elem",elem:l.elem,marginLeft:N(-s)},{type:"kern",size:l.kern},{type:"elem",elem:e}]})}else{if(!c)return e;{const t=e.depth+i;h=Ke({positionType:"bottom",positionData:t,children:[{type:"elem",elem:e},{type:"kern",size:c.kern},{type:"elem",elem:c.elem,marginLeft:N(s)},{type:"kern",size:n.fontMetrics().bigOpSpacing5}]})}}const u=[h];if(l&&0!==s&&!a){const e=Ye(["mspace"],[],n);e.style.marginRight=N(s),u.unshift(e)}return Ye(["mop","op-limits"],u,n)},kn=new Set(["\\smallint"]),zn=(e,t)=>{let r,n,o,s=!1;"supsub"===e.type?(r=e.sup,n=e.sub,o=or(e.base,"op"),s=!0):o=or(e,"op");const i=t.style;let a,l,c=!1;if(i.size===S.DISPLAY.size&&o.symbol&&!kn.has(o.name)&&(c=!0),o.symbol){const e=c?"Size2-Regular":"Size1-Regular";let r="";if("\\oiint"!==o.name&&"\\oiiint"!==o.name||(r=o.name.slice(1),o.name="oiint"===r?"\\iint":"\\iiint"),a=Pe(o.name,e,"math",t,["mop","op-symbol",c?"large-op":"small-op"]),l=a.italic,r.length>0){const e=rt(r+"Size"+(c?"2":"1"),t);a=Ke({positionType:"individualShift",children:[{type:"elem",elem:a,shift:0},{type:"elem",elem:e,shift:c?.08:0}]}),o.name="\\"+r,a.classes.unshift("mop"),a.italic=l}}else if(o.body){const e=xt(o.body,t,!0);1===e.length&&e[0]instanceof W?(a=e[0],a.classes[0]="mop"):a=Ye(["mop"],e,t)}else{const e=[];for(let r=1;r<o.name.length;r++)e.push(Ve(o.name[r],o.mode,t));a=Ye(["mop"],e,t)}let h=0,m=0;var u;(a instanceof W||"\\oiint"===o.name||"\\oiiint"===o.name)&&!o.suppressBaseShift&&(h=(a.height-a.depth)/2-t.fontMetrics().axisHeight,m=null!=(u=a.italic)?u:0);return s?vn(a,r,n,t,i,m,h):(h&&(a.style.position="relative",a.style.top=N(h)),a)},Sn={"\u220f":"\\prod","\u2210":"\\coprod","\u2211":"\\sum","\u22c0":"\\bigwedge","\u22c1":"\\bigvee","\u22c2":"\\bigcap","\u22c3":"\\bigcup","\u2a00":"\\bigodot","\u2a01":"\\bigoplus","\u2a02":"\\bigotimes","\u2a04":"\\biguplus","\u2a06":"\\bigsqcup"};mt({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","\u220f","\u2210","\u2211","\u22c0","\u22c1","\u22c2","\u22c3","\u2a00","\u2a01","\u2a02","\u2a04","\u2a06"],numArgs:0,handler:(e,t)=>{let r=e.parser,n=e.funcName;return 1===n.length&&(n=Sn[n]),{type:"op",mode:r.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:n}},htmlBuilder:zn,mathmlBuilder:(e,t)=>{let r;if(e.symbol)r=new Bt("mo",[Et(e.name,e.mode)]),kn.has(e.name)&&r.setAttribute("largeop","false");else if(e.body)r=new Bt("mo",Ft(e.body,t));else{r=new Bt("mi",[new qt(e.name.slice(1))]);const t=new Bt("mo",[Et("\u2061","text")]);r=e.parentIsSupSub?new Bt("mrow",[r,t]):Ct([r,t])}return r}}),mt({type:"op",names:["\\mathop"],numArgs:1,primitive:!0,handler:(e,t)=>{let r=e.parser;const n=t[0];return{type:"op",mode:r.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:dt(n)}}});const Mn={"\u222b":"\\int","\u222c":"\\iint","\u222d":"\\iiint","\u222e":"\\oint","\u222f":"\\oiint","\u2230":"\\oiiint"};mt({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],numArgs:0,handler(e){let t=e.parser,r=e.funcName;return{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:r}}}),mt({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],numArgs:0,handler(e){let t=e.parser,r=e.funcName;return{type:"op",mode:t.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:r}}}),mt({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","\u222b","\u222c","\u222d","\u222e","\u222f","\u2230"],numArgs:0,allowedInArgument:!0,handler(e){let t=e.parser,r=e.funcName;return 1===r.length&&(r=Mn[r]),{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:r}}});const An=(e,t)=>{let r,n,o,s,i=!1;if("supsub"===e.type?(r=e.sup,n=e.sub,o=or(e.base,"operatorname"),i=!0):o=or(e,"operatorname"),o.body.length>0){const e=o.body.map(e=>{const t="text"in e?e.text:void 0;return"string"==typeof t?{type:"textord",mode:e.mode,text:t}:e}),r=xt(e,t.withFont("mathrm"),!0);for(let e=0;e<r.length;e++){const t=r[e];t instanceof W&&(t.text=t.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}s=Ye(["mop"],r,t)}else s=Ye(["mop"],[],t);return i?vn(s,r,n,t,t.style,0,0):s};mt({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],numArgs:1,handler:(e,t)=>{let r=e.parser,n=e.funcName;const o=t[0];return{type:"operatorname",mode:r.mode,body:dt(o),alwaysHandleSupSub:"\\operatornamewithlimits"===n,limits:!1,parentIsSupSub:!1}},htmlBuilder:An,mathmlBuilder:(e,t)=>{let r=Ft(e.body,t.withFont("mathrm")),n=!0;for(let e=0;e<r.length;e++){const t=r[e];if(t instanceof It);else if(t instanceof Bt)switch(t.type){case"mi":case"mn":case"mspace":case"mtext":break;case"mo":{const e=t.children[0];1===t.children.length&&e instanceof qt?e.text=e.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):n=!1;break}default:n=!1}else n=!1}if(n){const e=r.map(e=>e.toText()).join("");r=[new qt(e)]}const o=new Bt("mi",r);o.setAttribute("mathvariant","normal");const s=new Bt("mo",[Et("\u2061","text")]);return e.parentIsSupSub?new Bt("mrow",[o,s]):Ct([o,s])}}),Qr("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@"),ut({type:"ordgroup",htmlBuilder(e,t){return e.semisimple?$e(xt(e.body,t,!1)):Ye(["mord"],xt(e.body,t,!0),t)},mathmlBuilder(e,t){return Pt(e.body,t,!0)}}),mt({type:"overline",names:["\\overline"],numArgs:1,handler(e,t){let r=e.parser;const n=t[0];return{type:"overline",mode:r.mode,body:n}},htmlBuilder(e,t){const r=Mt(e.body,t.havingCrampedStyle()),n=_e("overline-line",t),o=t.fontMetrics().defaultRuleThickness,s=Ke({positionType:"firstBaseline",children:[{type:"elem",elem:r},{type:"kern",size:3*o},{type:"elem",elem:n},{type:"kern",size:o}]});return Ye(["mord","katex-overline"],[s],t)},mathmlBuilder(e,t){const r=new Bt("mo",[new qt("\u203e")]);r.setAttribute("stretchy","true");const n=new Bt("mover",[Vt(e.body,t),r]);return n.setAttribute("accent","true"),n}}),mt({type:"phantom",names:["\\phantom"],numArgs:1,allowedInText:!0,handler:(e,t)=>{let r=e.parser;const n=t[0];return{type:"phantom",mode:r.mode,body:dt(n)}},htmlBuilder:(e,t)=>{const r=xt(e.body,t.withPhantom(),!1);return $e(r)},mathmlBuilder:(e,t)=>{const r=Ft(e.body,t);return new Bt("mphantom",r)}}),Qr("\\hphantom","\\smash{\\phantom{#1}}"),mt({type:"vphantom",names:["\\vphantom"],numArgs:1,allowedInText:!0,handler:(e,t)=>{let r=e.parser;const n=t[0];return{type:"vphantom",mode:r.mode,body:n}},htmlBuilder:(e,t)=>{const r=Ye(["katex-inner"],[Mt(e.body,t.withPhantom())]),n=Ye(["katex-fix"],[]);return Ye(["mord","rlap"],[r,n],t)},mathmlBuilder:(e,t)=>{const r=Ft(dt(e.body),t),n=new Bt("mphantom",r),o=new Bt("mpadded",[n]);return o.setAttribute("width","0px"),o}}),mt({type:"raisebox",names:["\\raisebox"],numArgs:2,argTypes:["size","hbox"],allowedInText:!0,handler(e,t){let r=e.parser;const n=or(t[0],"size").value,o=t[1];return{type:"raisebox",mode:r.mode,dy:n,body:o}},htmlBuilder(e,t){const r=Mt(e.body,t),n=H(e.dy,t);return Ke({positionType:"shift",positionData:-n,children:[{type:"elem",elem:r}]})},mathmlBuilder(e,t){const r=new Bt("mpadded",[Vt(e.body,t)]),n=e.dy.number+e.dy.unit;return r.setAttribute("voffset",n),r}});const Tn=(e,t)=>({type:"reflectbox",mode:e.parser.mode,body:t[0]});function Cn(e,t,r){const n=xt(e,t,!1),o=t.sizeMultiplier/r.sizeMultiplier;for(let e=0;e<n.length;e++){const s=n[e].classes.indexOf("katex-sizing");s<0?Array.prototype.push.apply(n[e].classes,t.sizingClasses(r)):n[e].classes[s+1]==="reset-size"+t.size&&(n[e].classes[s+1]="reset-size"+r.size),n[e].height*=o,n[e].depth*=o}return $e(n)}mt({type:"reflectbox",names:["\\reflectbox"],numArgs:1,argTypes:["hbox"],allowedInText:!0,handler:Tn,htmlBuilder(e,t){return Ye(["mord","reflectbox"],[Mt(e.body,t)],t)},mathmlBuilder(e,t){return Vt(e.body,t)}}),mt({type:"reflectbox",names:["\\mathreflectbox"],numArgs:1,argTypes:["math"],handler:Tn}),mt({type:"internal",names:["\\relax"],numArgs:0,allowedInText:!0,allowedInArgument:!0,handler(e){return{type:"internal",mode:e.parser.mode}}}),mt({type:"rule",names:["\\rule"],numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"],handler(e,t,r){let n=e.parser;const o=r[0],s=or(t[0],"size"),i=or(t[1],"size");return{type:"rule",mode:n.mode,shift:o&&or(o,"size").value,width:s.value,height:i.value}},htmlBuilder(e,t){const r=Ye(["mord","katex-rule"],[],t),n=H(e.width,t),o=H(e.height,t),s=e.shift?H(e.shift,t):0;return r.style.borderRightWidth=N(n),r.style.borderTopWidth=N(o),r.style.bottom=N(s),r.width=n,r.height=o+s,r.depth=-s,r.maxFontSize=1.125*o*t.sizeMultiplier,r},mathmlBuilder(e,t){const r=H(e.width,t),n=H(e.height,t),o=e.shift?H(e.shift,t):0,s=t.color&&t.getColor()||"black",i=new Bt("mspace");i.setAttribute("mathbackground",s),i.setAttribute("width",N(r)),i.setAttribute("height",N(n));const a=new Bt("mpadded",[i]);return o>=0?a.setAttribute("height",N(o)):(a.setAttribute("height",N(o)),a.setAttribute("depth",N(-o))),a.setAttribute("voffset",N(o)),a}});const Bn=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"];mt({type:"sizing",names:Bn,numArgs:0,allowedInText:!0,handler:(e,t)=>{let r=e.breakOnTokenText,n=e.funcName,o=e.parser;const s=o.parseExpression(!1,r);return{type:"sizing",mode:o.mode,size:Bn.indexOf(n)+1,body:s}},htmlBuilder:(e,t)=>{const r=t.havingSize(e.size);return Cn(e.body,r,t)},mathmlBuilder:(e,t)=>{const r=t.havingSize(e.size),n=Ft(e.body,r),o=new Bt("mstyle",n);return o.setAttribute("mathsize",N(r.sizeMultiplier)),o}}),mt({type:"smash",names:["\\smash"],numArgs:1,numOptionalArgs:1,allowedInText:!0,handler:(e,t,r)=>{let n=e.parser,o=!1,s=!1;const i=r[0]&&or(r[0],"ordgroup");if(i){let e;for(let t=0;t<i.body.length;++t){if(e=sr(i.body[t]).text,"t"===e)o=!0;else{if("b"!==e){o=!1,s=!1;break}s=!0}}}else o=!0,s=!0;const a=t[0];return{type:"smash",mode:n.mode,body:a,smashHeight:o,smashDepth:s}},htmlBuilder:(e,t)=>{const r=Ye([],[Mt(e.body,t)]);if(!e.smashHeight&&!e.smashDepth)return r;if(e.smashHeight&&(r.height=0),e.smashDepth&&(r.depth=0),e.smashHeight&&e.smashDepth)return Ye(["mord","katex-smash"],[r],t);if(r.children)for(let t=0;t<r.children.length;t++)e.smashHeight&&(r.children[t].height=0),e.smashDepth&&(r.children[t].depth=0);const n=Ke({positionType:"firstBaseline",children:[{type:"elem",elem:r}]});return Ye(["mord"],[n],t)},mathmlBuilder:(e,t)=>{const r=new Bt("mpadded",[Vt(e.body,t)]);return e.smashHeight&&r.setAttribute("height","0px"),e.smashDepth&&r.setAttribute("depth","0px"),r}}),mt({type:"sqrt",names:["\\sqrt"],numArgs:1,numOptionalArgs:1,handler(e,t,r){let n=e.parser;const o=r[0],s=t[0];return{type:"sqrt",mode:n.mode,body:s,index:o}},htmlBuilder(e,t){let r=Mt(e.body,t.havingCrampedStyle());0===r.height&&(r.height=t.fontMetrics().xHeight),r=Ze(r,t);const n=t.fontMetrics().defaultRuleThickness;let o=n;t.style.id<S.TEXT.id&&(o=t.fontMetrics().xHeight);let s=n+o/4;const i=function(e,t){const r=t.havingBaseSizing(),n=Gr("\\surd",e*r.sizeMultiplier,Pr,r);let o=r.sizeMultiplier;const s=Math.max(0,t.minRuleThickness-t.fontMetrics().sqrtRuleThickness);let i,a,l,c,h;return"small"===n.type?(c=1e3+1e3*s+80,e<1?o=1:e<1.4&&(o=.7),a=(1+s+Ir)/o,l=(1+s)/o,i=Rr("sqrtMain",a,c,s,t),i.style.minWidth="0.853em",h=.833/o):"large"===n.type?(c=1080*Nr[n.size],l=(Nr[n.size]+s)/o,a=(Nr[n.size]+s+Ir)/o,i=Rr("sqrtSize"+n.size,a,c,s,t),i.style.minWidth="1.02em",h=1/o):(a=e+s+Ir,l=e+s,c=Math.floor(1e3*e+s)+80,i=Rr("sqrtTall",a,c,s,t),i.style.minWidth="0.742em",h=1.056),i.height=l,i.style.height=N(a),{span:i,advanceWidth:h,ruleWidth:(t.fontMetrics().sqrtRuleThickness+s)*o}}(r.height+r.depth+s+n,t),a=i.span,l=i.ruleWidth,c=i.advanceWidth,h=a.height-l;h>r.height+r.depth+s&&(s=(s+h-r.height-r.depth)/2);const m=a.height-r.height-s-l;r.style.paddingLeft=N(c);const u=Ke({positionType:"firstBaseline",children:[{type:"elem",elem:r,wrapperClasses:["svg-align"]},{type:"kern",size:-(r.height+m)},{type:"elem",elem:a},{type:"kern",size:l}]});if(e.index){const r=t.havingStyle(S.SCRIPTSCRIPT),n=Mt(e.index,r,t),o=.6*(u.height-u.depth),s=Ke({positionType:"shift",positionData:-o,children:[{type:"elem",elem:n}]}),i=Ye(["katex-root"],[s]);return Ye(["mord","sqrt"],[i,u],t)}return Ye(["mord","sqrt"],[u],t)},mathmlBuilder(e,t){const r=e.body,n=e.index;return n?new Bt("mroot",[Vt(r,t),Vt(n,t)]):new Bt("msqrt",[Vt(r,t)])}});const qn={display:S.DISPLAY,text:S.TEXT,script:S.SCRIPT,scriptscript:S.SCRIPTSCRIPT};mt({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],numArgs:0,allowedInText:!0,primitive:!0,handler(e,t){let r=e.breakOnTokenText,n=e.funcName,o=e.parser;const s=o.parseExpression(!0,r),i=n.slice(1,n.length-5);if(!(i in qn))throw new Error("Unknown style: "+i);return{type:"styling",mode:o.mode,style:i,body:s}},htmlBuilder(e,t){const r=qn[e.style];let n=t.havingStyle(r);return e.resetFont&&(n=n.withFont("")),Cn(e.body,n,t)},mathmlBuilder(e,t){const r=qn[e.style];let n=t.havingStyle(r);e.resetFont&&(n=n.withFont(""));const o=Ft(e.body,n),s=new Bt("mstyle",o),i={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]}[e.style];return s.setAttribute("scriptlevel",i[0]),s.setAttribute("displaystyle",i[1]),s}});ut({type:"supsub",htmlBuilder(e,t){const r=function(e,t){const r=e.base;if(r)return"op"===r.type?r.limits&&(t.style.size===S.DISPLAY.size||r.alwaysHandleSupSub)?zn:null:"operatorname"===r.type?r.alwaysHandleSupSub&&(t.style.size===S.DISPLAY.size||r.limits)?An:null:"accent"===r.type?m(r.base)?cr:null:"horizBrace"===r.type&&!e.sub===r.isOver?yn:null;return null}(e,t);if(r)return r(e,t);const n=e.base,o=e.sup,s=e.sub,i=Mt(n,t);let a,l;const c=t.fontMetrics();let h=0,u=0;const p=n&&m(n);if(o){const e=t.havingStyle(t.style.sup());a=Mt(o,e,t),p||(h=i.height-e.fontMetrics().supDrop*e.sizeMultiplier/t.sizeMultiplier)}if(s){const e=t.havingStyle(t.style.sub());l=Mt(s,e,t),p||(u=i.depth+e.fontMetrics().subDrop*e.sizeMultiplier/t.sizeMultiplier)}let d;d=t.style===S.DISPLAY?c.sup1:t.style.cramped?c.sup3:c.sup2;const g=t.sizeMultiplier,f=N(.5/c.ptPerEm/g);let b,y=null;if(l){const t=e.base&&"op"===e.base.type&&e.base.name&&("\\oiint"===e.base.name||"\\oiiint"===e.base.name);var x;if(i instanceof W||t)y=N(-(null!=(x=i.italic)?x:0))}if(a&&l){h=Math.max(h,d,a.depth+.25*c.xHeight),u=Math.max(u,c.sub2);const e=4*c.defaultRuleThickness;if(h-a.depth-(l.height-u)<e){u=e-(h-a.depth)+l.height;const t=.8*c.xHeight-(h-a.depth);t>0&&(h+=t,u-=t)}b=Ke({positionType:"individualShift",children:[{type:"elem",elem:l,shift:u,marginRight:f,marginLeft:y},{type:"elem",elem:a,shift:-h,marginRight:f}]})}else if(l){u=Math.max(u,c.sub1,l.height-.8*c.xHeight);b=Ke({positionType:"shift",positionData:u,children:[{type:"elem",elem:l,marginLeft:y,marginRight:f}]})}else{if(!a)throw new Error("supsub must have either sup or sub.");h=Math.max(h,d,a.depth+.25*c.xHeight),b=Ke({positionType:"shift",positionData:-h,children:[{type:"elem",elem:a,marginRight:f}]})}const w=zt(i,"right")||"mord";return Ye([w],[i,Ye(["msupsub"],[b])],t)},mathmlBuilder(e,t){let r,n,o=!1;e.base&&"horizBrace"===e.base.type&&(n=!!e.sup,n===e.base.isOver&&(o=!0,r=e.base.isOver)),!e.base||"op"!==e.base.type&&"operatorname"!==e.base.type||(e.base.parentIsSupSub=!0);const s=[Vt(e.base,t)];let i;if(e.sub&&s.push(Vt(e.sub,t)),e.sup&&s.push(Vt(e.sup,t)),o)i=r?"mover":"munder";else if(e.sub)if(e.sup){const r=e.base;i=r&&"op"===r.type&&r.limits&&t.style===S.DISPLAY||r&&"operatorname"===r.type&&r.alwaysHandleSupSub&&(t.style===S.DISPLAY||r.limits)?"munderover":"msubsup"}else{const r=e.base;i=r&&"op"===r.type&&r.limits&&(t.style===S.DISPLAY||r.alwaysHandleSupSub)||r&&"operatorname"===r.type&&r.alwaysHandleSupSub&&(r.limits||t.style===S.DISPLAY)?"munder":"msub"}else{const r=e.base;i=r&&"op"===r.type&&r.limits&&(t.style===S.DISPLAY||r.alwaysHandleSupSub)||r&&"operatorname"===r.type&&r.alwaysHandleSupSub&&(r.limits||t.style===S.DISPLAY)?"mover":"msup"}return new Bt(i,s)}}),ut({type:"atom",htmlBuilder(e,t){return Ve(e.text,e.mode,t,["m"+e.family])},mathmlBuilder(e,t){const r=new Bt("mo",[Et(e.text,e.mode)]);if("bin"===e.family){const n=Dt(e,t);"bold-italic"===n&&r.setAttribute("mathvariant",n)}else"punct"===e.family?r.setAttribute("separator","true"):"open"!==e.family&&"close"!==e.family||r.setAttribute("stretchy","false");return r}});const In={mi:"italic",mn:"normal",mtext:"normal"};ut({type:"mathord",htmlBuilder(e,t){return Ge(e,t)},mathmlBuilder(e,t){const r=new Bt("mi",[Et(e.text,e.mode,t)]),n=Dt(e,t)||"italic";return n!==In[r.type]&&r.setAttribute("mathvariant",n),r}}),ut({type:"textord",htmlBuilder(e,t){return Ge(e,t)},mathmlBuilder(e,t){const r=Et(e.text,e.mode,t),n=Dt(e,t)||"normal";let o;return o="text"===e.mode?new Bt("mtext",[r]):/[0-9]/.test(e.text)?new Bt("mn",[r]):"\\prime"===e.text?new Bt("mo",[r]):new Bt("mi",[r]),n!==In[o.type]&&o.setAttribute("mathvariant",n),o}});const Rn=new Map([["\\nobreak","nobreak"],["\\allowbreak","allowbreak"]]),On=new Map([[" ",{}],["\\ ",{}],["~",{className:"nobreak"}],["\\space",{}],["\\nobreakspace",{className:"nobreak"}]]);ut({type:"spacing",htmlBuilder(e,t){const r=On.get(e.text),o=Rn.get(e.text);if(r){const n=r.className||"";if("text"===e.mode){const r=Ge(e,t);return r.classes.push(n),r}return Ye(["mspace",n],[Ve(e.text,e.mode,t)],t)}if(o)return Ye(["mspace",o],[],t);throw new n('Unknown type of space "'+e.text+'"')},mathmlBuilder(e,t){let r;if(!On.has(e.text)){if(Rn.has(e.text))return new Bt("mspace");throw new n('Unknown type of space "'+e.text+'"')}return r=new Bt("mtext",[new qt("\xa0")]),r}});const En=()=>{const e=new Bt("mtd",[]);return e.setAttribute("width","50%"),e};ut({type:"tag",mathmlBuilder(e,t){const r=new Bt("mtable",[new Bt("mtr",[En(),new Bt("mtd",[Pt(e.body,t)]),En(),new Bt("mtd",[Pt(e.tag,t)])])]);return r.setAttribute("width","100%"),r}});const Hn={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},Nn={"\\textbf":"textbf","\\textmd":"textmd"},Dn={"\\textit":"textit","\\textup":"textup"},Ln=(e,t)=>{const r=e.font;return r?Hn[r]?t.withTextFontFamily(Hn[r]):Nn[r]?t.withTextFontWeight(Nn[r]):"\\emph"===r?"textit"===t.fontShape?t.withTextFontShape("textup"):t.withTextFontShape("textit"):t.withTextFontShape(Dn[r]):t};mt({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0,handler(e,t){let r=e.parser,n=e.funcName;const o=t[0];return{type:"text",mode:r.mode,body:dt(o),font:n}},htmlBuilder(e,t){const r=Ln(e,t),n=xt(e.body,r,!0);return Ye(["mord","text"],n,r)},mathmlBuilder(e,t){const r=Ln(e,t);return Pt(e.body,r)}}),mt({type:"underline",names:["\\underline"],numArgs:1,allowedInText:!0,handler(e,t){return{type:"underline",mode:e.parser.mode,body:t[0]}},htmlBuilder(e,t){const r=Mt(e.body,t),n=_e("underline-line",t),o=t.fontMetrics().defaultRuleThickness,s=Ke({positionType:"top",positionData:r.height,children:[{type:"kern",size:o},{type:"elem",elem:n},{type:"kern",size:3*o},{type:"elem",elem:r}]});return Ye(["mord","katex-underline"],[s],t)},mathmlBuilder(e,t){const r=new Bt("mo",[new qt("\u203e")]);r.setAttribute("stretchy","true");const n=new Bt("munder",[Vt(e.body,t),r]);return n.setAttribute("accentunder","true"),n}}),mt({type:"vcenter",names:["\\vcenter"],numArgs:1,argTypes:["original"],allowedInText:!1,handler(e,t){return{type:"vcenter",mode:e.parser.mode,body:t[0]}},htmlBuilder(e,t){const r=Mt(e.body,t),n=t.fontMetrics().axisHeight,o=.5*(r.height-n-(r.depth+n));return Ke({positionType:"shift",positionData:o,children:[{type:"elem",elem:r}]})},mathmlBuilder(e,t){const r=new Bt("mpadded",[Vt(e.body,t)],["vcenter"]);return new Bt("mrow",[r])}}),mt({type:"verb",names:["\\verb"],numArgs:0,allowedInText:!0,handler(e,t,r){throw new n("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(e,t){const r=Fn(e),n=[],o=t.havingStyle(t.style.text());for(let t=0;t<r.length;t++){let s=r[t];"~"===s&&(s="\\textasciitilde"),n.push(Pe(s,"Typewriter-Regular",e.mode,o,["mord","texttt"]))}return Ye(["mord","text"].concat(o.sizingClasses(t)),Ue(n),o)},mathmlBuilder(e,t){const r=new qt(Fn(e)),n=new Bt("mtext",[r]);return n.setAttribute("mathvariant","monospace"),n}});const Fn=e=>e.body.replace(/ /g,e.star?"\u2423":"\xa0");var Pn=lt;const Vn="[ \r\n\t]",Gn="(\\\\[a-zA-Z@]+)"+Vn+"*",jn="[\u0300-\u036f]",Un=new RegExp(jn+"+$"),Xn="("+Vn+"+)|\\\\(\n|[ \r\t]+\n?)[ \r\t]*|([!-\\[\\]-\u2027\u202a-\ud7ff\uf900-\uffff]"+jn+"*|[\ud800-\udbff][\udc00-\udfff]"+jn+"*|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5|"+Gn+"|\\\\[^\ud800-\udfff])";class Yn{constructor(e,t){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=e,this.settings=t,this.tokenRegex=new RegExp(Xn,"g"),this.catcodes={"%":14,"~":13}}setCatcode(e,t){this.catcodes[e]=t}lex(){const e=this.input,t=this.tokenRegex.lastIndex;if(t===e.length)return new tn("EOF",new en(this,t,t));const r=this.tokenRegex.exec(e);if(null===r||r.index!==t)throw new n("Unexpected character: '"+e[t]+"'",new tn(e[t],new en(this,t,t+1)));const o=r[6]||r[3]||(r[2]?"\\ ":" ");if(14===this.catcodes[o]){const t=e.indexOf("\n",this.tokenRegex.lastIndex);return-1===t?(this.tokenRegex.lastIndex=e.length,this.settings.reportNonstrict("commentAtEnd","% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")):this.tokenRegex.lastIndex=t+1,this.lex()}return new tn(o,new en(this,t,this.tokenRegex.lastIndex))}}class Wn{constructor(e,t){void 0===e&&(e={}),void 0===t&&(t={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=t,this.builtins=e,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(0===this.undefStack.length)throw new n("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");const e=this.undefStack.pop();for(const t of Object.keys(e))void 0===e[t]?delete this.current[t]:this.current[t]=e[t]}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(e){return Object.prototype.hasOwnProperty.call(this.current,e)||Object.prototype.hasOwnProperty.call(this.builtins,e)}get(e){return Object.prototype.hasOwnProperty.call(this.current,e)?this.current[e]:Object.prototype.hasOwnProperty.call(this.builtins,e)?this.builtins[e]:void 0}set(e,t,r){if(void 0===r&&(r=!1),r){for(let t=0;t<this.undefStack.length;t++)delete this.undefStack[t][e];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][e]=t)}else{const t=this.undefStack[this.undefStack.length-1];t&&!Object.prototype.hasOwnProperty.call(t,e)&&(t[e]=Object.prototype.hasOwnProperty.call(this.current,e)?this.current[e]:void 0)}null==t?delete this.current[e]:this.current[e]=t}}var _n=Jr;Qr("\\noexpand",function(e){const t=e.popToken();return e.isExpandable(t.text)&&(t.noexpand=!0,t.treatAsRelax=!0),{tokens:[t],numArgs:0}}),Qr("\\expandafter",function(e){const t=e.popToken();return e.expandOnce(!0),{tokens:[t],numArgs:0}}),Qr("\\@firstoftwo",function(e){return{tokens:e.consumeArgs(2)[0],numArgs:0}}),Qr("\\@secondoftwo",function(e){return{tokens:e.consumeArgs(2)[1],numArgs:0}}),Qr("\\@ifnextchar",function(e){const t=e.consumeArgs(3);e.consumeSpaces();const r=e.future();return 1===t[0].length&&t[0][0].text===r.text?{tokens:t[1],numArgs:0}:{tokens:t[2],numArgs:0}}),Qr("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}"),Qr("\\TextOrMath",function(e){const t=e.consumeArgs(2);return"text"===e.mode?{tokens:t[0],numArgs:0}:{tokens:t[1],numArgs:0}});const $n={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};Qr("\\char",function(e){let t,r=e.popToken(),o=0;if("'"===r.text)t=8,r=e.popToken();else if('"'===r.text)t=16,r=e.popToken();else if("`"===r.text)if(r=e.popToken(),"\\"===r.text[0])o=r.text.charCodeAt(1);else{if("EOF"===r.text)throw new n("\\char` missing argument");o=r.text.charCodeAt(0)}else t=10;if(t){if(o=$n[r.text],null==o||o>=t)throw new n("Invalid base-"+t+" digit "+r.text);let s;for(;null!=(s=$n[e.future().text])&&s<t;)o*=t,o+=s,e.popToken()}return"\\@char{"+o+"}"});const Zn=(e,t,r,o)=>{let s=e.consumeArg().tokens;if(1!==s.length)throw new n("\\newcommand's first argument must be a macro name");const i=s[0].text,a=e.isDefined(i);if(a&&!t)throw new n("\\newcommand{"+i+"} attempting to redefine "+i+"; use \\renewcommand");if(!a&&!r)throw new n("\\renewcommand{"+i+"} when command "+i+" does not yet exist; use \\newcommand");let l=0;if(s=e.consumeArg().tokens,1===s.length&&"["===s[0].text){let t="",r=e.expandNextToken();for(;"]"!==r.text&&"EOF"!==r.text;)t+=r.text,r=e.expandNextToken();if(!t.match(/^\s*[0-9]+\s*$/))throw new n("Invalid number of arguments: "+t);l=parseInt(t),s=e.consumeArg().tokens}return a&&o||e.macros.set(i,{tokens:s,numArgs:l}),""};Qr("\\newcommand",e=>Zn(e,!1,!0,!1)),Qr("\\renewcommand",e=>Zn(e,!0,!1,!1)),Qr("\\providecommand",e=>Zn(e,!0,!0,!0)),Qr("\\message",e=>{const t=e.consumeArgs(1)[0];return console.log(t.reverse().map(e=>e.text).join("")),""}),Qr("\\errmessage",e=>{const t=e.consumeArgs(1)[0];return console.error(t.reverse().map(e=>e.text).join("")),""}),Qr("\\show",e=>{const t=e.popToken(),r=t.text;return console.log(t,e.macros.get(r),Pn[r],ne.math[r],ne.text[r]),""}),Qr("\\bgroup","{"),Qr("\\egroup","}"),Qr("~","\\nobreakspace"),Qr("\\lq","`"),Qr("\\rq","'"),Qr("\\aa","\\r a"),Qr("\\AA","\\r A"),Qr("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`\xa9}"),Qr("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}"),Qr("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xae}"),Qr("\u212c","\\mathscr{B}"),Qr("\u2130","\\mathscr{E}"),Qr("\u2131","\\mathscr{F}"),Qr("\u210b","\\mathscr{H}"),Qr("\u2110","\\mathscr{I}"),Qr("\u2112","\\mathscr{L}"),Qr("\u2133","\\mathscr{M}"),Qr("\u211b","\\mathscr{R}"),Qr("\u212d","\\mathfrak{C}"),Qr("\u210c","\\mathfrak{H}"),Qr("\u2128","\\mathfrak{Z}"),Qr("\\Bbbk","\\Bbb{k}"),Qr("\\llap","\\mathllap{\\textrm{#1}}"),Qr("\\rlap","\\mathrlap{\\textrm{#1}}"),Qr("\\clap","\\mathclap{\\textrm{#1}}"),Qr("\\mathstrut","\\vphantom{(}"),Qr("\\underbar","\\underline{\\text{#1}}"),Qr("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}'),Qr("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}"),Qr("\\ne","\\neq"),Qr("\u2260","\\neq"),Qr("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}"),Qr("\u2209","\\notin"),Qr("\u2258","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}"),Qr("\u2259","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}"),Qr("\u225a","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225a}}"),Qr("\u225b","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225b}}"),Qr("\u225d","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225d}}"),Qr("\u225e","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225e}}"),Qr("\u225f","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225f}}"),Qr("\u27c2","\\perp"),Qr("\u203c","\\mathclose{!\\mkern-0.8mu!}"),Qr("\u220c","\\notni"),Qr("\u231c","\\ulcorner"),Qr("\u231d","\\urcorner"),Qr("\u231e","\\llcorner"),Qr("\u231f","\\lrcorner"),Qr("\xa9","\\copyright"),Qr("\xae","\\textregistered"),Qr("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}'),Qr("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}'),Qr("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}'),Qr("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}'),Qr("\\vdots","{\\varvdots\\rule{0pt}{15pt}}"),Qr("\u22ee","\\vdots"),Qr("\\varGamma","\\mathit{\\Gamma}"),Qr("\\varDelta","\\mathit{\\Delta}"),Qr("\\varTheta","\\mathit{\\Theta}"),Qr("\\varLambda","\\mathit{\\Lambda}"),Qr("\\varXi","\\mathit{\\Xi}"),Qr("\\varPi","\\mathit{\\Pi}"),Qr("\\varSigma","\\mathit{\\Sigma}"),Qr("\\varUpsilon","\\mathit{\\Upsilon}"),Qr("\\varPhi","\\mathit{\\Phi}"),Qr("\\varPsi","\\mathit{\\Psi}"),Qr("\\varOmega","\\mathit{\\Omega}"),Qr("\\substack","\\begin{subarray}{c}#1\\end{subarray}"),Qr("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax"),Qr("\\boxed","\\fbox{$\\displaystyle{#1}$}"),Qr("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;"),Qr("\\implies","\\DOTSB\\;\\Longrightarrow\\;"),Qr("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;"),Qr("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}"),Qr("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");const Kn={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"},Jn=new Set(["bin","rel"]);Qr("\\dots",function(e){let t="\\dotso";const r=e.expandAfterFuture().text;return r in Kn?t=Kn[r]:("\\not"===r.slice(0,4)||r in ne.math&&Jn.has(ne.math[r].group))&&(t="\\dotsb"),t});const Qn={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};Qr("\\dotso",function(e){return e.future().text in Qn?"\\ldots\\,":"\\ldots"}),Qr("\\dotsc",function(e){const t=e.future().text;return t in Qn&&","!==t?"\\ldots\\,":"\\ldots"}),Qr("\\cdots",function(e){return e.future().text in Qn?"\\@cdots\\,":"\\@cdots"}),Qr("\\dotsb","\\cdots"),Qr("\\dotsm","\\cdots"),Qr("\\dotsi","\\!\\cdots"),Qr("\\dotsx","\\ldots\\,"),Qr("\\DOTSI","\\relax"),Qr("\\DOTSB","\\relax"),Qr("\\DOTSX","\\relax"),Qr("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax"),Qr("\\,","\\tmspace+{3mu}{.1667em}"),Qr("\\thinspace","\\,"),Qr("\\>","\\mskip{4mu}"),Qr("\\:","\\tmspace+{4mu}{.2222em}"),Qr("\\medspace","\\:"),Qr("\\;","\\tmspace+{5mu}{.2777em}"),Qr("\\thickspace","\\;"),Qr("\\!","\\tmspace-{3mu}{.1667em}"),Qr("\\negthinspace","\\!"),Qr("\\negmedspace","\\tmspace-{4mu}{.2222em}"),Qr("\\negthickspace","\\tmspace-{5mu}{.277em}"),Qr("\\enspace","\\kern.5em "),Qr("\\enskip","\\hskip.5em\\relax"),Qr("\\quad","\\hskip1em\\relax"),Qr("\\qquad","\\hskip2em\\relax"),Qr("\\tag","\\@ifstar\\tag@literal\\tag@paren"),Qr("\\tag@paren","\\tag@literal{({#1})}"),Qr("\\tag@literal",e=>{if(e.macros.get("\\df@tag"))throw new n("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"}),Qr("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}"),Qr("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)"),Qr("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}"),Qr("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1"),Qr("\\newline","\\\\\\relax"),Qr("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");const eo=N(K["Main-Regular"]["T".charCodeAt(0)][1]-.7*K["Main-Regular"]["A".charCodeAt(0)][1]);Qr("\\LaTeX","\\textrm{\\html@mathml{L\\kern-.36em\\raisebox{"+eo+"}{\\scriptstyle A}\\kern-.15em\\TeX}{LaTeX}}"),Qr("\\KaTeX","\\textrm{\\html@mathml{K\\kern-.17em\\raisebox{"+eo+"}{\\scriptstyle A}\\kern-.15em\\TeX}{KaTeX}}"),Qr("\\hspace","\\@ifstar\\@hspacer\\@hspace"),Qr("\\@hspace","\\hskip #1\\relax"),Qr("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax"),Qr("\\ordinarycolon",":"),Qr("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}"),Qr("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}'),Qr("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}'),Qr("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}'),Qr("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}'),Qr("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}'),Qr("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}'),Qr("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}'),Qr("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}'),Qr("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}'),Qr("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}'),Qr("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}'),Qr("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}'),Qr("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}'),Qr("\u2237","\\dblcolon"),Qr("\u2239","\\eqcolon"),Qr("\u2254","\\coloneqq"),Qr("\u2255","\\eqqcolon"),Qr("\u2a74","\\Coloneqq"),Qr("\\ratio","\\vcentcolon"),Qr("\\coloncolon","\\dblcolon"),Qr("\\colonequals","\\coloneqq"),Qr("\\coloncolonequals","\\Coloneqq"),Qr("\\equalscolon","\\eqqcolon"),Qr("\\equalscoloncolon","\\Eqqcolon"),Qr("\\colonminus","\\coloneq"),Qr("\\coloncolonminus","\\Coloneq"),Qr("\\minuscolon","\\eqcolon"),Qr("\\minuscoloncolon","\\Eqcolon"),Qr("\\coloncolonapprox","\\Colonapprox"),Qr("\\coloncolonsim","\\Colonsim"),Qr("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}"),Qr("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}"),Qr("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}"),Qr("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}"),Qr("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220c}}"),Qr("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}"),Qr("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}"),Qr("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}"),Qr("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}"),Qr("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}"),Qr("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}"),Qr("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}"),Qr("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}"),Qr("\\gvertneqq","\\html@mathml{\\@gvertneqq}{\u2269}"),Qr("\\lvertneqq","\\html@mathml{\\@lvertneqq}{\u2268}"),Qr("\\ngeqq","\\html@mathml{\\@ngeqq}{\u2271}"),Qr("\\ngeqslant","\\html@mathml{\\@ngeqslant}{\u2271}"),Qr("\\nleqq","\\html@mathml{\\@nleqq}{\u2270}"),Qr("\\nleqslant","\\html@mathml{\\@nleqslant}{\u2270}"),Qr("\\nshortmid","\\html@mathml{\\@nshortmid}{\u2224}"),Qr("\\nshortparallel","\\html@mathml{\\@nshortparallel}{\u2226}"),Qr("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{\u2288}"),Qr("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{\u2289}"),Qr("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{\u228a}"),Qr("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{\u2acb}"),Qr("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{\u228b}"),Qr("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{\u2acc}"),Qr("\\imath","\\html@mathml{\\@imath}{\u0131}"),Qr("\\jmath","\\html@mathml{\\@jmath}{\u0237}"),Qr("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27e6}}"),Qr("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27e7}}"),Qr("\u27e6","\\llbracket"),Qr("\u27e7","\\rrbracket"),Qr("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}"),Qr("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}"),Qr("\u21a4","\\mapsfrom"),Qr("\\mapsfrom","\\html@mathml{\\mathrel{\\mathreflectbox{\\mapsto}}}{\\mathrel{\\char`\u21a4}}"),Qr("\u2983","\\lBrace"),Qr("\u2984","\\rBrace"),Qr("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29b5}}"),Qr("\u29b5","\\minuso"),Qr("\\darr","\\downarrow"),Qr("\\dArr","\\Downarrow"),Qr("\\Darr","\\Downarrow"),Qr("\\lang","\\langle"),Qr("\\rang","\\rangle"),Qr("\\uarr","\\uparrow"),Qr("\\uArr","\\Uparrow"),Qr("\\Uarr","\\Uparrow"),Qr("\\N","\\mathbb{N}"),Qr("\\R","\\mathbb{R}"),Qr("\\Z","\\mathbb{Z}"),Qr("\\alef","\\aleph"),Qr("\\alefsym","\\aleph"),Qr("\\Alpha","\\mathrm{A}"),Qr("\\Beta","\\mathrm{B}"),Qr("\\bull","\\bullet"),Qr("\\Chi","\\mathrm{X}"),Qr("\\clubs","\\clubsuit"),Qr("\\cnums","\\mathbb{C}"),Qr("\\Complex","\\mathbb{C}"),Qr("\\Dagger","\\ddagger"),Qr("\\diamonds","\\diamondsuit"),Qr("\\empty","\\emptyset"),Qr("\\Epsilon","\\mathrm{E}"),Qr("\\Eta","\\mathrm{H}"),Qr("\\exist","\\exists"),Qr("\\harr","\\leftrightarrow"),Qr("\\hArr","\\Leftrightarrow"),Qr("\\Harr","\\Leftrightarrow"),Qr("\\hearts","\\heartsuit"),Qr("\\image","\\Im"),Qr("\\infin","\\infty"),Qr("\\Iota","\\mathrm{I}"),Qr("\\isin","\\in"),Qr("\\Kappa","\\mathrm{K}"),Qr("\\larr","\\leftarrow"),Qr("\\lArr","\\Leftarrow"),Qr("\\Larr","\\Leftarrow"),Qr("\\lrarr","\\leftrightarrow"),Qr("\\lrArr","\\Leftrightarrow"),Qr("\\Lrarr","\\Leftrightarrow"),Qr("\\Mu","\\mathrm{M}"),Qr("\\natnums","\\mathbb{N}"),Qr("\\Nu","\\mathrm{N}"),Qr("\\Omicron","\\mathrm{O}"),Qr("\\plusmn","\\pm"),Qr("\\rarr","\\rightarrow"),Qr("\\rArr","\\Rightarrow"),Qr("\\Rarr","\\Rightarrow"),Qr("\\real","\\Re"),Qr("\\reals","\\mathbb{R}"),Qr("\\Reals","\\mathbb{R}"),Qr("\\Rho","\\mathrm{P}"),Qr("\\sdot","\\cdot"),Qr("\\sect","\\S"),Qr("\\spades","\\spadesuit"),Qr("\\sub","\\subset"),Qr("\\sube","\\subseteq"),Qr("\\supe","\\supseteq"),Qr("\\Tau","\\mathrm{T}"),Qr("\\thetasym","\\vartheta"),Qr("\\weierp","\\wp"),Qr("\\Zeta","\\mathrm{Z}"),Qr("\\argmin","\\DOTSB\\operatorname*{arg\\,min}"),Qr("\\argmax","\\DOTSB\\operatorname*{arg\\,max}"),Qr("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits"),Qr("\\bra","\\mathinner{\\langle{#1}|}"),Qr("\\ket","\\mathinner{|{#1}\\rangle}"),Qr("\\braket","\\mathinner{\\langle{#1}\\rangle}"),Qr("\\Bra","\\left\\langle#1\\right|"),Qr("\\Ket","\\left|#1\\right\\rangle");const to=e=>t=>{const r=t.consumeArg().tokens,n=t.consumeArg().tokens,o=t.consumeArg().tokens,s=t.consumeArg().tokens,i=t.macros.get("|"),a=t.macros.get("\\|");t.macros.beginGroup();const l=t=>r=>{e&&(r.macros.set("|",i),o.length&&r.macros.set("\\|",a));let s=t;if(!t&&o.length){"|"===r.future().text&&(r.popToken(),s=!0)}return{tokens:s?o:n,numArgs:0}};t.macros.set("|",l(!1)),o.length&&t.macros.set("\\|",l(!0));const c=t.consumeArg().tokens,h=t.expandTokens([...s,...c,...r]);return t.macros.endGroup(),{tokens:h.reverse(),numArgs:0}};Qr("\\bra@ket",to(!1)),Qr("\\bra@set",to(!0)),Qr("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}"),Qr("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}"),Qr("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}"),Qr("\\angln","{\\angl n}"),Qr("\\blue","\\textcolor{##6495ed}{#1}"),Qr("\\orange","\\textcolor{##ffa500}{#1}"),Qr("\\pink","\\textcolor{##ff00af}{#1}"),Qr("\\red","\\textcolor{##df0030}{#1}"),Qr("\\green","\\textcolor{##28ae7b}{#1}"),Qr("\\gray","\\textcolor{gray}{#1}"),Qr("\\purple","\\textcolor{##9d38bd}{#1}"),Qr("\\blueA","\\textcolor{##ccfaff}{#1}"),Qr("\\blueB","\\textcolor{##80f6ff}{#1}"),Qr("\\blueC","\\textcolor{##63d9ea}{#1}"),Qr("\\blueD","\\textcolor{##11accd}{#1}"),Qr("\\blueE","\\textcolor{##0c7f99}{#1}"),Qr("\\tealA","\\textcolor{##94fff5}{#1}"),Qr("\\tealB","\\textcolor{##26edd5}{#1}"),Qr("\\tealC","\\textcolor{##01d1c1}{#1}"),Qr("\\tealD","\\textcolor{##01a995}{#1}"),Qr("\\tealE","\\textcolor{##208170}{#1}"),Qr("\\greenA","\\textcolor{##b6ffb0}{#1}"),Qr("\\greenB","\\textcolor{##8af281}{#1}"),Qr("\\greenC","\\textcolor{##74cf70}{#1}"),Qr("\\greenD","\\textcolor{##1fab54}{#1}"),Qr("\\greenE","\\textcolor{##0d923f}{#1}"),Qr("\\goldA","\\textcolor{##ffd0a9}{#1}"),Qr("\\goldB","\\textcolor{##ffbb71}{#1}"),Qr("\\goldC","\\textcolor{##ff9c39}{#1}"),Qr("\\goldD","\\textcolor{##e07d10}{#1}"),Qr("\\goldE","\\textcolor{##a75a05}{#1}"),Qr("\\redA","\\textcolor{##fca9a9}{#1}"),Qr("\\redB","\\textcolor{##ff8482}{#1}"),Qr("\\redC","\\textcolor{##f9685d}{#1}"),Qr("\\redD","\\textcolor{##e84d39}{#1}"),Qr("\\redE","\\textcolor{##bc2612}{#1}"),Qr("\\maroonA","\\textcolor{##ffbde0}{#1}"),Qr("\\maroonB","\\textcolor{##ff92c6}{#1}"),Qr("\\maroonC","\\textcolor{##ed5fa6}{#1}"),Qr("\\maroonD","\\textcolor{##ca337c}{#1}"),Qr("\\maroonE","\\textcolor{##9e034e}{#1}"),Qr("\\purpleA","\\textcolor{##ddd7ff}{#1}"),Qr("\\purpleB","\\textcolor{##c6b9fc}{#1}"),Qr("\\purpleC","\\textcolor{##aa87ff}{#1}"),Qr("\\purpleD","\\textcolor{##7854ab}{#1}"),Qr("\\purpleE","\\textcolor{##543b78}{#1}"),Qr("\\mintA","\\textcolor{##f5f9e8}{#1}"),Qr("\\mintB","\\textcolor{##edf2df}{#1}"),Qr("\\mintC","\\textcolor{##e0e5cc}{#1}"),Qr("\\grayA","\\textcolor{##f6f7f7}{#1}"),Qr("\\grayB","\\textcolor{##f0f1f2}{#1}"),Qr("\\grayC","\\textcolor{##e3e5e6}{#1}"),Qr("\\grayD","\\textcolor{##d6d8da}{#1}"),Qr("\\grayE","\\textcolor{##babec2}{#1}"),Qr("\\grayF","\\textcolor{##888d93}{#1}"),Qr("\\grayG","\\textcolor{##626569}{#1}"),Qr("\\grayH","\\textcolor{##3b3e40}{#1}"),Qr("\\grayI","\\textcolor{##21242c}{#1}"),Qr("\\kaBlue","\\textcolor{##314453}{#1}"),Qr("\\kaGreen","\\textcolor{##71B307}{#1}");const ro={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0};class no{constructor(e,t,r){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=t,this.expansionCount=0,this.feed(e),this.macros=new Wn(_n,t.macros),this.mode=r,this.stack=[]}feed(e){this.lexer=new Yn(e,this.settings)}switchMode(e){this.mode=e}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return 0===this.stack.length&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(e){this.stack.push(e)}pushTokens(e){this.stack.push(...e)}scanArgument(e){let t,r,n;if(e){if(this.consumeSpaces(),"["!==this.future().text)return null;t=this.popToken();var o=this.consumeArg(["]"]);n=o.tokens,r=o.end}else{var s=this.consumeArg();n=s.tokens,t=s.start,r=s.end}return this.pushToken(new tn("EOF",r.loc)),this.pushTokens(n),new tn("",en.range(t,r))}consumeSpaces(){for(;;){if(" "!==this.future().text)break;this.stack.pop()}}consumeArg(e){const t=[],r=e&&e.length>0;r||this.consumeSpaces();const o=this.future();let s,i=0,a=0;do{if(s=this.popToken(),t.push(s),"{"===s.text)++i;else if("}"===s.text){if(--i,-1===i)throw new n("Extra }",s)}else if("EOF"===s.text)throw new n("Unexpected end of input in a macro argument, expected '"+(e&&r?e[a]:"}")+"'",s);if(e&&r)if((0===i||1===i&&"{"===e[a])&&s.text===e[a]){if(++a,a===e.length){t.splice(-a,a);break}}else a=0}while(0!==i||r);return"{"===o.text&&"}"===t[t.length-1].text&&(t.pop(),t.shift()),t.reverse(),{tokens:t,start:o,end:s}}consumeArgs(e,t){if(t){if(t.length!==e+1)throw new n("The length of delimiters doesn't match the number of args!");const r=t[0];for(let e=0;e<r.length;e++){const t=this.popToken();if(r[e]!==t.text)throw new n("Use of the macro doesn't match its definition",t)}}const r=[];for(let n=0;n<e;n++)r.push(this.consumeArg(t&&t[n+1]).tokens);return r}countExpansion(e){if(this.expansionCount+=e,this.expansionCount>this.settings.maxExpand)throw new n("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(e){const t=this.popToken(),r=t.text,o=t.noexpand?null:this._getExpansion(r);if(null==o||e&&o.unexpandable){if(e&&null==o&&"\\"===r[0]&&!this.isDefined(r))throw new n("Undefined control sequence: "+r);return this.pushToken(t),!1}this.countExpansion(1);let s=o.tokens;const i=this.consumeArgs(o.numArgs,o.delimiters);if(o.numArgs){s=s.slice();for(let e=s.length-1;e>=0;--e){let t=s[e];if("#"===t.text){if(0===e)throw new n("Incomplete placeholder at end of macro body",t);if(t=s[--e],"#"===t.text)s.splice(e+1,1);else{if(!/^[1-9]$/.test(t.text))throw new n("Not a valid argument number",t);s.splice(e,2,...i[+t.text-1])}}}}return this.pushTokens(s),s.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(!1===this.expandOnce()){const e=this.stack.pop();return e.treatAsRelax&&(e.text="\\relax"),e}}expandMacro(e){return this.macros.has(e)?this.expandTokens([new tn(e)]):void 0}expandTokens(e){const t=[],r=this.stack.length;for(this.pushTokens(e);this.stack.length>r;)if(!1===this.expandOnce(!0)){const e=this.stack.pop();e.treatAsRelax&&(e.noexpand=!1,e.treatAsRelax=!1),t.push(e)}return this.countExpansion(t.length),t}expandMacroAsText(e){const t=this.expandMacro(e);return t?t.map(e=>e.text).join(""):t}_getExpansion(e){const t=this.macros.get(e);if(null==t)return t;if(1===e.length){const t=this.lexer.catcodes[e];if(null!=t&&13!==t)return}const r="function"==typeof t?t(this):t;if("string"==typeof r){let e=0;if(r.includes("#")){const t=r.replace(/##/g,"");for(;t.includes("#"+(e+1));)++e}const t=new Yn(r,this.settings),n=[];let o=t.lex();for(;"EOF"!==o.text;)n.push(o),o=t.lex();n.reverse();return{tokens:n,numArgs:e}}return r}isDefined(e){return this.macros.has(e)||Object.prototype.hasOwnProperty.call(Pn,e)||Object.prototype.hasOwnProperty.call(ne.math,e)||Object.prototype.hasOwnProperty.call(ne.text,e)||Object.prototype.hasOwnProperty.call(ro,e)}isExpandable(e){const t=this.macros.get(e);return null!=t?"string"==typeof t||"function"==typeof t||!t.unexpandable:Object.prototype.hasOwnProperty.call(Pn,e)&&!Pn[e].primitive}}const oo=/^[\u208a\u208b\u208c\u208d\u208e\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089\u2090\u2091\u2095\u1d62\u2c7c\u2096\u2097\u2098\u2099\u2092\u209a\u1d63\u209b\u209c\u1d64\u1d65\u2093\u1d66\u1d67\u1d68\u1d69\u1d6a]/,so=Object.freeze({"\u208a":"+","\u208b":"-","\u208c":"=","\u208d":"(","\u208e":")","\u2080":"0","\u2081":"1","\u2082":"2","\u2083":"3","\u2084":"4","\u2085":"5","\u2086":"6","\u2087":"7","\u2088":"8","\u2089":"9","\u2090":"a","\u2091":"e","\u2095":"h","\u1d62":"i","\u2c7c":"j","\u2096":"k","\u2097":"l","\u2098":"m","\u2099":"n","\u2092":"o","\u209a":"p","\u1d63":"r","\u209b":"s","\u209c":"t","\u1d64":"u","\u1d65":"v","\u2093":"x","\u1d66":"\u03b2","\u1d67":"\u03b3","\u1d68":"\u03c1","\u1d69":"\u03d5","\u1d6a":"\u03c7","\u207a":"+","\u207b":"-","\u207c":"=","\u207d":"(","\u207e":")","\u2070":"0","\xb9":"1","\xb2":"2","\xb3":"3","\u2074":"4","\u2075":"5","\u2076":"6","\u2077":"7","\u2078":"8","\u2079":"9","\u1d2c":"A","\u1d2e":"B","\u1d30":"D","\u1d31":"E","\u1d33":"G","\u1d34":"H","\u1d35":"I","\u1d36":"J","\u1d37":"K","\u1d38":"L","\u1d39":"M","\u1d3a":"N","\u1d3c":"O","\u1d3e":"P","\u1d3f":"R","\u1d40":"T","\u1d41":"U","\u2c7d":"V","\u1d42":"W","\u1d43":"a","\u1d47":"b","\u1d9c":"c","\u1d48":"d","\u1d49":"e","\u1da0":"f","\u1d4d":"g","\u02b0":"h","\u2071":"i","\u02b2":"j","\u1d4f":"k","\u02e1":"l","\u1d50":"m","\u207f":"n","\u1d52":"o","\u1d56":"p","\u02b3":"r","\u02e2":"s","\u1d57":"t","\u1d58":"u","\u1d5b":"v","\u02b7":"w","\u02e3":"x","\u02b8":"y","\u1dbb":"z","\u1d5d":"\u03b2","\u1d5e":"\u03b3","\u1d5f":"\u03b4","\u1d60":"\u03d5","\u1d61":"\u03c7","\u1dbf":"\u03b8"}),io={"\u0301":{text:"\\'",math:"\\acute"},"\u0300":{text:"\\`",math:"\\grave"},"\u0308":{text:'\\"',math:"\\ddot"},"\u0303":{text:"\\~",math:"\\tilde"},"\u0304":{text:"\\=",math:"\\bar"},"\u0306":{text:"\\u",math:"\\breve"},"\u030c":{text:"\\v",math:"\\check"},"\u0302":{text:"\\^",math:"\\hat"},"\u0307":{text:"\\.",math:"\\dot"},"\u030a":{text:"\\r",math:"\\mathring"},"\u030b":{text:"\\H"},"\u0327":{text:"\\c"}},ao={"\xe1":"a\u0301","\xe0":"a\u0300","\xe4":"a\u0308","\u01df":"a\u0308\u0304","\xe3":"a\u0303","\u0101":"a\u0304","\u0103":"a\u0306","\u1eaf":"a\u0306\u0301","\u1eb1":"a\u0306\u0300","\u1eb5":"a\u0306\u0303","\u01ce":"a\u030c","\xe2":"a\u0302","\u1ea5":"a\u0302\u0301","\u1ea7":"a\u0302\u0300","\u1eab":"a\u0302\u0303","\u0227":"a\u0307","\u01e1":"a\u0307\u0304","\xe5":"a\u030a","\u01fb":"a\u030a\u0301","\u1e03":"b\u0307","\u0107":"c\u0301","\u1e09":"c\u0327\u0301","\u010d":"c\u030c","\u0109":"c\u0302","\u010b":"c\u0307","\xe7":"c\u0327","\u010f":"d\u030c","\u1e0b":"d\u0307","\u1e11":"d\u0327","\xe9":"e\u0301","\xe8":"e\u0300","\xeb":"e\u0308","\u1ebd":"e\u0303","\u0113":"e\u0304","\u1e17":"e\u0304\u0301","\u1e15":"e\u0304\u0300","\u0115":"e\u0306","\u1e1d":"e\u0327\u0306","\u011b":"e\u030c","\xea":"e\u0302","\u1ebf":"e\u0302\u0301","\u1ec1":"e\u0302\u0300","\u1ec5":"e\u0302\u0303","\u0117":"e\u0307","\u0229":"e\u0327","\u1e1f":"f\u0307","\u01f5":"g\u0301","\u1e21":"g\u0304","\u011f":"g\u0306","\u01e7":"g\u030c","\u011d":"g\u0302","\u0121":"g\u0307","\u0123":"g\u0327","\u1e27":"h\u0308","\u021f":"h\u030c","\u0125":"h\u0302","\u1e23":"h\u0307","\u1e29":"h\u0327","\xed":"i\u0301","\xec":"i\u0300","\xef":"i\u0308","\u1e2f":"i\u0308\u0301","\u0129":"i\u0303","\u012b":"i\u0304","\u012d":"i\u0306","\u01d0":"i\u030c","\xee":"i\u0302","\u01f0":"j\u030c","\u0135":"j\u0302","\u1e31":"k\u0301","\u01e9":"k\u030c","\u0137":"k\u0327","\u013a":"l\u0301","\u013e":"l\u030c","\u013c":"l\u0327","\u1e3f":"m\u0301","\u1e41":"m\u0307","\u0144":"n\u0301","\u01f9":"n\u0300","\xf1":"n\u0303","\u0148":"n\u030c","\u1e45":"n\u0307","\u0146":"n\u0327","\xf3":"o\u0301","\xf2":"o\u0300","\xf6":"o\u0308","\u022b":"o\u0308\u0304","\xf5":"o\u0303","\u1e4d":"o\u0303\u0301","\u1e4f":"o\u0303\u0308","\u022d":"o\u0303\u0304","\u014d":"o\u0304","\u1e53":"o\u0304\u0301","\u1e51":"o\u0304\u0300","\u014f":"o\u0306","\u01d2":"o\u030c","\xf4":"o\u0302","\u1ed1":"o\u0302\u0301","\u1ed3":"o\u0302\u0300","\u1ed7":"o\u0302\u0303","\u022f":"o\u0307","\u0231":"o\u0307\u0304","\u0151":"o\u030b","\u1e55":"p\u0301","\u1e57":"p\u0307","\u0155":"r\u0301","\u0159":"r\u030c","\u1e59":"r\u0307","\u0157":"r\u0327","\u015b":"s\u0301","\u1e65":"s\u0301\u0307","\u0161":"s\u030c","\u1e67":"s\u030c\u0307","\u015d":"s\u0302","\u1e61":"s\u0307","\u015f":"s\u0327","\u1e97":"t\u0308","\u0165":"t\u030c","\u1e6b":"t\u0307","\u0163":"t\u0327","\xfa":"u\u0301","\xf9":"u\u0300","\xfc":"u\u0308","\u01d8":"u\u0308\u0301","\u01dc":"u\u0308\u0300","\u01d6":"u\u0308\u0304","\u01da":"u\u0308\u030c","\u0169":"u\u0303","\u1e79":"u\u0303\u0301","\u016b":"u\u0304","\u1e7b":"u\u0304\u0308","\u016d":"u\u0306","\u01d4":"u\u030c","\xfb":"u\u0302","\u016f":"u\u030a","\u0171":"u\u030b","\u1e7d":"v\u0303","\u1e83":"w\u0301","\u1e81":"w\u0300","\u1e85":"w\u0308","\u0175":"w\u0302","\u1e87":"w\u0307","\u1e98":"w\u030a","\u1e8d":"x\u0308","\u1e8b":"x\u0307","\xfd":"y\u0301","\u1ef3":"y\u0300","\xff":"y\u0308","\u1ef9":"y\u0303","\u0233":"y\u0304","\u0177":"y\u0302","\u1e8f":"y\u0307","\u1e99":"y\u030a","\u017a":"z\u0301","\u017e":"z\u030c","\u1e91":"z\u0302","\u017c":"z\u0307","\xc1":"A\u0301","\xc0":"A\u0300","\xc4":"A\u0308","\u01de":"A\u0308\u0304","\xc3":"A\u0303","\u0100":"A\u0304","\u0102":"A\u0306","\u1eae":"A\u0306\u0301","\u1eb0":"A\u0306\u0300","\u1eb4":"A\u0306\u0303","\u01cd":"A\u030c","\xc2":"A\u0302","\u1ea4":"A\u0302\u0301","\u1ea6":"A\u0302\u0300","\u1eaa":"A\u0302\u0303","\u0226":"A\u0307","\u01e0":"A\u0307\u0304","\xc5":"A\u030a","\u01fa":"A\u030a\u0301","\u1e02":"B\u0307","\u0106":"C\u0301","\u1e08":"C\u0327\u0301","\u010c":"C\u030c","\u0108":"C\u0302","\u010a":"C\u0307","\xc7":"C\u0327","\u010e":"D\u030c","\u1e0a":"D\u0307","\u1e10":"D\u0327","\xc9":"E\u0301","\xc8":"E\u0300","\xcb":"E\u0308","\u1ebc":"E\u0303","\u0112":"E\u0304","\u1e16":"E\u0304\u0301","\u1e14":"E\u0304\u0300","\u0114":"E\u0306","\u1e1c":"E\u0327\u0306","\u011a":"E\u030c","\xca":"E\u0302","\u1ebe":"E\u0302\u0301","\u1ec0":"E\u0302\u0300","\u1ec4":"E\u0302\u0303","\u0116":"E\u0307","\u0228":"E\u0327","\u1e1e":"F\u0307","\u01f4":"G\u0301","\u1e20":"G\u0304","\u011e":"G\u0306","\u01e6":"G\u030c","\u011c":"G\u0302","\u0120":"G\u0307","\u0122":"G\u0327","\u1e26":"H\u0308","\u021e":"H\u030c","\u0124":"H\u0302","\u1e22":"H\u0307","\u1e28":"H\u0327","\xcd":"I\u0301","\xcc":"I\u0300","\xcf":"I\u0308","\u1e2e":"I\u0308\u0301","\u0128":"I\u0303","\u012a":"I\u0304","\u012c":"I\u0306","\u01cf":"I\u030c","\xce":"I\u0302","\u0130":"I\u0307","\u0134":"J\u0302","\u1e30":"K\u0301","\u01e8":"K\u030c","\u0136":"K\u0327","\u0139":"L\u0301","\u013d":"L\u030c","\u013b":"L\u0327","\u1e3e":"M\u0301","\u1e40":"M\u0307","\u0143":"N\u0301","\u01f8":"N\u0300","\xd1":"N\u0303","\u0147":"N\u030c","\u1e44":"N\u0307","\u0145":"N\u0327","\xd3":"O\u0301","\xd2":"O\u0300","\xd6":"O\u0308","\u022a":"O\u0308\u0304","\xd5":"O\u0303","\u1e4c":"O\u0303\u0301","\u1e4e":"O\u0303\u0308","\u022c":"O\u0303\u0304","\u014c":"O\u0304","\u1e52":"O\u0304\u0301","\u1e50":"O\u0304\u0300","\u014e":"O\u0306","\u01d1":"O\u030c","\xd4":"O\u0302","\u1ed0":"O\u0302\u0301","\u1ed2":"O\u0302\u0300","\u1ed6":"O\u0302\u0303","\u022e":"O\u0307","\u0230":"O\u0307\u0304","\u0150":"O\u030b","\u1e54":"P\u0301","\u1e56":"P\u0307","\u0154":"R\u0301","\u0158":"R\u030c","\u1e58":"R\u0307","\u0156":"R\u0327","\u015a":"S\u0301","\u1e64":"S\u0301\u0307","\u0160":"S\u030c","\u1e66":"S\u030c\u0307","\u015c":"S\u0302","\u1e60":"S\u0307","\u015e":"S\u0327","\u0164":"T\u030c","\u1e6a":"T\u0307","\u0162":"T\u0327","\xda":"U\u0301","\xd9":"U\u0300","\xdc":"U\u0308","\u01d7":"U\u0308\u0301","\u01db":"U\u0308\u0300","\u01d5":"U\u0308\u0304","\u01d9":"U\u0308\u030c","\u0168":"U\u0303","\u1e78":"U\u0303\u0301","\u016a":"U\u0304","\u1e7a":"U\u0304\u0308","\u016c":"U\u0306","\u01d3":"U\u030c","\xdb":"U\u0302","\u016e":"U\u030a","\u0170":"U\u030b","\u1e7c":"V\u0303","\u1e82":"W\u0301","\u1e80":"W\u0300","\u1e84":"W\u0308","\u0174":"W\u0302","\u1e86":"W\u0307","\u1e8c":"X\u0308","\u1e8a":"X\u0307","\xdd":"Y\u0301","\u1ef2":"Y\u0300","\u0178":"Y\u0308","\u1ef8":"Y\u0303","\u0232":"Y\u0304","\u0176":"Y\u0302","\u1e8e":"Y\u0307","\u0179":"Z\u0301","\u017d":"Z\u030c","\u1e90":"Z\u0302","\u017b":"Z\u0307","\u03ac":"\u03b1\u0301","\u1f70":"\u03b1\u0300","\u1fb1":"\u03b1\u0304","\u1fb0":"\u03b1\u0306","\u03ad":"\u03b5\u0301","\u1f72":"\u03b5\u0300","\u03ae":"\u03b7\u0301","\u1f74":"\u03b7\u0300","\u03af":"\u03b9\u0301","\u1f76":"\u03b9\u0300","\u03ca":"\u03b9\u0308","\u0390":"\u03b9\u0308\u0301","\u1fd2":"\u03b9\u0308\u0300","\u1fd1":"\u03b9\u0304","\u1fd0":"\u03b9\u0306","\u03cc":"\u03bf\u0301","\u1f78":"\u03bf\u0300","\u03cd":"\u03c5\u0301","\u1f7a":"\u03c5\u0300","\u03cb":"\u03c5\u0308","\u03b0":"\u03c5\u0308\u0301","\u1fe2":"\u03c5\u0308\u0300","\u1fe1":"\u03c5\u0304","\u1fe0":"\u03c5\u0306","\u03ce":"\u03c9\u0301","\u1f7c":"\u03c9\u0300","\u038e":"\u03a5\u0301","\u1fea":"\u03a5\u0300","\u03ab":"\u03a5\u0308","\u1fe9":"\u03a5\u0304","\u1fe8":"\u03a5\u0306","\u038f":"\u03a9\u0301","\u1ffa":"\u03a9\u0300"};class lo{constructor(e,t){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new no(e,t,this.mode),this.settings=t,this.leftrightDepth=0,this.nextToken=null}expect(e,t){if(void 0===t&&(t=!0),this.fetch().text!==e)throw new n("Expected '"+e+"', got '"+this.fetch().text+"'",this.fetch());t&&this.consume()}consume(){this.nextToken=null}fetch(){return null==this.nextToken&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(e){this.mode=e,this.gullet.switchMode(e)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{const e=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),e}finally{this.gullet.endGroups()}}subparse(e){const t=this.nextToken;this.consume(),this.gullet.pushToken(new tn("}")),this.gullet.pushTokens(e);const r=this.parseExpression(!1);return this.expect("}"),this.nextToken=t,r}parseExpression(e,t){const r=[];for(;;){"math"===this.mode&&this.consumeSpaces();const n=this.fetch();if(lo.endOfExpression.has(n.text))break;if(t&&n.text===t)break;if(e&&Pn[n.text]&&Pn[n.text].infix)break;const o=this.parseAtom(t);if(!o)break;"internal"!==o.type&&r.push(o)}return"text"===this.mode&&this.formLigatures(r),this.handleInfixNodes(r)}handleInfixNodes(e){let t,r=-1;for(let o=0;o<e.length;o++){const s=e[o];if("infix"===s.type){if(-1!==r)throw new n("only one infix operator per group",s.token);r=o,t=s.replaceWith}}if(-1!==r&&t){let n,o;const s=e.slice(0,r),i=e.slice(r+1);let a;return n=1===s.length&&"ordgroup"===s[0].type?s[0]:{type:"ordgroup",mode:this.mode,body:s},o=1===i.length&&"ordgroup"===i[0].type?i[0]:{type:"ordgroup",mode:this.mode,body:i},a="\\\\abovefrac"===t?this.callFunction(t,[n,e[r],o],[]):this.callFunction(t,[n,o],[]),[a]}return e}handleSupSubscript(e){const t=this.fetch(),r=t.text;let o;this.consume(),this.consumeSpaces();do{var s;o=this.parseGroup(e)}while("internal"===(null==(s=o)?void 0:s.type));if(!o)throw new n("Expected group after '"+r+"'",t);return o}formatUnsupportedCmd(e){const t=[];for(let r=0;r<e.length;r++)t.push({type:"textord",mode:"text",text:e[r]});const r={type:"text",mode:this.mode,body:t};return{type:"color",mode:this.mode,color:this.settings.errorColor,body:[r]}}parseAtom(e){const t=this.parseGroup("atom",e);if("internal"===(null==t?void 0:t.type))return t;if("text"===this.mode)return t;let r,o;for(;;){this.consumeSpaces();const e=this.fetch();if("\\limits"===e.text||"\\nolimits"===e.text){if(t&&"op"===t.type)t.limits="\\limits"===e.text,t.alwaysHandleSupSub=!0;else{if(!t||"operatorname"!==t.type)throw new n("Limit controls must follow a math operator",e);t.alwaysHandleSupSub&&(t.limits="\\limits"===e.text)}this.consume()}else if("^"===e.text){if(r)throw new n("Double superscript",e);r=this.handleSupSubscript("superscript")}else if("_"===e.text){if(o)throw new n("Double subscript",e);o=this.handleSupSubscript("subscript")}else if("'"===e.text){if(r)throw new n("Double superscript",e);const t={type:"textord",mode:this.mode,text:"\\prime"},o=[t];for(this.consume();"'"===this.fetch().text;)o.push(t),this.consume();"^"===this.fetch().text&&o.push(this.handleSupSubscript("superscript")),r={type:"ordgroup",mode:this.mode,body:o}}else{if(!so[e.text])break;{const t=oo.test(e.text),n=[];for(n.push(new tn(so[e.text])),this.consume();;){const e=this.fetch().text;if(!so[e])break;if(oo.test(e)!==t)break;n.unshift(new tn(so[e])),this.consume()}const s=this.subparse(n);t?o={type:"ordgroup",mode:"math",body:s}:r={type:"ordgroup",mode:"math",body:s}}}}return r&&o?{type:"supsub",mode:this.mode,base:t,sup:r,sub:o}:r?{type:"supsub",mode:this.mode,base:t,sup:r}:o?{type:"supsub",mode:this.mode,base:t,sub:o}:t}parseFunction(e,t){const r=this.fetch(),o=r.text,s=Pn[o];if(!s)return null;if(this.consume(),t&&"atom"!==t&&!s.allowedInArgument)throw new n("Got function '"+o+"' with no arguments"+(t?" as "+t:""),r);if("text"===this.mode&&!s.allowedInText)throw new n("Can't use function '"+o+"' in text mode",r);if("math"===this.mode&&!1===s.allowedInMath)throw new n("Can't use function '"+o+"' in math mode",r);const i=this.parseArguments(o,s),a=i.args,l=i.optArgs;return this.callFunction(o,a,l,r,e)}callFunction(e,t,r,o,s){const i={funcName:e,parser:this,token:o,breakOnTokenText:s},a=Pn[e];if(a&&a.handler)return a.handler(i,t,r);throw new n("No function handler for "+e)}parseArguments(e,t){var r;const o=null!=(r=t.numOptionalArgs)?r:0,s=t.numArgs+o;if(0===s)return{args:[],optArgs:[]};const i=[],a=[];for(let r=0;r<s;r++){var l;let s=null==(l=t.argTypes)?void 0:l[r];const c=r<o;("primitive"in t&&t.primitive&&null==s||"sqrt"===t.type&&1===r&&null==a[0])&&(s="primitive");const h=this.parseGroupOfType("argument to '"+e+"'",s,c);if(c)a.push(h);else{if(null==h)throw new n("Null argument, please report this as a bug");i.push(h)}}return{args:i,optArgs:a}}parseGroupOfType(e,t,r){switch(t){case"color":return this.parseColorGroup(r);case"size":return this.parseSizeGroup(r);case"url":return this.parseUrlGroup(r);case"math":case"text":return this.parseArgumentGroup(r,t);case"hbox":{const e=this.parseArgumentGroup(r,"text");return null!=e?{type:"styling",mode:e.mode,body:[e],style:"text",resetFont:!0}:null}case"raw":{const e=this.parseStringGroup(r);return null!=e?{type:"raw",mode:"text",string:e.text}:null}case"primitive":{if(r)throw new n("A primitive argument cannot be optional");const t=this.parseGroup(e);if(null==t)throw new n("Expected group as "+e,this.fetch());return t}case"original":case void 0:return this.parseArgumentGroup(r);default:throw new n("Unknown group type as "+e,this.fetch())}}consumeSpaces(){for(;" "===this.fetch().text;)this.consume()}parseStringGroup(e){const t=this.gullet.scanArgument(e);if(null==t)return null;let r,n="";for(;"EOF"!==(r=this.fetch()).text;)n+=r.text,this.consume();return this.consume(),t.text=n,t}parseRegexGroup(e,t){const r=this.fetch();let o,s=r,i="";for(;"EOF"!==(o=this.fetch()).text&&e.test(i+o.text);)s=o,i+=s.text,this.consume();if(""===i)throw new n("Invalid "+t+": '"+r.text+"'",r);return r.range(s,i)}parseColorGroup(e){const t=this.parseStringGroup(e);if(null==t)return null;const r=/^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(t.text);if(!r)throw new n("Invalid color: '"+t.text+"'",t);let o=r[0];return/^[0-9a-f]{6}$/i.test(o)&&(o="#"+o),{type:"color-token",mode:this.mode,color:o}}parseSizeGroup(e){let t,r=!1;if(this.gullet.consumeSpaces(),t=e||"{"===this.gullet.future().text?this.parseStringGroup(e):this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"),!t)return null;e||0!==t.text.length||(t.text="0pt",r=!0);const o=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(t.text);if(!o)throw new n("Invalid size: '"+t.text+"'",t);const s={number:+(o[1]+o[2]),unit:o[3]};if(!E(s))throw new n("Invalid unit: '"+s.unit+"'",t);return{type:"size",mode:this.mode,value:s,isBlank:r}}parseUrlGroup(e){this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);const t=this.parseStringGroup(e);if(this.gullet.lexer.setCatcode("%",14),this.gullet.lexer.setCatcode("~",13),null==t)return null;const r=t.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:r}}parseArgumentGroup(e,t){const r=this.gullet.scanArgument(e);if(null==r)return null;const n=this.mode;t&&this.switchMode(t),this.gullet.beginGroup();const o=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();const s={type:"ordgroup",mode:this.mode,loc:r.loc,body:o};return t&&this.switchMode(n),s}parseGroup(e,t){const r=this.fetch(),o=r.text;let s;if("{"===o||"\\begingroup"===o){this.consume();const e="{"===o?"}":"\\endgroup";this.gullet.beginGroup();const t=this.parseExpression(!1,e),n=this.fetch();this.expect(e),this.gullet.endGroup(),s={type:"ordgroup",mode:this.mode,loc:en.range(r,n),body:t,semisimple:"\\begingroup"===o||void 0}}else if(s=this.parseFunction(t,e)||this.parseSymbol(),null==s&&"\\"===o[0]&&!Object.prototype.hasOwnProperty.call(ro,o)){if(this.settings.throwOnError)throw new n("Undefined control sequence: "+o,r);s=this.formatUnsupportedCmd(o),this.consume()}return s}formLigatures(e){let t=e.length-1;for(let r=0;r<t;++r){const n=e[r];if("textord"!==n.type)continue;const o=n.text,s=e[r+1];if(s&&"textord"===s.type){if("-"===o&&"-"===s.text){const o=e[r+2];r+1<t&&o&&"textord"===o.type&&"-"===o.text?(e.splice(r,3,{type:"textord",mode:"text",loc:en.range(n,o),text:"---"}),t-=2):(e.splice(r,2,{type:"textord",mode:"text",loc:en.range(n,s),text:"--"}),t-=1)}"'"!==o&&"`"!==o||s.text!==o||(e.splice(r,2,{type:"textord",mode:"text",loc:en.range(n,s),text:o+o}),t-=1)}}}parseSymbol(){const e=this.fetch();let t=e.text;if(/^\\verb[^a-zA-Z]/.test(t)){this.consume();let e=t.slice(5);const r="*"===e.charAt(0);if(r&&(e=e.slice(1)),e.length<2||e.charAt(0)!==e.slice(-1))throw new n("\\verb assertion failed --\n                    please report what input caused this bug");return e=e.slice(1,-1),{type:"verb",mode:"text",body:e,star:r}}Object.prototype.hasOwnProperty.call(ao,t[0])&&!ne[this.mode][t[0]]&&(this.settings.strict&&"math"===this.mode&&this.settings.reportNonstrict("unicodeTextInMathMode",'Accented Unicode text character "'+t[0]+'" used in math mode',e),t=ao[t[0]]+t.slice(1));const r=Un.exec(t);let o;if(r&&(t=t.substring(0,r.index),"i"===t?t="\u0131":"j"===t&&(t="\u0237")),ne[this.mode][t]){this.settings.strict&&"math"===this.mode&&Me.includes(t)&&this.settings.reportNonstrict("unicodeTextInMathMode",'Latin-1/Unicode text character "'+t[0]+'" used in math mode',e);const r=ne[this.mode][t].group,n=en.range(e);let i;s=r,i=rr.has(s)?{type:"atom",mode:this.mode,family:r,loc:n,text:t}:{type:r,mode:this.mode,loc:n,text:t},o=i}else{if(!(t.charCodeAt(0)>=128))return null;this.settings.strict&&(T(t.charCodeAt(0))?"math"===this.mode&&this.settings.reportNonstrict("unicodeTextInMathMode",'Unicode text character "'+t[0]+'" used in math mode',e):this.settings.reportNonstrict("unknownSymbol",'Unrecognized Unicode character "'+t[0]+'" ('+t.charCodeAt(0)+")",e)),o={type:"textord",mode:"text",loc:en.range(e),text:t}}var s;if(this.consume(),r)for(let t=0;t<r[0].length;t++){const s=r[0][t];if(!io[s])throw new n("Unknown accent ' "+s+"'",e);const i=io[s][this.mode]||io[s].text;if(!i)throw new n("Accent "+s+" unsupported in "+this.mode+" mode",e);o={type:"accent",mode:this.mode,loc:en.range(e),label:i,isStretchy:!1,isShifty:!0,base:o}}return o}}lo.endOfExpression=new Set(["}","\\endgroup","\\end","\\right","&"]);var co=function(e,t){if(!("string"==typeof e||e instanceof String))throw new TypeError("KaTeX can only parse string typed expression");const r=new lo(e,t);delete r.gullet.macros.current["\\df@tag"];let o=r.parse();if(delete r.gullet.macros.current["\\current@color"],delete r.gullet.macros.current["\\color"],r.gullet.macros.get("\\df@tag")){if(!t.displayMode)throw new n("\\tag works only in display equations");o=[{type:"tag",mode:"text",body:o,tag:r.subparse([new tn("\\df@tag")])}]}return o};let ho=function(e,t,r){t.textContent="";const n=uo(e,r).toNode();t.appendChild(n)};"undefined"!=typeof document&&"CSS1Compat"!==document.compatMode&&("undefined"!=typeof console&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),ho=function(){throw new n("KaTeX doesn't work in quirks mode.")});const mo=function(e,t,r){if(r.throwOnError||!(e instanceof n))throw e;const o=Ye(["katex-error"],[new W(t)]);return o.setAttribute("title",e.toString()),o.setAttribute("style","color:"+r.errorColor),o},uo=function(e,t){const r=new g(t);try{const t=co(e,r);return Zt(t,e,r)}catch(t){return mo(t,e,r)}};var po={version:"0.18.7",render:ho,renderToString:function(e,t){return uo(e,t).toMarkup()},ParseError:n,SETTINGS_SCHEMA:u,__parse:function(e,t){const r=new g(t);return co(e,r)},__renderToDomTree:uo,__renderToHTMLTree:function(e,t){const r=new g(t);try{return function(e,t,r){const n=Tt(e,_t(r)),o=Ye(["katex"],[n]);return $t(o,r)}(co(e,r),0,r)}catch(t){return mo(t,e,r)}},__setFontMetrics:function(e,t){K[e]=t},__defineSymbol:oe,__defineFunction:mt,__defineMacro:Qr,__domTree:{Span:j,Anchor:U,SymbolNode:W,SvgNode:_,PathNode:$,LineNode:Z}};return t=t.default}()});
})(void 0, void 0, void 0, void 0);

/* ---- mhchem: регистрирует \ce и \pu в globalThis.katex ---- */
(function (module, exports, define, require) {
!function(t,e){if("object"==typeof exports&&"object"==typeof module)module.exports=e(require("katex"));else if("function"==typeof define&&define.amd)define(["katex"],e);else{var n="object"==typeof exports?e(require("katex")):e(t.katex);for(var o in n)("object"==typeof exports?exports:t)[o]=n[o]}}("undefined"!=typeof self?self:this,function(t){return function(){"use strict";var e={757:function(e){e.exports=t}},n={};function o(t){var a=n[t];if(void 0!==a)return a.exports;var r=n[t]={exports:{}};return e[t](r,r.exports,o),r.exports}o.n=function(t){var e=t&&t.__esModule?function(){return t.default}:function(){return t};return o.d(e,{a:e}),e},o.d=function(t,e){for(var n in e)o.o(e,n)&&!o.o(t,n)&&Object.defineProperty(t,n,{enumerable:!0,get:e[n]})},o.o=function(t,e){return Object.prototype.hasOwnProperty.call(t,e)};var a={},r=o(757),i=o.n(r);i().__defineMacro("\\ce",function(t){return c(t.consumeArgs(1)[0],"ce")}),i().__defineMacro("\\pu",function(t){return c(t.consumeArgs(1)[0],"pu")}),i().__defineMacro("\\tripledash","{\\vphantom{-}\\raisebox{2.56mu}{$\\mkern2mu\\tiny\\text{-}\\mkern1mu\\text{-}\\mkern1mu\\text{-}\\mkern2mu$}}");var c=function(t,e){for(var n="",o=t.length&&t[t.length-1].loc.start,a=t.length-1;a>=0;a--)t[a].loc.start>o&&(n+=" ",o=t[a].loc.start),n+=t[a].text,o+=t[a].text.length;return p.go(u.go(n,e))},u={go:function(t,e){if(!t)return[];void 0===e&&(e="ce");var n,o="0",a={};a.parenthesisLevel=0,t=(t=(t=t.replace(/\n/g," ")).replace(/[\u2212\u2013\u2014\u2010]/g,"-")).replace(/[\u2026]/g,"...");for(var r=10,i=[];;){n!==t?(r=10,n=t):r--;var c=u.stateMachines[e],p=c.transitions[o]||c.transitions["*"];t:for(var s=0;s<p.length;s++){var _=u.patterns.match_(p[s].pattern,t);if(_){for(var d=p[s].task,m=0;m<d.action_.length;m++){var l;if(c.actions[d.action_[m].type_])l=c.actions[d.action_[m].type_](a,_.match_,d.action_[m].option);else{if(!u.actions[d.action_[m].type_])throw["MhchemBugA","mhchem bug A. Please report. ("+d.action_[m].type_+")"];l=u.actions[d.action_[m].type_](a,_.match_,d.action_[m].option)}u.concatArray(i,l)}if(o=d.nextState||o,!(t.length>0))return i;if(d.revisit||(t=_.remainder),!d.toContinue)break t}}if(r<=0)throw["MhchemBugU","mhchem bug U. Please report."]}},concatArray:function(t,e){if(e)if(Array.isArray(e))for(var n=0;n<e.length;n++)t.push(e[n]);else t.push(e)},patterns:{patterns:{empty:/^$/,else:/^./,else2:/^./,space:/^\s/,"space A":/^\s(?=[A-Z\\$])/,space$:/^\s$/,"a-z":/^[a-z]/,x:/^x/,x$:/^x$/,i$:/^i$/,letters:/^(?:[a-zA-Z\u03B1-\u03C9\u0391-\u03A9?@]|(?:\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega)(?:\s+|\{\}|(?![a-zA-Z]))))+/,"\\greek":/^\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega)(?:\s+|\{\}|(?![a-zA-Z]))/,"one lowercase latin letter $":/^(?:([a-z])(?:$|[^a-zA-Z]))$/,"$one lowercase latin letter$ $":/^\$(?:([a-z])(?:$|[^a-zA-Z]))\$$/,"one lowercase greek letter $":/^(?:\$?[\u03B1-\u03C9]\$?|\$?\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega)\s*\$?)(?:\s+|\{\}|(?![a-zA-Z]))$/,digits:/^[0-9]+/,"-9.,9":/^[+\-]?(?:[0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+))/,"-9.,9 no missing 0":/^[+\-]?[0-9]+(?:[.,][0-9]+)?/,"(-)(9.,9)(e)(99)":function(t){var e=t.match(/^(\+\-|\+\/\-|\+|\-|\\pm\s?)?([0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+))?(\((?:[0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+))\))?(?:([eE]|\s*(\*|x|\\times|\u00D7)\s*10\^)([+\-]?[0-9]+|\{[+\-]?[0-9]+\}))?/);return e&&e[0]?{match_:e.splice(1),remainder:t.substr(e[0].length)}:null},"(-)(9)^(-9)":function(t){var e=t.match(/^(\+\-|\+\/\-|\+|\-|\\pm\s?)?([0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+)?)\^([+\-]?[0-9]+|\{[+\-]?[0-9]+\})/);return e&&e[0]?{match_:e.splice(1),remainder:t.substr(e[0].length)}:null},"state of aggregation $":function(t){var e=u.patterns.findObserveGroups(t,"",/^\([a-z]{1,3}(?=[\),])/,")","");if(e&&e.remainder.match(/^($|[\s,;\)\]\}])/))return e;var n=t.match(/^(?:\((?:\\ca\s?)?\$[amothc]\$\))/);return n?{match_:n[0],remainder:t.substr(n[0].length)}:null},"_{(state of aggregation)}$":/^_\{(\([a-z]{1,3}\))\}/,"{[(":/^(?:\\\{|\[|\()/,")]}":/^(?:\)|\]|\\\})/,", ":/^[,;]\s*/,",":/^[,;]/,".":/^[.]/,". ":/^([.\u22C5\u00B7\u2022])\s*/,"...":/^\.\.\.(?=$|[^.])/,"* ":/^([*])\s*/,"^{(...)}":function(t){return u.patterns.findObserveGroups(t,"^{","","","}")},"^($...$)":function(t){return u.patterns.findObserveGroups(t,"^","$","$","")},"^a":/^\^([0-9]+|[^\\_])/,"^\\x{}{}":function(t){return u.patterns.findObserveGroups(t,"^",/^\\[a-zA-Z]+\{/,"}","","","{","}","",!0)},"^\\x{}":function(t){return u.patterns.findObserveGroups(t,"^",/^\\[a-zA-Z]+\{/,"}","")},"^\\x":/^\^(\\[a-zA-Z]+)\s*/,"^(-1)":/^\^(-?\d+)/,"'":/^'/,"_{(...)}":function(t){return u.patterns.findObserveGroups(t,"_{","","","}")},"_($...$)":function(t){return u.patterns.findObserveGroups(t,"_","$","$","")},_9:/^_([+\-]?[0-9]+|[^\\])/,"_\\x{}{}":function(t){return u.patterns.findObserveGroups(t,"_",/^\\[a-zA-Z]+\{/,"}","","","{","}","",!0)},"_\\x{}":function(t){return u.patterns.findObserveGroups(t,"_",/^\\[a-zA-Z]+\{/,"}","")},"_\\x":/^_(\\[a-zA-Z]+)\s*/,"^_":/^(?:\^(?=_)|\_(?=\^)|[\^_]$)/,"{}":/^\{\}/,"{...}":function(t){return u.patterns.findObserveGroups(t,"","{","}","")},"{(...)}":function(t){return u.patterns.findObserveGroups(t,"{","","","}")},"$...$":function(t){return u.patterns.findObserveGroups(t,"","$","$","")},"${(...)}$":function(t){return u.patterns.findObserveGroups(t,"${","","","}$")},"$(...)$":function(t){return u.patterns.findObserveGroups(t,"$","","","$")},"=<>":/^[=<>]/,"#":/^[#\u2261]/,"+":/^\+/,"-$":/^-(?=[\s_},;\]/]|$|\([a-z]+\))/,"-9":/^-(?=[0-9])/,"- orbital overlap":/^-(?=(?:[spd]|sp)(?:$|[\s,;\)\]\}]))/,"-":/^-/,"pm-operator":/^(?:\\pm|\$\\pm\$|\+-|\+\/-)/,operator:/^(?:\+|(?:[\-=<>]|<<|>>|\\approx|\$\\approx\$)(?=\s|$|-?[0-9]))/,arrowUpDown:/^(?:v|\(v\)|\^|\(\^\))(?=$|[\s,;\)\]\}])/,"\\bond{(...)}":function(t){return u.patterns.findObserveGroups(t,"\\bond{","","","}")},"->":/^(?:<->|<-->|->|<-|<=>>|<<=>|<=>|[\u2192\u27F6\u21CC])/,CMT:/^[CMT](?=\[)/,"[(...)]":function(t){return u.patterns.findObserveGroups(t,"[","","","]")},"1st-level escape":/^(&|\\\\|\\hline)\s*/,"\\,":/^(?:\\[,\ ;:])/,"\\x{}{}":function(t){return u.patterns.findObserveGroups(t,"",/^\\[a-zA-Z]+\{/,"}","","","{","}","",!0)},"\\x{}":function(t){return u.patterns.findObserveGroups(t,"",/^\\[a-zA-Z]+\{/,"}","")},"\\ca":/^\\ca(?:\s+|(?![a-zA-Z]))/,"\\x":/^(?:\\[a-zA-Z]+\s*|\\[_&{}%])/,orbital:/^(?:[0-9]{1,2}[spdfgh]|[0-9]{0,2}sp)(?=$|[^a-zA-Z])/,others:/^[\/~|]/,"\\frac{(...)}":function(t){return u.patterns.findObserveGroups(t,"\\frac{","","","}","{","","","}")},"\\overset{(...)}":function(t){return u.patterns.findObserveGroups(t,"\\overset{","","","}","{","","","}")},"\\underset{(...)}":function(t){return u.patterns.findObserveGroups(t,"\\underset{","","","}","{","","","}")},"\\underbrace{(...)}":function(t){return u.patterns.findObserveGroups(t,"\\underbrace{","","","}_","{","","","}")},"\\color{(...)}0":function(t){return u.patterns.findObserveGroups(t,"\\color{","","","}")},"\\color{(...)}{(...)}1":function(t){return u.patterns.findObserveGroups(t,"\\color{","","","}","{","","","}")},"\\color(...){(...)}2":function(t){return u.patterns.findObserveGroups(t,"\\color","\\","",/^(?=\{)/,"{","","","}")},"\\ce{(...)}":function(t){return u.patterns.findObserveGroups(t,"\\ce{","","","}")},oxidation$:/^(?:[+-][IVX]+|\\pm\s*0|\$\\pm\$\s*0)$/,"d-oxidation$":/^(?:[+-]?\s?[IVX]+|\\pm\s*0|\$\\pm\$\s*0)$/,"roman numeral":/^[IVX]+/,"1/2$":/^[+\-]?(?:[0-9]+|\$[a-z]\$|[a-z])\/[0-9]+(?:\$[a-z]\$|[a-z])?$/,amount:function(t){var e;if(e=t.match(/^(?:(?:(?:\([+\-]?[0-9]+\/[0-9]+\)|[+\-]?(?:[0-9]+|\$[a-z]\$|[a-z])\/[0-9]+|[+\-]?[0-9]+[.,][0-9]+|[+\-]?\.[0-9]+|[+\-]?[0-9]+)(?:[a-z](?=\s*[A-Z]))?)|[+\-]?[a-z](?=\s*[A-Z])|\+(?!\s))/))return{match_:e[0],remainder:t.substr(e[0].length)};var n=u.patterns.findObserveGroups(t,"","$","$","");return n&&(e=n.match_.match(/^\$(?:\(?[+\-]?(?:[0-9]*[a-z]?[+\-])?[0-9]*[a-z](?:[+\-][0-9]*[a-z]?)?\)?|\+|-)\$$/))?{match_:e[0],remainder:t.substr(e[0].length)}:null},amount2:function(t){return this.amount(t)},"(KV letters),":/^(?:[A-Z][a-z]{0,2}|i)(?=,)/,formula$:function(t){if(t.match(/^\([a-z]+\)$/))return null;var e=t.match(/^(?:[a-z]|(?:[0-9\ \+\-\,\.\(\)]+[a-z])+[0-9\ \+\-\,\.\(\)]*|(?:[a-z][0-9\ \+\-\,\.\(\)]+)+[a-z]?)$/);return e?{match_:e[0],remainder:t.substr(e[0].length)}:null},uprightEntities:/^(?:pH|pOH|pC|pK|iPr|iBu)(?=$|[^a-zA-Z])/,"/":/^\s*(\/)\s*/,"//":/^\s*(\/\/)\s*/,"*":/^\s*[*.]\s*/},findObserveGroups:function(t,e,n,o,a,r,i,c,u,p){var s=function(t,e){if("string"==typeof e)return 0!==t.indexOf(e)?null:e;var n=t.match(e);return n?n[0]:null},_=s(t,e);if(null===_)return null;if(t=t.substr(_.length),null===(_=s(t,n)))return null;var d=function(t,e,n){for(var o=0;e<t.length;){var a=t.charAt(e),r=s(t.substr(e),n);if(null!==r&&0===o)return{endMatchBegin:e,endMatchEnd:e+r.length};if("{"===a)o++;else if("}"===a){if(0===o)throw["ExtraCloseMissingOpen","Extra close brace or missing open brace"];o--}e++}return null}(t,_.length,o||a);if(null===d)return null;var m=t.substring(0,o?d.endMatchEnd:d.endMatchBegin);if(r||i){var l=this.findObserveGroups(t.substr(d.endMatchEnd),r,i,c,u);if(null===l)return null;var f=[m,l.match_];return{match_:p?f.join(""):f,remainder:l.remainder}}return{match_:m,remainder:t.substr(d.endMatchEnd)}},match_:function(t,e){var n=u.patterns.patterns[t];if(void 0===n)throw["MhchemBugP","mhchem bug P. Please report. ("+t+")"];if("function"==typeof n)return u.patterns.patterns[t](e);var o=e.match(n);return o?{match_:o[2]?[o[1],o[2]]:o[1]?o[1]:o[0],remainder:e.substr(o[0].length)}:null}},actions:{"a=":function(t,e){t.a=(t.a||"")+e},"b=":function(t,e){t.b=(t.b||"")+e},"p=":function(t,e){t.p=(t.p||"")+e},"o=":function(t,e){t.o=(t.o||"")+e},"q=":function(t,e){t.q=(t.q||"")+e},"d=":function(t,e){t.d=(t.d||"")+e},"rm=":function(t,e){t.rm=(t.rm||"")+e},"text=":function(t,e){t.text_=(t.text_||"")+e},insert:function(t,e,n){return{type_:n}},"insert+p1":function(t,e,n){return{type_:n,p1:e}},"insert+p1+p2":function(t,e,n){return{type_:n,p1:e[0],p2:e[1]}},copy:function(t,e){return e},rm:function(t,e){return{type_:"rm",p1:e||""}},text:function(t,e){return u.go(e,"text")},"{text}":function(t,e){var n=["{"];return u.concatArray(n,u.go(e,"text")),n.push("}"),n},"tex-math":function(t,e){return u.go(e,"tex-math")},"tex-math tight":function(t,e){return u.go(e,"tex-math tight")},bond:function(t,e,n){return{type_:"bond",kind_:n||e}},"color0-output":function(t,e){return{type_:"color0",color:e[0]}},ce:function(t,e){return u.go(e)},"1/2":function(t,e){var n=[];e.match(/^[+\-]/)&&(n.push(e.substr(0,1)),e=e.substr(1));var o=e.match(/^([0-9]+|\$[a-z]\$|[a-z])\/([0-9]+)(\$[a-z]\$|[a-z])?$/);return o[1]=o[1].replace(/\$/g,""),n.push({type_:"frac",p1:o[1],p2:o[2]}),o[3]&&(o[3]=o[3].replace(/\$/g,""),n.push({type_:"tex-math",p1:o[3]})),n},"9,9":function(t,e){return u.go(e,"9,9")}},createTransitions:function(t){var e,n,o,a,r={};for(e in t)for(n in t[e])for(o=n.split("|"),t[e][n].stateArray=o,a=0;a<o.length;a++)r[o[a]]=[];for(e in t)for(n in t[e])for(o=t[e][n].stateArray||[],a=0;a<o.length;a++){var i=t[e][n];if(i.action_){i.action_=[].concat(i.action_);for(var c=0;c<i.action_.length;c++)"string"==typeof i.action_[c]&&(i.action_[c]={type_:i.action_[c]})}else i.action_=[];for(var u=e.split("|"),p=0;p<u.length;p++)if("*"===o[a])for(var s in r)r[s].push({pattern:u[p],task:i});else r[o[a]].push({pattern:u[p],task:i})}return r},stateMachines:{}};u.stateMachines={ce:{transitions:u.createTransitions({empty:{"*":{action_:"output"}},else:{"0|1|2":{action_:"beginsWithBond=false",revisit:!0,toContinue:!0}},oxidation$:{0:{action_:"oxidation-output"}},CMT:{r:{action_:"rdt=",nextState:"rt"},rd:{action_:"rqt=",nextState:"rdt"}},arrowUpDown:{"0|1|2|as":{action_:["sb=false","output","operator"],nextState:"1"}},uprightEntities:{"0|1|2":{action_:["o=","output"],nextState:"1"}},orbital:{"0|1|2|3":{action_:"o=",nextState:"o"}},"->":{"0|1|2|3":{action_:"r=",nextState:"r"},"a|as":{action_:["output","r="],nextState:"r"},"*":{action_:["output","r="],nextState:"r"}},"+":{o:{action_:"d= kv",nextState:"d"},"d|D":{action_:"d=",nextState:"d"},q:{action_:"d=",nextState:"qd"},"qd|qD":{action_:"d=",nextState:"qd"},dq:{action_:["output","d="],nextState:"d"},3:{action_:["sb=false","output","operator"],nextState:"0"}},amount:{"0|2":{action_:"a=",nextState:"a"}},"pm-operator":{"0|1|2|a|as":{action_:["sb=false","output",{type_:"operator",option:"\\pm"}],nextState:"0"}},operator:{"0|1|2|a|as":{action_:["sb=false","output","operator"],nextState:"0"}},"-$":{"o|q":{action_:["charge or bond","output"],nextState:"qd"},d:{action_:"d=",nextState:"d"},D:{action_:["output",{type_:"bond",option:"-"}],nextState:"3"},q:{action_:"d=",nextState:"qd"},qd:{action_:"d=",nextState:"qd"},"qD|dq":{action_:["output",{type_:"bond",option:"-"}],nextState:"3"}},"-9":{"3|o":{action_:["output",{type_:"insert",option:"hyphen"}],nextState:"3"}},"- orbital overlap":{o:{action_:["output",{type_:"insert",option:"hyphen"}],nextState:"2"},d:{action_:["output",{type_:"insert",option:"hyphen"}],nextState:"2"}},"-":{"0|1|2":{action_:[{type_:"output",option:1},"beginsWithBond=true",{type_:"bond",option:"-"}],nextState:"3"},3:{action_:{type_:"bond",option:"-"}},a:{action_:["output",{type_:"insert",option:"hyphen"}],nextState:"2"},as:{action_:[{type_:"output",option:2},{type_:"bond",option:"-"}],nextState:"3"},b:{action_:"b="},o:{action_:{type_:"- after o/d",option:!1},nextState:"2"},q:{action_:{type_:"- after o/d",option:!1},nextState:"2"},"d|qd|dq":{action_:{type_:"- after o/d",option:!0},nextState:"2"},"D|qD|p":{action_:["output",{type_:"bond",option:"-"}],nextState:"3"}},amount2:{"1|3":{action_:"a=",nextState:"a"}},letters:{"0|1|2|3|a|as|b|p|bp|o":{action_:"o=",nextState:"o"},"q|dq":{action_:["output","o="],nextState:"o"},"d|D|qd|qD":{action_:"o after d",nextState:"o"}},digits:{o:{action_:"q=",nextState:"q"},"d|D":{action_:"q=",nextState:"dq"},q:{action_:["output","o="],nextState:"o"},a:{action_:"o=",nextState:"o"}},"space A":{"b|p|bp":{}},space:{a:{nextState:"as"},0:{action_:"sb=false"},"1|2":{action_:"sb=true"},"r|rt|rd|rdt|rdq":{action_:"output",nextState:"0"},"*":{action_:["output","sb=true"],nextState:"1"}},"1st-level escape":{"1|2":{action_:["output",{type_:"insert+p1",option:"1st-level escape"}]},"*":{action_:["output",{type_:"insert+p1",option:"1st-level escape"}],nextState:"0"}},"[(...)]":{"r|rt":{action_:"rd=",nextState:"rd"},"rd|rdt":{action_:"rq=",nextState:"rdq"}},"...":{"o|d|D|dq|qd|qD":{action_:["output",{type_:"bond",option:"..."}],nextState:"3"},"*":{action_:[{type_:"output",option:1},{type_:"insert",option:"ellipsis"}],nextState:"1"}},". |* ":{"*":{action_:["output",{type_:"insert",option:"addition compound"}],nextState:"1"}},"state of aggregation $":{"*":{action_:["output","state of aggregation"],nextState:"1"}},"{[(":{"a|as|o":{action_:["o=","output","parenthesisLevel++"],nextState:"2"},"0|1|2|3":{action_:["o=","output","parenthesisLevel++"],nextState:"2"},"*":{action_:["output","o=","output","parenthesisLevel++"],nextState:"2"}},")]}":{"0|1|2|3|b|p|bp|o":{action_:["o=","parenthesisLevel--"],nextState:"o"},"a|as|d|D|q|qd|qD|dq":{action_:["output","o=","parenthesisLevel--"],nextState:"o"}},", ":{"*":{action_:["output","comma"],nextState:"0"}},"^_":{"*":{}},"^{(...)}|^($...$)":{"0|1|2|as":{action_:"b=",nextState:"b"},p:{action_:"b=",nextState:"bp"},"3|o":{action_:"d= kv",nextState:"D"},q:{action_:"d=",nextState:"qD"},"d|D|qd|qD|dq":{action_:["output","d="],nextState:"D"}},"^a|^\\x{}{}|^\\x{}|^\\x|'":{"0|1|2|as":{action_:"b=",nextState:"b"},p:{action_:"b=",nextState:"bp"},"3|o":{action_:"d= kv",nextState:"d"},q:{action_:"d=",nextState:"qd"},"d|qd|D|qD":{action_:"d="},dq:{action_:["output","d="],nextState:"d"}},"_{(state of aggregation)}$":{"d|D|q|qd|qD|dq":{action_:["output","q="],nextState:"q"}},"_{(...)}|_($...$)|_9|_\\x{}{}|_\\x{}|_\\x":{"0|1|2|as":{action_:"p=",nextState:"p"},b:{action_:"p=",nextState:"bp"},"3|o":{action_:"q=",nextState:"q"},"d|D":{action_:"q=",nextState:"dq"},"q|qd|qD|dq":{action_:["output","q="],nextState:"q"}},"=<>":{"0|1|2|3|a|as|o|q|d|D|qd|qD|dq":{action_:[{type_:"output",option:2},"bond"],nextState:"3"}},"#":{"0|1|2|3|a|as|o":{action_:[{type_:"output",option:2},{type_:"bond",option:"#"}],nextState:"3"}},"{}":{"*":{action_:{type_:"output",option:1},nextState:"1"}},"{...}":{"0|1|2|3|a|as|b|p|bp":{action_:"o=",nextState:"o"},"o|d|D|q|qd|qD|dq":{action_:["output","o="],nextState:"o"}},"$...$":{a:{action_:"a="},"0|1|2|3|as|b|p|bp|o":{action_:"o=",nextState:"o"},"as|o":{action_:"o="},"q|d|D|qd|qD|dq":{action_:["output","o="],nextState:"o"}},"\\bond{(...)}":{"*":{action_:[{type_:"output",option:2},"bond"],nextState:"3"}},"\\frac{(...)}":{"*":{action_:[{type_:"output",option:1},"frac-output"],nextState:"3"}},"\\overset{(...)}":{"*":{action_:[{type_:"output",option:2},"overset-output"],nextState:"3"}},"\\underset{(...)}":{"*":{action_:[{type_:"output",option:2},"underset-output"],nextState:"3"}},"\\underbrace{(...)}":{"*":{action_:[{type_:"output",option:2},"underbrace-output"],nextState:"3"}},"\\color{(...)}{(...)}1|\\color(...){(...)}2":{"*":{action_:[{type_:"output",option:2},"color-output"],nextState:"3"}},"\\color{(...)}0":{"*":{action_:[{type_:"output",option:2},"color0-output"]}},"\\ce{(...)}":{"*":{action_:[{type_:"output",option:2},"ce"],nextState:"3"}},"\\,":{"*":{action_:[{type_:"output",option:1},"copy"],nextState:"1"}},"\\x{}{}|\\x{}|\\x":{"0|1|2|3|a|as|b|p|bp|o|c0":{action_:["o=","output"],nextState:"3"},"*":{action_:["output","o=","output"],nextState:"3"}},others:{"*":{action_:[{type_:"output",option:1},"copy"],nextState:"3"}},else2:{a:{action_:"a to o",nextState:"o",revisit:!0},as:{action_:["output","sb=true"],nextState:"1",revisit:!0},"r|rt|rd|rdt|rdq":{action_:["output"],nextState:"0",revisit:!0},"*":{action_:["output","copy"],nextState:"3"}}}),actions:{"o after d":function(t,e){var n;if((t.d||"").match(/^[0-9]+$/)){var o=t.d;t.d=void 0,n=this.output(t),t.b=o}else n=this.output(t);return u.actions["o="](t,e),n},"d= kv":function(t,e){t.d=e,t.dType="kv"},"charge or bond":function(t,e){if(t.beginsWithBond){var n=[];return u.concatArray(n,this.output(t)),u.concatArray(n,u.actions.bond(t,e,"-")),n}t.d=e},"- after o/d":function(t,e,n){var o=u.patterns.match_("orbital",t.o||""),a=u.patterns.match_("one lowercase greek letter $",t.o||""),r=u.patterns.match_("one lowercase latin letter $",t.o||""),i=u.patterns.match_("$one lowercase latin letter$ $",t.o||""),c="-"===e&&(o&&""===o.remainder||a||r||i);!c||t.a||t.b||t.p||t.d||t.q||o||!r||(t.o="$"+t.o+"$");var p=[];return c?(u.concatArray(p,this.output(t)),p.push({type_:"hyphen"})):(o=u.patterns.match_("digits",t.d||""),n&&o&&""===o.remainder?(u.concatArray(p,u.actions["d="](t,e)),u.concatArray(p,this.output(t))):(u.concatArray(p,this.output(t)),u.concatArray(p,u.actions.bond(t,e,"-")))),p},"a to o":function(t){t.o=t.a,t.a=void 0},"sb=true":function(t){t.sb=!0},"sb=false":function(t){t.sb=!1},"beginsWithBond=true":function(t){t.beginsWithBond=!0},"beginsWithBond=false":function(t){t.beginsWithBond=!1},"parenthesisLevel++":function(t){t.parenthesisLevel++},"parenthesisLevel--":function(t){t.parenthesisLevel--},"state of aggregation":function(t,e){return{type_:"state of aggregation",p1:u.go(e,"o")}},comma:function(t,e){var n=e.replace(/\s*$/,"");return n!==e&&0===t.parenthesisLevel?{type_:"comma enumeration L",p1:n}:{type_:"comma enumeration M",p1:n}},output:function(t,e,n){var o,a,r;t.r?(a="M"===t.rdt?u.go(t.rd,"tex-math"):"T"===t.rdt?[{type_:"text",p1:t.rd||""}]:u.go(t.rd),r="M"===t.rqt?u.go(t.rq,"tex-math"):"T"===t.rqt?[{type_:"text",p1:t.rq||""}]:u.go(t.rq),o={type_:"arrow",r:t.r,rd:a,rq:r}):(o=[],(t.a||t.b||t.p||t.o||t.q||t.d||n)&&(t.sb&&o.push({type_:"entitySkip"}),t.o||t.q||t.d||t.b||t.p||2===n?t.o||t.q||t.d||!t.b&&!t.p?t.o&&"kv"===t.dType&&u.patterns.match_("d-oxidation$",t.d||"")?t.dType="oxidation":t.o&&"kv"===t.dType&&!t.q&&(t.dType=void 0):(t.o=t.a,t.d=t.b,t.q=t.p,t.a=t.b=t.p=void 0):(t.o=t.a,t.a=void 0),o.push({type_:"chemfive",a:u.go(t.a,"a"),b:u.go(t.b,"bd"),p:u.go(t.p,"pq"),o:u.go(t.o,"o"),q:u.go(t.q,"pq"),d:u.go(t.d,"oxidation"===t.dType?"oxidation":"bd"),dType:t.dType})));for(var i in t)"parenthesisLevel"!==i&&"beginsWithBond"!==i&&delete t[i];return o},"oxidation-output":function(t,e){var n=["{"];return u.concatArray(n,u.go(e,"oxidation")),n.push("}"),n},"frac-output":function(t,e){return{type_:"frac-ce",p1:u.go(e[0]),p2:u.go(e[1])}},"overset-output":function(t,e){return{type_:"overset",p1:u.go(e[0]),p2:u.go(e[1])}},"underset-output":function(t,e){return{type_:"underset",p1:u.go(e[0]),p2:u.go(e[1])}},"underbrace-output":function(t,e){return{type_:"underbrace",p1:u.go(e[0]),p2:u.go(e[1])}},"color-output":function(t,e){return{type_:"color",color1:e[0],color2:u.go(e[1])}},"r=":function(t,e){t.r=e},"rdt=":function(t,e){t.rdt=e},"rd=":function(t,e){t.rd=e},"rqt=":function(t,e){t.rqt=e},"rq=":function(t,e){t.rq=e},operator:function(t,e,n){return{type_:"operator",kind_:n||e}}}},a:{transitions:u.createTransitions({empty:{"*":{}},"1/2$":{0:{action_:"1/2"}},else:{0:{nextState:"1",revisit:!0}},"$(...)$":{"*":{action_:"tex-math tight",nextState:"1"}},",":{"*":{action_:{type_:"insert",option:"commaDecimal"}}},else2:{"*":{action_:"copy"}}}),actions:{}},o:{transitions:u.createTransitions({empty:{"*":{}},"1/2$":{0:{action_:"1/2"}},else:{0:{nextState:"1",revisit:!0}},letters:{"*":{action_:"rm"}},"\\ca":{"*":{action_:{type_:"insert",option:"circa"}}},"\\x{}{}|\\x{}|\\x":{"*":{action_:"copy"}},"${(...)}$|$(...)$":{"*":{action_:"tex-math"}},"{(...)}":{"*":{action_:"{text}"}},else2:{"*":{action_:"copy"}}}),actions:{}},text:{transitions:u.createTransitions({empty:{"*":{action_:"output"}},"{...}":{"*":{action_:"text="}},"${(...)}$|$(...)$":{"*":{action_:"tex-math"}},"\\greek":{"*":{action_:["output","rm"]}},"\\,|\\x{}{}|\\x{}|\\x":{"*":{action_:["output","copy"]}},else:{"*":{action_:"text="}}}),actions:{output:function(t){if(t.text_){var e={type_:"text",p1:t.text_};for(var n in t)delete t[n];return e}}}},pq:{transitions:u.createTransitions({empty:{"*":{}},"state of aggregation $":{"*":{action_:"state of aggregation"}},i$:{0:{nextState:"!f",revisit:!0}},"(KV letters),":{0:{action_:"rm",nextState:"0"}},formula$:{0:{nextState:"f",revisit:!0}},"1/2$":{0:{action_:"1/2"}},else:{0:{nextState:"!f",revisit:!0}},"${(...)}$|$(...)$":{"*":{action_:"tex-math"}},"{(...)}":{"*":{action_:"text"}},"a-z":{f:{action_:"tex-math"}},letters:{"*":{action_:"rm"}},"-9.,9":{"*":{action_:"9,9"}},",":{"*":{action_:{type_:"insert+p1",option:"comma enumeration S"}}},"\\color{(...)}{(...)}1|\\color(...){(...)}2":{"*":{action_:"color-output"}},"\\color{(...)}0":{"*":{action_:"color0-output"}},"\\ce{(...)}":{"*":{action_:"ce"}},"\\,|\\x{}{}|\\x{}|\\x":{"*":{action_:"copy"}},else2:{"*":{action_:"copy"}}}),actions:{"state of aggregation":function(t,e){return{type_:"state of aggregation subscript",p1:u.go(e,"o")}},"color-output":function(t,e){return{type_:"color",color1:e[0],color2:u.go(e[1],"pq")}}}},bd:{transitions:u.createTransitions({empty:{"*":{}},x$:{0:{nextState:"!f",revisit:!0}},formula$:{0:{nextState:"f",revisit:!0}},else:{0:{nextState:"!f",revisit:!0}},"-9.,9 no missing 0":{"*":{action_:"9,9"}},".":{"*":{action_:{type_:"insert",option:"electron dot"}}},"a-z":{f:{action_:"tex-math"}},x:{"*":{action_:{type_:"insert",option:"KV x"}}},letters:{"*":{action_:"rm"}},"'":{"*":{action_:{type_:"insert",option:"prime"}}},"${(...)}$|$(...)$":{"*":{action_:"tex-math"}},"{(...)}":{"*":{action_:"text"}},"\\color{(...)}{(...)}1|\\color(...){(...)}2":{"*":{action_:"color-output"}},"\\color{(...)}0":{"*":{action_:"color0-output"}},"\\ce{(...)}":{"*":{action_:"ce"}},"\\,|\\x{}{}|\\x{}|\\x":{"*":{action_:"copy"}},else2:{"*":{action_:"copy"}}}),actions:{"color-output":function(t,e){return{type_:"color",color1:e[0],color2:u.go(e[1],"bd")}}}},oxidation:{transitions:u.createTransitions({empty:{"*":{}},"roman numeral":{"*":{action_:"roman-numeral"}},"${(...)}$|$(...)$":{"*":{action_:"tex-math"}},else:{"*":{action_:"copy"}}}),actions:{"roman-numeral":function(t,e){return{type_:"roman numeral",p1:e||""}}}},"tex-math":{transitions:u.createTransitions({empty:{"*":{action_:"output"}},"\\ce{(...)}":{"*":{action_:["output","ce"]}},"{...}|\\,|\\x{}{}|\\x{}|\\x":{"*":{action_:"o="}},else:{"*":{action_:"o="}}}),actions:{output:function(t){if(t.o){var e={type_:"tex-math",p1:t.o};for(var n in t)delete t[n];return e}}}},"tex-math tight":{transitions:u.createTransitions({empty:{"*":{action_:"output"}},"\\ce{(...)}":{"*":{action_:["output","ce"]}},"{...}|\\,|\\x{}{}|\\x{}|\\x":{"*":{action_:"o="}},"-|+":{"*":{action_:"tight operator"}},else:{"*":{action_:"o="}}}),actions:{"tight operator":function(t,e){t.o=(t.o||"")+"{"+e+"}"},output:function(t){if(t.o){var e={type_:"tex-math",p1:t.o};for(var n in t)delete t[n];return e}}}},"9,9":{transitions:u.createTransitions({empty:{"*":{}},",":{"*":{action_:"comma"}},else:{"*":{action_:"copy"}}}),actions:{comma:function(){return{type_:"commaDecimal"}}}},pu:{transitions:u.createTransitions({empty:{"*":{action_:"output"}},space$:{"*":{action_:["output","space"]}},"{[(|)]}":{"0|a":{action_:"copy"}},"(-)(9)^(-9)":{0:{action_:"number^",nextState:"a"}},"(-)(9.,9)(e)(99)":{0:{action_:"enumber",nextState:"a"}},space:{"0|a":{}},"pm-operator":{"0|a":{action_:{type_:"operator",option:"\\pm"},nextState:"0"}},operator:{"0|a":{action_:"copy",nextState:"0"}},"//":{d:{action_:"o=",nextState:"/"}},"/":{d:{action_:"o=",nextState:"/"}},"{...}|else":{"0|d":{action_:"d=",nextState:"d"},a:{action_:["space","d="],nextState:"d"},"/|q":{action_:"q=",nextState:"q"}}}),actions:{enumber:function(t,e){var n=[];return"+-"===e[0]||"+/-"===e[0]?n.push("\\pm "):e[0]&&n.push(e[0]),e[1]&&(u.concatArray(n,u.go(e[1],"pu-9,9")),e[2]&&(e[2].match(/[,.]/)?u.concatArray(n,u.go(e[2],"pu-9,9")):n.push(e[2])),e[3]=e[4]||e[3],e[3]&&(e[3]=e[3].trim(),"e"===e[3]||"*"===e[3].substr(0,1)?n.push({type_:"cdot"}):n.push({type_:"times"}))),e[3]&&n.push("10^{"+e[5]+"}"),n},"number^":function(t,e){var n=[];return"+-"===e[0]||"+/-"===e[0]?n.push("\\pm "):e[0]&&n.push(e[0]),u.concatArray(n,u.go(e[1],"pu-9,9")),n.push("^{"+e[2]+"}"),n},operator:function(t,e,n){return{type_:"operator",kind_:n||e}},space:function(){return{type_:"pu-space-1"}},output:function(t){var e,n=u.patterns.match_("{(...)}",t.d||"");n&&""===n.remainder&&(t.d=n.match_);var o=u.patterns.match_("{(...)}",t.q||"");if(o&&""===o.remainder&&(t.q=o.match_),t.d&&(t.d=t.d.replace(/\u00B0C|\^oC|\^{o}C/g,"{}^{\\circ}C"),t.d=t.d.replace(/\u00B0F|\^oF|\^{o}F/g,"{}^{\\circ}F")),t.q){t.q=t.q.replace(/\u00B0C|\^oC|\^{o}C/g,"{}^{\\circ}C"),t.q=t.q.replace(/\u00B0F|\^oF|\^{o}F/g,"{}^{\\circ}F");var a={d:u.go(t.d,"pu"),q:u.go(t.q,"pu")};"//"===t.o?e={type_:"pu-frac",p1:a.d,p2:a.q}:(e=a.d,a.d.length>1||a.q.length>1?e.push({type_:" / "}):e.push({type_:"/"}),u.concatArray(e,a.q))}else e=u.go(t.d,"pu-2");for(var r in t)delete t[r];return e}}},"pu-2":{transitions:u.createTransitions({empty:{"*":{action_:"output"}},"*":{"*":{action_:["output","cdot"],nextState:"0"}},"\\x":{"*":{action_:"rm="}},space:{"*":{action_:["output","space"],nextState:"0"}},"^{(...)}|^(-1)":{1:{action_:"^(-1)"}},"-9.,9":{0:{action_:"rm=",nextState:"0"},1:{action_:"^(-1)",nextState:"0"}},"{...}|else":{"*":{action_:"rm=",nextState:"1"}}}),actions:{cdot:function(){return{type_:"tight cdot"}},"^(-1)":function(t,e){t.rm+="^{"+e+"}"},space:function(){return{type_:"pu-space-2"}},output:function(t){var e=[];if(t.rm){var n=u.patterns.match_("{(...)}",t.rm||"");e=n&&""===n.remainder?u.go(n.match_,"pu"):{type_:"rm",p1:t.rm}}for(var o in t)delete t[o];return e}}},"pu-9,9":{transitions:u.createTransitions({empty:{0:{action_:"output-0"},o:{action_:"output-o"}},",":{0:{action_:["output-0","comma"],nextState:"o"}},".":{0:{action_:["output-0","copy"],nextState:"o"}},else:{"*":{action_:"text="}}}),actions:{comma:function(){return{type_:"commaDecimal"}},"output-0":function(t){var e=[];if(t.text_=t.text_||"",t.text_.length>4){var n=t.text_.length%3;0===n&&(n=3);for(var o=t.text_.length-3;o>0;o-=3)e.push(t.text_.substr(o,3)),e.push({type_:"1000 separator"});e.push(t.text_.substr(0,n)),e.reverse()}else e.push(t.text_);for(var a in t)delete t[a];return e},"output-o":function(t){var e=[];if(t.text_=t.text_||"",t.text_.length>4){for(var n=t.text_.length-3,o=0;o<n;o+=3)e.push(t.text_.substr(o,3)),e.push({type_:"1000 separator"});e.push(t.text_.substr(o))}else e.push(t.text_);for(var a in t)delete t[a];return e}}}};var p={go:function(t,e){if(!t)return"";for(var n="",o=!1,a=0;a<t.length;a++){var r=t[a];"string"==typeof r?n+=r:(n+=p._go2(r),"1st-level escape"===r.type_&&(o=!0))}return e||o||!n||(n="{"+n+"}"),n},_goInner:function(t){return t?p.go(t,!0):t},_go2:function(t){var e;switch(t.type_){case"chemfive":e="";var n={a:p._goInner(t.a),b:p._goInner(t.b),p:p._goInner(t.p),o:p._goInner(t.o),q:p._goInner(t.q),d:p._goInner(t.d)};n.a&&(n.a.match(/^[+\-]/)&&(n.a="{"+n.a+"}"),e+=n.a+"\\,"),(n.b||n.p)&&(e+="{\\vphantom{X}}",e+="^{\\hphantom{"+(n.b||"")+"}}_{\\hphantom{"+(n.p||"")+"}}",e+="{\\vphantom{X}}",e+="^{\\smash[t]{\\vphantom{2}}\\mathllap{"+(n.b||"")+"}}",e+="_{\\vphantom{2}\\mathllap{\\smash[t]{"+(n.p||"")+"}}}"),n.o&&(n.o.match(/^[+\-]/)&&(n.o="{"+n.o+"}"),e+=n.o),"kv"===t.dType?((n.d||n.q)&&(e+="{\\vphantom{X}}"),n.d&&(e+="^{"+n.d+"}"),n.q&&(e+="_{\\smash[t]{"+n.q+"}}")):"oxidation"===t.dType?(n.d&&(e+="{\\vphantom{X}}",e+="^{"+n.d+"}"),n.q&&(e+="{\\vphantom{X}}",e+="_{\\smash[t]{"+n.q+"}}")):(n.q&&(e+="{\\vphantom{X}}",e+="_{\\smash[t]{"+n.q+"}}"),n.d&&(e+="{\\vphantom{X}}",e+="^{"+n.d+"}"));break;case"rm":case"roman numeral":e="\\mathrm{"+t.p1+"}";break;case"text":t.p1.match(/[\^_]/)?(t.p1=t.p1.replace(" ","~").replace("-","\\text{-}"),e="\\mathrm{"+t.p1+"}"):e="\\text{"+t.p1+"}";break;case"state of aggregation":e="\\mskip2mu "+p._goInner(t.p1);break;case"state of aggregation subscript":e="\\mskip1mu "+p._goInner(t.p1);break;case"bond":if(!(e=p._getBond(t.kind_)))throw["MhchemErrorBond","mhchem Error. Unknown bond type ("+t.kind_+")"];break;case"frac":var o="\\frac{"+t.p1+"}{"+t.p2+"}";e="\\mathchoice{\\textstyle"+o+"}{"+o+"}{"+o+"}{"+o+"}";break;case"pu-frac":var a="\\frac{"+p._goInner(t.p1)+"}{"+p._goInner(t.p2)+"}";e="\\mathchoice{\\textstyle"+a+"}{"+a+"}{"+a+"}{"+a+"}";break;case"tex-math":case"1st-level escape":e=t.p1+" ";break;case"frac-ce":e="\\frac{"+p._goInner(t.p1)+"}{"+p._goInner(t.p2)+"}";break;case"overset":e="\\overset{"+p._goInner(t.p1)+"}{"+p._goInner(t.p2)+"}";break;case"underset":e="\\underset{"+p._goInner(t.p1)+"}{"+p._goInner(t.p2)+"}";break;case"underbrace":e="\\underbrace{"+p._goInner(t.p1)+"}_{"+p._goInner(t.p2)+"}";break;case"color":e="{\\color{"+t.color1+"}{"+p._goInner(t.color2)+"}}";break;case"color0":e="\\color{"+t.color+"}";break;case"arrow":var r={rd:p._goInner(t.rd),rq:p._goInner(t.rq)},i="\\x"+p._getArrow(t.r);r.rq&&(i+="[{"+r.rq+"}]"),e=i+=r.rd?"{"+r.rd+"}":"{}";break;case"operator":e=p._getOperator(t.kind_);break;case"space":e=" ";break;case"entitySkip":case"pu-space-1":e="~";break;case"pu-space-2":e="\\mkern3mu ";break;case"1000 separator":e="\\mkern2mu ";break;case"commaDecimal":e="{,}";break;case"comma enumeration L":e="{"+t.p1+"}\\mkern6mu ";break;case"comma enumeration M":e="{"+t.p1+"}\\mkern3mu ";break;case"comma enumeration S":e="{"+t.p1+"}\\mkern1mu ";break;case"hyphen":e="\\text{-}";break;case"addition compound":e="\\,{\\cdot}\\,";break;case"electron dot":e="\\mkern1mu \\bullet\\mkern1mu ";break;case"KV x":e="{\\times}";break;case"prime":e="\\prime ";break;case"cdot":e="\\cdot ";break;case"tight cdot":e="\\mkern1mu{\\cdot}\\mkern1mu ";break;case"times":e="\\times ";break;case"circa":e="{\\sim}";break;case"^":e="uparrow";break;case"v":e="downarrow";break;case"ellipsis":e="\\ldots ";break;case"/":e="/";break;case" / ":e="\\,/\\,";break;default:throw["MhchemBugT","mhchem bug T. Please report."]}return e},_getArrow:function(t){switch(t){case"->":case"\u2192":case"\u27f6":return"rightarrow";case"<-":return"leftarrow";case"<->":return"leftrightarrow";case"<--\x3e":return"rightleftarrows";case"<=>":case"\u21cc":return"rightleftharpoons";case"<=>>":return"rightequilibrium";case"<<=>":return"leftequilibrium";default:throw["MhchemBugT","mhchem bug T. Please report."]}},_getBond:function(t){switch(t){case"-":case"1":return"{-}";case"=":case"2":return"{=}";case"#":case"3":return"{\\equiv}";case"~":return"{\\tripledash}";case"~-":return"{\\mathrlap{\\raisebox{-.1em}{$-$}}\\raisebox{.1em}{$\\tripledash$}}";case"~=":case"~--":return"{\\mathrlap{\\raisebox{-.2em}{$-$}}\\mathrlap{\\raisebox{.2em}{$\\tripledash$}}-}";case"-~-":return"{\\mathrlap{\\raisebox{-.2em}{$-$}}\\mathrlap{\\raisebox{.2em}{$-$}}\\tripledash}";case"...":return"{{\\cdot}{\\cdot}{\\cdot}}";case"....":return"{{\\cdot}{\\cdot}{\\cdot}{\\cdot}}";case"->":return"{\\rightarrow}";case"<-":return"{\\leftarrow}";case"<":return"{<}";case">":return"{>}";default:throw["MhchemBugT","mhchem bug T. Please report."]}},_getOperator:function(t){switch(t){case"+":return" {}+{} ";case"-":return" {}-{} ";case"=":return" {}={} ";case"<":return" {}<{} ";case">":return" {}>{} ";case"<<":return" {}\\ll{} ";case">>":return" {}\\gg{} ";case"\\pm":return" {}\\pm{} ";case"\\approx":case"$\\approx$":return" {}\\approx{} ";case"v":case"(v)":return" \\downarrow{} ";case"^":case"(^)":return" \\uparrow{} ";default:throw["MhchemBugT","mhchem bug T. Please report."]}}};return a=a.default}()});
})(void 0, void 0, void 0, void 0);
/* ---- чистая логика плагина ---- */
/**
 * Чистая логика `dsh-katex`: макропакет, разбор формул и поиск формул в тексте.
 *
 * Файл не трогает DOM и не знает про React: KaTeX передаётся снаружи. Поэтому
 * логику можно тестировать в node (`test/matcher.test.mjs`), а в браузере этот
 * же файл собирается в `lib/client.js` и кладёт функции в `globalThis.DshMath`.
 */
(function (root) {
  "use strict";

  /** Ключ узла: он же `id` правила, ключ рендерера и атрибут готового узла. */
  var KEY = "user-math";

  /** Порядок среди кандидатов с тем же `start`: пробельные правила его не занимают. */
  var ORDER = 30;

  /**
   * Макросы в духе пакетов physics и braket. Ими чинятся формулы научных
   * текстов, которые KaTeX отверг как неизвестные команды. Значение — шаблон
   * KaTeX: `#1`, `#2` — аргументы.
   */
  var MACROS = {
    "\\abs": "\\left|#1\\right|",
    "\\norm": "\\left\\|#1\\right\\|",
    "\\ket": "\\left|#1\\right\\rangle",
    "\\bra": "\\left\\langle#1\\right|",
    "\\braket": "\\left\\langle#1\\right\\rangle",
    "\\ip": "\\left\\langle#1\\right\\rangle",
    "\\Tr": "\\operatorname{Tr}",
    "\\tr": "\\operatorname{tr}",
    "\\dv": "\\frac{d#1}{d#2}",
    "\\pdv": "\\frac{\\partial#1}{\\partial#2}",
    "\\half": "\\frac{1}{2}",
    "\\eqdef": "\\overset{\\mathrm{def}}{=}",
    "\\R": "\\mathbb{R}",
    "\\C": "\\mathbb{C}",
    "\\N": "\\mathbb{N}",
    "\\Z": "\\mathbb{Z}",
    "\\Q": "\\mathbb{Q}",
  };

  /** Разделители, которые могли остаться в исходнике (markdown их обычно срезает). */
  var DELIMS = [
    /^\s*\$\$([\s\S]*)\$\$\s*$/,
    /^\s*\\\[([\s\S]*)\\\]\s*$/,
    /^\s*\$([\s\S]*)\$\s*$/,
    /^\s*\\\(([\s\S]*)\\\)\s*$/,
  ];

  /** Порядок производной в physics-записи: `\dv[2]{f}{x}`. */
  var DV_ORDER = /\\dv\s*\[\s*(\d+)\s*\]\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g;
  var PDV_ORDER = /\\pdv\s*\[\s*(\d+)\s*\]\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g;

  /**
   * Срезать внешние разделители, если они есть.
   *
   * @param src - исходник формулы.
   * @returns TeX без разделителей.
   */
  function stripDelimiters(src) {
    var text = String(src == null ? "" : src);
    for (var i = 0; i < DELIMS.length; i += 1) {
      var match = DELIMS[i].exec(text);
      if (match !== null) return match[1].trim();
    }
    return text.trim();
  }

  /**
   * Привести TeX к виду, который понимает KaTeX: частые опечатки и
   * physics-запись производных с порядком.
   *
   * @param tex - исходный TeX.
   * @returns Исправленный TeX.
   */
  function normalize(tex) {
    var out = String(tex == null ? "" : tex);

    // `\left{` / `\right}` — частая опечатка: в TeX скобки надо экранировать.
    out = out.replace(/\\left\{/g, "\\left\\{").replace(/\\right\}/g, "\\right\\}");

    out = out.replace(DV_ORDER, function (_all, order, f, x) {
      if (order === "1") return "\\frac{d" + f + "}{d" + x + "}";
      return "\\frac{d^{" + order + "}" + f + "}{d" + x + "^{" + order + "}}";
    });
    out = out.replace(PDV_ORDER, function (_all, order, f, x) {
      if (order === "1") return "\\frac{\\partial " + f + "}{\\partial " + x + "}";
      return (
        "\\frac{\\partial^{" + order + "}" + f + "}{\\partial " + x + "^{" + order + "}}"
      );
    });

    return out;
  }

  /**
   * Экранировать текст для вставки в HTML.
   *
   * @param value - произвольное значение.
   * @returns Безопасная строка.
   */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** Частые команды KaTeX (для подсказки при опечатке). */
  var LINT_COMMANDS = (
    "frac dfrac tfrac sqrt sum prod int iint oint lim infty partial nabla " +
    "alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa " +
    "lambda mu nu xi pi rho sigma tau upsilon phi varphi chi psi omega " +
    "Gamma Delta Theta Lambda Xi Pi Sigma Phi Psi Omega " +
    "cdot times div pm mp leq geq neq approx equiv sim propto to " +
    "rightarrow leftarrow Rightarrow Leftarrow leftrightarrow in notin subset supset cup cap " +
    "forall exists hbar ell ldots cdots vdots ddots quad qquad left right bigl bigr Bigl Bigr " +
    "begin end text mathrm mathbf mathit mathbb mathcal mathsf operatorname " +
    "vec hat bar tilde overline underline widehat widetilde dot ddot langle rangle " +
    "lfloor rfloor lceil rceil limits nolimits binom choose " +
    "abs norm ket bra braket ip Tr tr dv pdv half eqdef ce pu"
  ).split(" ");

  /** Расстояние Левенштейна — для «возможно, вы имели в виду …». */
  function distance(a, b) {
    var previous = [];
    var current = [];
    for (var i = 0; i <= b.length; i += 1) previous[i] = i;
    for (var j = 1; j <= a.length; j += 1) {
      current[0] = j;
      for (var k = 1; k <= b.length; k += 1) {
        var cost = a[j - 1] === b[k - 1] ? 0 : 1;
        current[k] = Math.min(
          current[k - 1] + 1,
          previous[k] + 1,
          previous[k - 1] + cost
        );
      }
      previous = current.slice();
    }
    return previous[b.length];
  }

  /** Ближайшая известная команда (или пустая строка). */
  function nearestCommand(name) {
    var best = "";
    var bestDistance = 3;
    LINT_COMMANDS.forEach(function (candidate) {
      var d = distance(name, candidate);
      if (d < bestDistance) {
        bestDistance = d;
        best = candidate;
      }
    });
    return best;
  }

  /**
   * Подсказка к неразборной формуле: опечатка в команде, скобки, \left/\right.
   *
   * @param reason - сообщение KaTeX.
   * @returns Подсказка по-английски либо пустая строка.
   */
  function suggest(reason) {
    var text = String(reason || "");

    var command = /Undefined control sequence: ([\\@A-Za-z]+)/.exec(text);
    if (command !== null) {
      var name = command[1].replace(/^\\+/, "");
      var near = nearestCommand(name);
      if (near !== "") return "did you mean \\" + near + "?";
      return "";
    }

    if (/\\end/.test(text) && /Expected/i.test(text)) return "check \\begin/\\end pairing";
    if (/\\right/.test(text) && /Expected/i.test(text)) return "check \\left/\\right pairing";
    if (/Expected '\\}'|expecting a '\\}'|Unexpected end of input/i.test(text)) {
      return "check braces: a } is missing";
    }

    return "";
  }

  /**
   * Отрисовать формулу нашим KaTeX — с макропакетом и mhchem.
   *
   * `throwOnError: true` нужен, чтобы отличить успех от ошибки: иначе KaTeX
   * возвращает HTML с красным исходником, и «починить» формулу не отличить от
   * «не починить».
   *
   * @param katex - экземпляр KaTeX.
   * @param src - формула (возможно, с разделителями).
   * @param opts - `{ displayMode?: boolean, macros?: object }`.
   * @returns `{ ok: true, html, tex }` либо `{ ok: false, reason, tex }`.
   */
  function render(katex, src, opts) {
    var tex = normalize(stripDelimiters(src));
    if (tex === "") return { ok: false, reason: "пустая формула", tex: tex };

    var options = {
      displayMode: !!(opts && opts.displayMode),
      throwOnError: true,
      strict: "ignore",
      trust: false,
      output: "htmlAndMathml",
      macros: Object.assign({}, MACROS, (opts && opts.macros) || {}),
    };

    try {
      return { ok: true, html: katex.renderToString(tex, options), tex: tex };
    } catch (error) {
      var message = String((error && error.message) || error);
      return { ok: false, reason: message, suggestion: suggest(message), tex: tex };
    }
  }

  /**
   * Предыдущий символ — экранирующий обратный слэш?
   *
   * @param text - строка.
   * @param at - позиция.
   * @returns `true`, если перед позицией непарный `\`.
   */
  function escapedAt(text, at) {
    var count = 0;
    for (var i = at - 1; i >= 0 && text[i] === "\\"; i -= 1) count += 1;
    return count % 2 === 1;
  }

  /**
   * Найти ближайшую формулу в тексте пользовательского сообщения.
   *
   * Поддерживаются `$$...$$` (блочная, может занимать несколько строк) и
   * `$...$` (встроенная: без пустоты по краям, без перевода строки внутри,
   * закрывающий `$` не перед цифрой — чтобы не путать с ценами вроде `$5`).
   * Формула, которую KaTeX не разобрал, не становится узлом: текст остаётся
   * текстом, а поиск продолжается дальше.
   *
   * @param text - текст сообщения.
   * @param from - позиция, с которой искать.
   * @param katex - экземпляр KaTeX.
   * @returns Кандидат `{ id, start, end, data }` или `undefined`.
   */
  function findMath(text, from, katex) {
    var source = String(text == null ? "" : text);
    var index = Math.max(0, Number(from) || 0);

    while (index < source.length) {
      var best = -1;
      var kind = "";

      var dollar = source.indexOf("$", index);
      if (dollar !== -1 && !escapedAt(source, dollar)) {
        best = dollar;
        kind = source[dollar + 1] === "$" ? "display-dollar" : "dollar";
      }
      var paren = source.indexOf("\\(", index);
      if (paren !== -1 && !escapedAt(source, paren) && (best === -1 || paren < best)) {
        best = paren;
        kind = "paren";
      }
      var bracket = source.indexOf("\\[", index);
      if (bracket !== -1 && !escapedAt(source, bracket) && (best === -1 || bracket < best)) {
        best = bracket;
        kind = "bracket";
      }

      if (best === -1) return void 0;

      // LaTeX-разделители: \\( ... \\) и \\[ ... \\]. В сообщениях пользователя
      // markdown нет, поэтому обратный слэш не съедается и такие формулы живут.
      if (kind === "paren" || kind === "bracket") {
        var closer = kind === "paren" ? "\\)" : "\\]";
        var closeLatex = source.indexOf(closer, best + 2);
        if (closeLatex === -1) {
          index = best + 2;
          continue;
        }
        var latexTex = source.slice(best + 2, closeLatex).trim();
        var latexResult = render(katex, latexTex, { displayMode: kind === "bracket" });
        if (latexResult.ok) {
          return {
            id: KEY,
            start: best,
            end: closeLatex + 2,
            data: { tex: latexResult.tex, display: kind === "bracket" },
          };
        }
        index = closeLatex + 2;
        continue;
      }

      var isDisplay = kind === "display-dollar";
      var bodyStart = best + (isDisplay ? 2 : 1);

      if (isDisplay) {
        var closeDisplay = source.indexOf("$$", bodyStart);
        if (closeDisplay === -1) return void 0;
        var displayTex = source.slice(bodyStart, closeDisplay);
        if (displayTex.trim() !== "") {
          var displayResult = render(katex, displayTex, { displayMode: true });
          if (displayResult.ok) {
            return {
              id: KEY,
              start: best,
              end: closeDisplay + 2,
              data: { tex: displayResult.tex, display: true },
            };
          }
        }
        index = closeDisplay + 2;
        continue;
      }

      var cursor = bodyStart;
      var close = -1;
      while (cursor < source.length) {
        if (source[cursor] === "\n") break;
        if (source[cursor] === "$" && !escapedAt(source, cursor)) {
          close = cursor;
          break;
        }
        cursor += 1;
      }
      if (close === -1) {
        index = best + 1;
        continue;
      }

      var body = source.slice(bodyStart, close);
      var after = source[close + 1];
      var looksLikeMath =
        body !== "" &&
        body === body.trim() &&
        source[bodyStart] !== " " &&
        !/^\d/.test(after === void 0 ? "" : after);

      if (!looksLikeMath) {
        index = best + 1;
        continue;
      }

      var inlineResult = render(katex, body, { displayMode: false });
      if (inlineResult.ok) {
        return {
          id: KEY,
          start: best,
          end: close + 1,
          data: { tex: inlineResult.tex, display: false },
        };
      }
      index = best + 1;
    }

    return void 0;
  }

  root.DshMath = {
    KEY: KEY,
    ORDER: ORDER,
    MACROS: MACROS,
    stripDelimiters: stripDelimiters,
    normalize: normalize,
    escapeHtml: escapeHtml,
    render: render,
    findMath: findMath,
    version: "0.1.0",
  };
})(typeof globalThis !== "undefined" ? globalThis : this);

/* ---- вычислительный движок ---- */
/**
 * Вычислительный движок `dsh-math`: разбор выражений и научные операции.
 *
 * Плагин превращает строку, начинающуюся с `=`, в результат прямо в сообщении:
 *
 *     = 2 + 2                     → 4
 *     = sin(pi/2)                 → 1
 *     = hbar                      → 1.0546e-34  (постоянная, СИ)
 *     = diff(x^3, x)              → 3x²           (символьная производная)
 *     = integrate(sin(x), x, 0, pi) → 2          (численный интеграл)
 *     = solve(x^2 - 4x + 3, x)    → x = 1, 3     (корни)
 *     = min(sin(x), x, 0, 2pi)    → −1          (минимум функции)
 *
 * Файл без DOM и React: парсер, вычислитель, символьное дифференцирование,
 * численные методы и перевод в LaTeX. Тестируется в node.
 */
(function (root) {
  "use strict";

  /** Физические постоянные в СИ; значения — CODATA 2018. */
  var CONSTANTS = {
    i: { re: 0, im: 1 },
    inf: Infinity,
    pi: Math.PI,
    tau: 2 * Math.PI,
    e: Math.E,
    phi: (1 + Math.sqrt(5)) / 2,
    hbar: 1.054571817e-34,
    h: 6.62607015e-34,
    c: 299792458,
    kB: 1.380649e-23,
    NA: 6.02214076e23,
    R: 8.314462618,
    me: 9.1093837015e-31,
    mp: 1.67262192369e-27,
    eps0: 8.8541878128e-12,
    mu0: 1.25663706212e-6,
    G: 6.6743e-11,
    g: 9.80665,
    inf: Infinity,
  };

  /** Греческие имена переменных в LaTeX. */
  var GREEK_TEX = {
    alpha: "\\alpha", beta: "\\beta", gamma: "\\gamma", delta: "\\delta",
    epsilon: "\\varepsilon", zeta: "\\zeta", eta: "\\eta", theta: "\\theta",
    iota: "\\iota", kappa: "\\kappa", lambda: "\\lambda", mu: "\\mu",
    nu: "\\nu", xi: "\\xi", omicron: "o", pi: "\\pi", rho: "\\rho",
    sigma: "\\sigma", tau: "\\tau", upsilon: "\\upsilon", phi: "\\varphi",
    chi: "\\chi", psi: "\\psi", omega: "\\omega",
    Gamma: "\\Gamma", Delta: "\\Delta", Theta: "\\Theta", Lambda: "\\Lambda",
    Xi: "\\Xi", Pi: "\\Pi", Sigma: "\\Sigma", Upsilon: "\\Upsilon",
    Phi: "\\Phi", Psi: "\\Psi", Omega: "\\Omega",
  };

  /** LaTeX-имена постоянных для результата. */
  var CONSTANT_TEX = {
    pi: "\\pi",
    tau: "2\\pi",
    e: "e",
    phi: "\\varphi",
    hbar: "\\hbar",
    h: "h",
    c: "c",
    kB: "k_B",
    NA: "N_A",
    R: "R",
    me: "m_e",
    mp: "m_p",
    eps0: "\\varepsilon_0",
    mu0: "\\mu_0",
    G: "G",
    g: "g",
  };

  /** Обычные функции одного-двух аргументов. */
  var FUNCS = {
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    asin: Math.asin,
    acos: Math.acos,
    atan: Math.atan,
    atan2: Math.atan2,
    sinh: Math.sinh,
    cosh: Math.cosh,
    tanh: Math.tanh,
    exp: Math.exp,
    ln: Math.log,
    log: Math.log,
    log10: Math.log10,
    log2: Math.log2,
    sqrt: Math.sqrt,
    abs: Math.abs,
    sign: Math.sign,
    floor: Math.floor,
    ceil: Math.ceil,
    round: Math.round,
    hypot: Math.hypot,
    arg: function (value) {
      return value >= 0 ? 0 : Math.PI;
    },
    Re: function (value) {
      return value;
    },
    Im: function () {
      return 0;
    },
    conj: function (value) {
      return value;
    },
    pow: Math.pow,
  };

  /** Производные этих функций — для символьного дифференцирования. */
  var DERIVATIVES = {
    sin: function (u, du) {
      return call("cos", [u]);
    },
    cos: function (u, du) {
      return neg(call("sin", [u]));
    },
    tan: function (u, du) {
      return div(du, pow(call("cos", [u]), num(2)));
    },
    exp: function (u, du) {
      return mul(du, call("exp", [u]));
    },
    ln: function (u, du) {
      return div(du, u);
    },
    log: function (u, du) {
      return div(du, u);
    },
    sqrt: function (u, du) {
      return div(du, mul(num(2), call("sqrt", [u])));
    },
    sinh: function (u, du) {
      return mul(du, call("cosh", [u]));
    },
    cosh: function (u, du) {
      return mul(du, call("sinh", [u]));
    },
    tanh: function (u, du) {
      return div(du, pow(call("cosh", [u]), num(2)));
    },
    abs: function (u, du) {
      return mul(call("sign", [u]), du);
    },
  };

  // ------------------------------------------------------------------ AST
  function num(value) {
    return { type: "num", value: value };
  }
  function cnst(name) {
    return { type: "const", name: name };
  }
  function variable(name) {
    return { type: "var", name: name };
  }
  function un(op, a) {
    return { type: "un", op: op, a: a };
  }
  function bin(op, l, r) {
    return { type: "bin", op: op, l: l, r: r };
  }
  function call(name, args) {
    return { type: "call", name: name, args: args };
  }
  function eq(l, r) {
    return { type: "eq", l: l, r: r };
  }
  function neg(a) {
    return un("-", a);
  }
  function add(l, r) {
    return bin("+", l, r);
  }
  function sub(l, r) {
    return bin("-", l, r);
  }
  function mul(l, r) {
    return bin("*", l, r);
  }
  function div(l, r) {
    return bin("/", l, r);
  }
  function pow(l, r) {
    return bin("^", l, r);
  }

  // ------------------------------------------------------------- токенайзер
  var NUMBER = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;
  var NAME = /^[A-Za-z_][A-Za-z0-9_]*/;

  /** Разбить строку на токены `{ type, value }`. */
  function tokenize(source) {
    var tokens = [];
    var i = 0;
    var text = String(source);

    while (i < text.length) {
      var rest = text.slice(i);
      if (/^\s+/.test(rest)) {
        i += /^\s+/.exec(rest)[0].length;
        continue;
      }

      var number = NUMBER.exec(rest);
      if (number !== null) {
        tokens.push({ type: "num", value: Number(number[0]) });
        i += number[0].length;
        continue;
      }

      var name = NAME.exec(rest);
      if (name !== null) {
        tokens.push({ type: "name", value: name[0] });
        i += name[0].length;
        continue;
      }

      var ch = text[i];
      if ("+-*/^%!(),=[]<>".indexOf(ch) !== -1) {
        var twoChar = text.slice(i, i + 2);
        if (twoChar === ">=" || twoChar === "<=") {
          tokens.push({ type: "op", value: twoChar });
          i += 2;
          continue;
        }
        tokens.push({ type: "op", value: ch });
        i += 1;
        continue;
      }

      throw new Error("неизвестный символ: " + ch);
    }

    return tokens;
  }

  // --------------------------------------------------------------- парсер
  function Parser(tokens) {
    this.tokens = tokens;
    this.pos = 0;
  }

  Parser.prototype.peek = function () {
    return this.tokens[this.pos] || null;
  };

  Parser.prototype.next = function () {
    var token = this.tokens[this.pos];
    this.pos += 1;
    return token;
  };

  Parser.prototype.expect = function (value) {
    var token = this.next();
    if (token === null || token.value !== value) {
      throw new Error("ожидалось «" + value + "»");
    }
    return token;
  };

  /** Начинается ли следующий токен с первичного выражения (для неявного умножения). */
  Parser.prototype.startsPrimary = function () {
    var token = this.peek();
    if (token === null) return false;
    return token.type === "num" || token.type === "name" ||
      (token.type === "op" && token.value === "(");
  };

  Parser.prototype.parse = function () {
    var expression = this.parseEquality();
    if (this.peek() !== null) {
      throw new Error("лишние символы");
    }
    return expression;
  };

  Parser.prototype.parseEquality = function () {
    var left = this.parseAdditive();
    var token = this.peek();
    if (token !== null && token.value === "=") {
      this.next();
      return eq(left, this.parseAdditive());
    }
    if (token !== null && (token.value === "<" || token.value === ">" ||
        token.value === "<=" || token.value === ">=")) {
      this.next();
      return { type: "cmp", op: token.value, l: left, r: this.parseAdditive() };
    }
    return left;
  };

  Parser.prototype.parseAdditive = function () {
    var node = this.parseMultiplicative();
    while (this.peek() !== null && (this.peek().value === "+" || this.peek().value === "-")) {
      var op = this.next().value;
      node = bin(op, node, this.parseMultiplicative());
    }
    return node;
  };

  Parser.prototype.parseMultiplicative = function () {
    var node = this.parseUnary();
    while (true) {
      var token = this.peek();
      if (token !== null && (token.value === "*" || token.value === "/" || token.value === "%")) {
        this.next();
        node = bin(token.value, node, this.parseUnary());
        continue;
      }
      // неявное умножение: 2x, 2(3+4), 3sin(x), (a+b)(a-b)
      if (this.startsPrimary()) {
        node = mul(node, this.parseUnary());
        continue;
      }
      return node;
    }
  };

  Parser.prototype.parseUnary = function () {
    var token = this.peek();
    if (token !== null && (token.value === "+" || token.value === "-")) {
      this.next();
      return un(token.value, this.parseUnary());
    }
    return this.parsePower();
  };

  Parser.prototype.parsePower = function () {
    var base = this.parsePostfix();
    if (this.peek() !== null && this.peek().value === "^") {
      this.next();
      return pow(base, this.parseUnary());
    }
    return base;
  };

  Parser.prototype.parsePostfix = function () {
    var node = this.parsePrimary();
    while (this.peek() !== null && this.peek().value === "!") {
      this.next();
      node = call("factorial", [node]);
    }
    return node;
  };

  Parser.prototype.parsePrimary = function () {
    var token = this.next();
    if (token === null) throw new Error("неожиданный конец выражения");

    if (token.type === "num") return num(token.value);

    if (token.type === "name") {
      var name = token.value;
      if (this.peek() !== null && this.peek().value === "(") {
        this.next();
        var args = [];
        if (this.peek() !== null && this.peek().value === ")") {
          this.next();
          return call(name, args);
        }
        args.push(this.parseEquality());
        while (this.peek() !== null && this.peek().value === ",") {
          this.next();
          args.push(this.parseEquality());
        }
        this.expect(")");
        return call(name, args);
      }
      if (Object.prototype.hasOwnProperty.call(CONSTANTS, name)) return cnst(name);
      return variable(name);
    }

    if (token.value === "(") {
      var inner = this.parseEquality();
      this.expect(")");
      return inner;
    }

    if (token.value === "[") {
      // [[1,2],[3,4]] — матрица; [1,2] — вектор-строка.
      if (this.peek() !== null && this.peek().value === "[") {
        var rows = [];
        while (true) {
          this.expect("[");
          var row = [this.parseEquality()];
          while (this.peek() !== null && this.peek().value === ",") {
            this.next();
            row.push(this.parseEquality());
          }
          this.expect("]");
          rows.push(row);
          if (this.peek() !== null && this.peek().value === ",") {
            this.next();
            continue;
          }
          break;
        }
        this.expect("]");
        return { type: "matrix", rows: rows };
      }
      var vector = [this.parseEquality()];
      while (this.peek() !== null && this.peek().value === ",") {
        this.next();
        vector.push(this.parseEquality());
      }
      this.expect("]");
      return { type: "vector", items: vector };
    }

    throw new Error("неожиданный токен «" + token.value + "»");
  };

  /** Разобрать строку в AST. */
  function parse(source) {
    return new Parser(tokenize(source)).parse();
  }

  /** История численных результатов (в пределах одного сообщения): ans, ans1, … */
  var HISTORY = [];

  function historyValueOf(name) {
    if (name === "ans") return HISTORY.length > 0 ? HISTORY[0] : void 0;
    var match = /^ans(\d+)$/.exec(name);
    if (match === null) return void 0;
    var index = Number(match[1]) - 1;
    return index >= 0 && index < HISTORY.length ? HISTORY[index] : void 0;
  }

  // ---------------------------------------------------------- комплексные
  function isComplex(value) {
    return value !== null && typeof value === "object" &&
      typeof value.re === "number" && typeof value.im === "number";
  }

  function toComplex(value) {
    return isComplex(value) ? value : { re: value, im: 0 };
  }

  function cAdd(a, b) {
    return { re: a.re + b.re, im: a.im + b.im };
  }

  function cSub(a, b) {
    return { re: a.re - b.re, im: a.im - b.im };
  }

  function cMul(a, b) {
    return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
  }

  function cDiv(a, b) {
    var denominator = b.re * b.re + b.im * b.im;
    return {
      re: (a.re * b.re + a.im * b.im) / denominator,
      im: (a.im * b.re - a.re * b.im) / denominator,
    };
  }

  function cExp(a) {
    var size = Math.exp(a.re);
    return { re: size * Math.cos(a.im), im: size * Math.sin(a.im) };
  }

  function cLog(a) {
    return { re: Math.log(Math.hypot(a.re, a.im)), im: Math.atan2(a.im, a.re) };
  }

  function cPow(a, b) {
    if (a.re === 0 && a.im === 0) {
      if (b.re === 0 && b.im === 0) return { re: 1, im: 0 };
      return { re: 0, im: 0 };
    }
    return cExp(cMul(b, cLog(a)));
  }

  function cSqrt(a) {
    return cPow(a, { re: 0.5, im: 0 });
  }

  /** Формула комплексного числа: `1 - 2i`, `i`, `-3i`, `0`. */
  function formatComplex(value) {
    var real = Math.abs(value.re) < 1e-12 ? 0 : value.re;
    var imaginary = Math.abs(value.im) < 1e-12 ? 0 : value.im;
    if (imaginary === 0) return formatNumber(real);
    var text = formatNumber(Math.abs(imaginary));
    var imaginaryText = (text === "1" ? "" : text) + "i";
    if (real === 0) return (imaginary < 0 ? "-" : "") + imaginaryText;
    return formatNumber(real) + (imaginary < 0 ? " - " : " + ") + imaginaryText;
  }

  function complexFunction(name, args) {
    var z = toComplex(args[0]);
    switch (name) {
      case "sin":
        return { re: Math.sin(z.re) * Math.cosh(z.im), im: Math.cos(z.re) * Math.sinh(z.im) };
      case "cos":
        return { re: Math.cos(z.re) * Math.cosh(z.im), im: -Math.sin(z.re) * Math.sinh(z.im) };
      case "tan":
        return cDiv(complexFunction("sin", [z]), complexFunction("cos", [z]));
      case "sinh":
        return { re: Math.sinh(z.re) * Math.cos(z.im), im: Math.cosh(z.re) * Math.sin(z.im) };
      case "cosh":
        return { re: Math.cosh(z.re) * Math.cos(z.im), im: Math.sinh(z.re) * Math.sin(z.im) };
      case "tanh":
        return cDiv(complexFunction("sinh", [z]), complexFunction("cosh", [z]));
      case "exp":
        return cExp(z);
      case "ln":
      case "log":
        return cLog(z);
      case "log10":
        return cDiv(cLog(z), { re: Math.LN10, im: 0 });
      case "log2":
        return cDiv(cLog(z), { re: Math.LN2, im: 0 });
      case "sqrt":
        return cSqrt(z);
      case "abs":
        return Math.hypot(z.re, z.im);
      case "arg":
        return Math.atan2(z.im, z.re);
      case "Re":
        return z.re;
      case "Im":
        return z.im;
      case "conj":
        return { re: z.re, im: -z.im };
      case "pow":
        return cPow(toComplex(args[0]), toComplex(args[1]));
      default:
        throw new Error("функция " + name + " не поддерживается для комплексных чисел");
    }
  }

  function complexBinary(op, a, b) {
    if (op === "+") return cAdd(a, b);
    if (op === "-") return cSub(a, b);
    if (op === "*") return cMul(a, b);
    if (op === "/") return cDiv(a, b);
    if (op === "^") return cPow(a, b);
    throw new Error("операция " + op + " не определена для комплексных чисел");
  }

  // ------------------------------------------------------------ вычисление
  function factorial(n) {
    if (n < 0 || Math.abs(n - Math.round(n)) > 1e-9) throw new Error("факториал: нужно целое ≥ 0");
    if (n > 170) return Infinity;
    var result = 1;
    for (var i = 2; i <= Math.round(n); i += 1) result *= i;
    return result;
  }

  function evaluateArgs(args, vars) {
    return args.map(function (arg) {
      return evaluate(arg, vars);
    });
  }

  function isVar(node, name) {
    return node !== null && node.type === "var" && (name === void 0 || node.name === name);
  }

  function requireVar(node, where) {
    if (!isVar(node)) throw new Error(where + ": второй аргумент должен быть переменной");
    return node.name;
  }

  function functionOf(node, name) {
    return function (x) {
      var scope = Object.assign({}, {});
      scope[name] = x;
      return evaluate(node, scope);
    };
  }

  /** Численное значение AST. */
  function evaluate(node, vars) {
    vars = vars || {};
    switch (node.type) {
      case "num":
        return node.value;
      case "const":
        return CONSTANTS[node.name];
      case "var":
        if (Object.prototype.hasOwnProperty.call(vars, node.name)) return vars[node.name];
        var fromHistory = historyValueOf(node.name);
        if (fromHistory !== void 0) return fromHistory;
        throw new Error("неизвестная переменная: " + node.name);
      case "un": {
        var operand = evaluate(node.a, vars);
        if (node.op !== "-") return operand;
        return isComplex(operand) ? { re: -operand.re, im: -operand.im } : -operand;
      }
      case "bin":
        return evaluateBinary(node, vars);
      case "eq":
        throw new Error("«=» допустимо только внутри solve");
      case "cmp":
        throw new Error("неравенство допустимо только внутри solve");
      case "call":
        return evaluateCall(node, vars);
      case "matrix":
        return node.rows.map(function (row) {
          return row.map(function (cell) {
            return evaluate(cell, vars);
          });
        });
      case "vector":
        return node.items.map(function (item) {
          return evaluate(item, vars);
        });
      default:
        throw new Error("неизвестный узел выражения");
    }
  }

  function evaluateBinary(node, vars) {
    var left = evaluate(node.l, vars);
    var right = evaluate(node.r, vars);
    if (isComplex(left) || isComplex(right)) return complexBinary(node.op, toComplex(left), toComplex(right));
    switch (node.op) {
      case "+":
        return left + right;
      case "-":
        return left - right;
      case "*":
        return left * right;
      case "/":
        return left / right;
      case "%":
        return left % right;
      case "^":
        return Math.pow(left, right);
      default:
        throw new Error("неизвестная операция: " + node.op);
    }
  }

  function evaluateCall(node, vars) {
    var name = node.name;
    var args = node.args;

    if (name === "diff") {
      if (args.length !== 2) throw new Error("diff(expr, x)");
      var dv = requireVar(args[1], "diff");
      return { symbolic: toLatex(simplify(differentiate(args[0], dv))) };
    }

    if (name === "integrate") {
      if (args.length !== 4) throw new Error("integrate(expr, x, a, b)");
      var iv = requireVar(args[1], "integrate");
      var a = evaluate(args[2], vars);
      var b = evaluate(args[3], vars);
      return { value: integrateNumeric(functionOf(args[0], iv), a, b) };
    }

    if (name === "solve") {
      if (args[0].type === "cmp") {
        var cmpVar;
        var cmpFrom = null;
        var cmpTo = null;
        if (args.length >= 2 && isVar(args[1])) {
          cmpVar = args[1].name;
          if (args.length > 2) cmpFrom = evaluate(args[2], vars);
          if (args.length > 3) cmpTo = evaluate(args[3], vars);
        } else {
          cmpVar = soloVariable(sub(args[0].l, args[0].r), "solve");
          if (args.length > 1) cmpFrom = evaluate(args[1], vars);
          if (args.length > 2) cmpTo = evaluate(args[2], vars);
        }
        return { solutionSet: inequalitySolution(args[0], cmpVar, cmpFrom, cmpTo) };
      }
      var target = args[0].type === "eq" ? sub(args[0].l, args[0].r) : args[0];
      var sv;
      var from = -100;
      var to = 100;
      if (args.length >= 2 && isVar(args[1])) {
        sv = args[1].name;
        if (args.length > 2) from = evaluate(args[2], vars);
        if (args.length > 3) to = evaluate(args[3], vars);
      } else {
        // переменная не указана — берём единственную из выражения
        sv = soloVariable(target, "solve");
        if (args.length > 1) from = evaluate(args[1], vars);
        if (args.length > 2) to = evaluate(args[2], vars);
      }
      return { roots: solveNumeric(functionOf(target, sv), from, to), name: sv };
    }

    if ((name === "min" || name === "max") && args.length === 4 && isVar(args[1])) {
      var mv = requireVar(args[1], name);
      var mFrom = evaluate(args[2], vars);
      var mTo = evaluate(args[3], vars);
      var found = extremumNumeric(functionOf(args[0], mv), mFrom, mTo, name === "max");
      return { value: found.value, at: found.at };
    }

    if (name === "min" || name === "max") {
      var values = evaluateArgs(args, vars);
      return name === "min" ? Math.min.apply(null, values) : Math.max.apply(null, values);
    }

    if (name === "det" || name === "inv" || name === "trace" || name === "transpose" ||
        name === "eig" || name === "linsolve") {
      return matrixOperation(name, args, vars);
    }

    if (name === "grad" || name === "div" || name === "curl" || name === "lap") {
      return vectorCalculus(name, args);
    }

    if (name === "factor") {
      if (args.length < 1 || args.length > 2) throw new Error("factor(expr[, x])");
      var factoredAst = factorCommon(args[0]);
      if (factoredAst === null) factoredAst = differenceOfSquares(args[0]);
      if (factoredAst === null) {
        if (args[0].type === "bin" && args[0].op === "*") factoredAst = simplify(args[0]);
        else throw new Error("factor: разложить не удалось (общих множителей нет)");
      }
      var branches = [];
      if (factoredAst.type === "bin" && factoredAst.op === "*") {
        productFactors(factoredAst).forEach(function (factor) {
          if (collectVars(factor).length > 0) branches.push(toLatex(factor) + " = 0");
        });
      } else if (collectVars(factoredAst).length > 0) {
        branches.push(toLatex(factoredAst) + " = 0");
      }
      return { factorBranches: { factored: toLatex(factoredAst), branches: branches } };
    }

    if (name === "stationary") {
      if (args.length < 1 || args.length > 4) throw new Error("stationary(expr, x[, a, b])");
      var stVar = args.length >= 2 ? requireVar(args[1], "stationary") : soloVariable(args[0], "stationary");
      var stFrom = args.length > 2 ? evaluate(args[2], vars) : -10;
      var stTo = args.length > 3 ? evaluate(args[3], vars) : 10;
      var stDeriv = combineLikeTerms(simplify(differentiate(args[0], stVar)));
      var stRoots = solveNumeric(functionOf(stDeriv, stVar), stFrom, stTo);
      return { stationarity: { name: stVar, derivative: toLatex(stDeriv), roots: stRoots } };
    }

    if (name === "series") {
      if (args.length < 2 || args.length > 4) throw new Error("series(expr, x[, x0[, n]])");
      var sVar = requireVar(args[1], "series");
      var sAt = args.length > 2 ? evaluate(args[2], vars) : 0;
      var sN = args.length > 3 ? evaluate(args[3], vars) : 5;
      if (!isFinite(sAt)) throw new Error("series: точка разложения должна быть конечной");
      if (!(sN >= 0) || sN > 12 || Math.abs(sN - Math.round(sN)) > 1e-9) throw new Error("series: порядок от 0 до 12");
      return { symbolic: taylorSeries(args[0], sVar, sAt, Math.round(sN)) };
    }

    if (name === "limit") {
      if (args.length !== 3) throw new Error("limit(expr, x, a)");
      var lVar = requireVar(args[1], "limit");
      var lAt = evaluate(args[2], vars);
      return { value: numericLimit(functionOf(args[0], lVar), lAt) };
    }

    if (name === "sum" && args.length === 4 && isVar(args[1])) {
      var kFrom = evaluate(args[2], vars);
      var kTo = evaluate(args[3], vars);
      return { value: sumNumeric(args[0], args[1].name, kFrom, kTo) };
    }

    if (name === "mean" || name === "median" || name === "var" || name === "std" || name === "sum") {
      return statistic(name, args, vars);
    }
    if (name === "linfit" || name === "corr") return fit(name, args, vars);

    if (name === "factorial") return factorial(evaluate(args[0], vars));

    var values = evaluateArgs(args, vars);
    if (values.some(isComplex)) return complexFunction(name, values);

    // Отрицательный аргумент — уходим в комплексную плоскость.
    if (name === "sqrt" && values.length === 1 && values[0] < 0) {
      return { re: 0, im: Math.sqrt(-values[0]) };
    }
    if ((name === "ln" || name === "log" || name === "log10" || name === "log2") &&
        values.length === 1 && values[0] < 0) {
      var base = name === "log10" ? Math.LN10 : (name === "log2" ? Math.LN2 : 1);
      return { re: Math.log(-values[0]) / base, im: Math.PI / base };
    }

    var fn = FUNCS[name];
    if (fn === void 0) throw new Error("неизвестная функция: " + name);
    return fn.apply(null, values);
  }

  // -------------------------------------------------------- символьная производная
  function simplify(node) {
    switch (node.type) {
      case "bin": {
        var l = simplify(node.l);
        var r = simplify(node.r);
        if (node.op === "+" || node.op === "-") {
          if (l.type === "num" && r.type === "num") {
            return num(node.op === "+" ? l.value + r.value : l.value - r.value);
          }
          if (r.type === "num" && r.value === 0) return l;
          if (l.type === "num" && l.value === 0) return node.op === "+" ? r : neg(r);
        }
        if (node.op === "*") {
          if (l.type === "num" && r.type === "num") return num(l.value * r.value);
          if (l.type === "num" && l.value === 0) return num(0);
          if (r.type === "num" && r.value === 0) return num(0);
          if (r.type === "num" && r.value === 1) return l;
          if (l.type === "num" && l.value === 1) return r;
        }
        if (node.op === "/") {
          if (r.type === "num" && r.value === 1) return l;
          if (l.type === "num" && l.value === 0) return num(0);
        }
        if (node.op === "^") {
          if (r.type === "num" && r.value === 1) return l;
          if (r.type === "num" && r.value === 0) return num(1);
        }
        return bin(node.op, l, r);
      }
      case "un":
        return node.op === "-" && node.a.type === "num" ? num(-node.a.value) : un(node.op, simplify(node.a));
      case "call":
        return call(node.name, node.args.map(simplify));
      default:
        return node;
    }
  }

  function differentiate(node, name) {
    switch (node.type) {
      case "num":
      case "const":
        return num(0);
      case "var":
        return num(node.name === name ? 1 : 0);
      case "un":
        return node.op === "-" ? neg(differentiate(node.a, name)) : differentiate(node.a, name);
      case "bin":
        return differentiateBinary(node, name);
      case "call":
        return differentiateCall(node, name);
      default:
        throw new Error("diff: не умею дифференцировать это выражение");
    }
  }

  function differentiateBinary(node, name) {
    var l = node.l;
    var r = node.r;
    var dl = differentiate(l, name);
    var dr = differentiate(r, name);

    if (node.op === "+") return add(dl, dr);
    if (node.op === "-") return sub(dl, dr);
    if (node.op === "*") return add(mul(dl, r), mul(l, dr));
    if (node.op === "/") return div(sub(mul(dl, r), mul(l, dr)), pow(r, num(2)));
    if (node.op === "^") {
      if (r.type === "num") {
        return mul(mul(num(r.value), pow(l, num(r.value - 1))), dl);
      }
      // u^v = exp(v ln u)
      return mul(node, add(mul(dr, call("ln", [l])), div(mul(r, dl), l)));
    }
    throw new Error("diff: неизвестная операция " + node.op);
  }

  function differentiateCall(node, name) {
    var rule = DERIVATIVES[node.name];
    if (rule === void 0 || node.args.length !== 1) {
      throw new Error("diff: не умею дифференцировать " + node.name);
    }
    return rule(node.args[0], differentiate(node.args[0], name));
  }

  /** Собрать имена переменных (не констант) из AST. */
  function collectVars(node, out) {
    var names = out || [];
    if (node === null || typeof node !== "object") return names;
    if (node.type === "var") {
      if (names.indexOf(node.name) === -1) names.push(node.name);
    } else if (node.type === "bin") {
      collectVars(node.l, names);
      collectVars(node.r, names);
    } else if (node.type === "un") {
      collectVars(node.a, names);
    } else if (node.type === "call") {
      node.args.forEach(function (arg) {
        collectVars(arg, names);
      });
    } else if (node.type === "eq") {
      collectVars(node.l, names);
      collectVars(node.r, names);
    }
    return names;
  }

  /** Единственная переменная выражения или понятная ошибка. */
  function soloVariable(node, where) {
    var names = collectVars(node);
    if (names.length === 0) throw new Error(where + ": в выражении нет переменной");
    if (names.length > 1) throw new Error(where + ": несколько переменных (" + names.join(", ") + ") — укажите нужную");
    return names[0];
  }

  /** Решить уравнение lhs = rhs относительно единственной переменной. */
  function solveEquation(node) {
    var target = node.type === "eq" ? sub(node.l, node.r) : node;
    var name = soloVariable(target, "solve");
    var fn = function (x) {
      var scope = {};
      scope[name] = x;
      return evaluate(target, scope);
    };
    return { roots: solveNumeric(fn, -100, 100), name: name };
  }

  // ------------------------------------------------------------ ряды и пределы
  /** Рациональное приближение числа (для красивых коэффициентов Тейлора). */
  function rationalOf(value, maxDenominator) {
    var sign = value < 0 ? -1 : 1;
    var x = Math.abs(value);
    var h0 = 0;
    var h1 = 1;
    var k0 = 1;
    var k1 = 0;
    var b = x;
    for (var i = 0; i < 30; i += 1) {
      var a = Math.floor(b);
      var h2 = a * h1 + h0;
      var k2 = a * k1 + k0;
      if (k2 > maxDenominator) break;
      h0 = h1;
      h1 = h2;
      k0 = k1;
      k1 = k2;
      if (Math.abs(x - h1 / k1) < 1e-9 * Math.max(1, x)) return { p: sign * h1, q: k1 };
      var frac = b - a;
      if (frac < 1e-12) break;
      b = 1 / frac;
    }
    return null;
  }

  /** Коэффициент Тейлора в LaTeX: дроби, где это красиво. */
  function coefficientTex(value) {
    if (isZero(value)) return "0";
    var rat = rationalOf(value, 1000);
    if (rat !== null) {
      if (rat.q === 1) return String(rat.p);
      return (rat.p < 0 ? "-" : "") + "\\frac{" + Math.abs(rat.p) + "}{" + rat.q + "}";
    }
    return formatNumber(Number(value.toPrecision(8)));
  }

  /** Ряд Тейлора до порядка n: коэффициенты по производным в точке x0. */
  function taylorSeries(ast, varName, at, order) {
    var node = ast;
    var parts = [];
    var shift = isZero(at) ? varName : "\\left(" + varName + " - " + texNumber(at) + "\\right)";
    for (var k = 0; k <= order; k += 1) {
      var scope = {};
      scope[varName] = at;
      var value;
      try {
        value = evaluate(node, scope);
      } catch (error) {
        throw new Error("series: производная порядка " + k + " не определена в точке разложения");
      }
      if (!isFinite(value)) {
        throw new Error("series: выражение не определено в точке разложения (порядок " + k + ")");
      }
      var coefficient = value / factorial(k);
      if (k < order) node = simplify(differentiate(node, varName));
      if (isZero(coefficient)) continue;

      var power;
      if (k === 0) power = "";
      else if (k === 1) power = shift;
      else power = (isZero(at) ? varName : shift) + "^{" + k + "}";

      var text;
      if (k > 0 && isZero(coefficient - 1)) text = "";
      else if (k > 0 && isZero(coefficient + 1)) text = "-";
      else text = coefficientTex(coefficient);
      parts.push(text + power);
    }
    parts.push("\\mathcal{O}\\left(" + (isZero(at) ? varName : shift) + "^{" + (order + 1) + "}\\right)");
    return joinSum(parts);
  }

  /** Значение функции в точке (NaN при ошибке). */
  function tryNumber(fn, at) {
    try {
      var value = fn(at);
      return typeof value === "number" ? value : NaN;
    } catch (error) {
      return NaN;
    }
  }

  /** Односторонний предел по последовательности шагов. */
  function sideLimit(fn, at, sign) {
    var values = [];
    var steps = [1e-3, 1e-5, 1e-7];
    for (var i = 0; i < steps.length; i += 1) {
      var value = tryNumber(fn, at + sign * steps[i]);
      if (isFinite(value)) values.push(value);
    }
    if (values.length < 2) return null;
    var last = values[values.length - 1];
    var previous = values[values.length - 2];
    if (Math.abs(last) > 1e10) return { diverge: true };
    if (Math.abs(last - previous) > 1e-3 * (1 + Math.abs(last))) return null;
    return { value: last };
  }

  /** Округлить почти целые/почти простые значения. */
  function tidyNumber(value) {
    if (Math.abs(value) < 1e-10) return 0;
    if (Math.abs(value - Math.round(value)) < 1e-7 * Math.max(1, Math.abs(value))) return Math.round(value);
    return Number(value.toPrecision(10));
  }

  /** Численный предел: двусторонний, а также при x → ±∞. */
  function numericLimit(fn, at) {
    if (at === Infinity || at === -Infinity) {
      var direction = at === Infinity ? 1 : -1;
      var points = [1e3, 1e5, 1e7];
      var sequence = [];
      for (var i = 0; i < points.length; i += 1) {
        var valueAt = tryNumber(fn, direction * points[i]);
        if (isFinite(valueAt)) sequence.push(valueAt);
      }
      if (sequence.length < 2) throw new Error("limit: не удалось вычислить");
      var last = sequence[sequence.length - 1];
      var previous = sequence[sequence.length - 2];
      if (Math.abs(last) > 1e10) throw new Error("limit: расходится");
      if (Math.abs(last - previous) > 1e-2 * (1 + Math.abs(last))) throw new Error("limit: не сходится");
      // Экстраполяция Ричардсона: v(x) = L + a/x → L ≈ (r·v(rx) − v(x))/(r − 1).
      var ratio = points[points.length - 1] / points[points.length - 2];
      return tidyNumber((ratio * last - previous) / (ratio - 1));
    }

    var direct = tryNumber(fn, at);
    var left = sideLimit(fn, at, -1);
    var right = sideLimit(fn, at, 1);
    if (left !== null && left.diverge && right !== null && right.diverge) throw new Error("limit: расходится");
    var hasLeft = left !== null && left.value !== void 0;
    var hasRight = right !== null && right.value !== void 0;
    if (hasLeft && hasRight) {
      if (Math.abs(left.value - right.value) > 1e-3 * (1 + Math.abs(left.value))) {
        throw new Error("limit: левый и правый пределы разные");
      }
      return tidyNumber((left.value + right.value) / 2);
    }
    if (hasRight) return tidyNumber(right.value);
    if (hasLeft) return tidyNumber(left.value);
    if (direct === Infinity || direct === -Infinity) throw new Error("limit: расходится");
    if (isFinite(direct)) return tidyNumber(direct);
    throw new Error("limit: не определён");
  }

  /** Численная сумма ∑ f(k) при k = a…b. */
  function sumNumeric(ast, varName, from, to) {
    if (!isFinite(from) || !isFinite(to)) throw new Error("sum: пределы должны быть конечными");
    if (Math.abs(from - Math.round(from)) > 1e-9 || Math.abs(to - Math.round(to)) > 1e-9) {
      throw new Error("sum: пределы должны быть целыми");
    }
    var start = Math.round(from);
    var end = Math.round(to);
    if (end - start > 200000) throw new Error("sum: слишком много слагаемых (максимум 200000)");
    var total = 0;
    for (var k = start; k <= end; k += 1) {
      var scope = {};
      scope[varName] = k;
      var value = evaluate(ast, scope);
      if (!isFinite(value)) throw new Error("sum: слагаемое не определено при k = " + k);
      total += value;
    }
    return total;
  }

  /** Разложить сумму/разность на слагаемые со знаками. */
  function signedTerms(node, sign, out) {
    if (node.type === "bin" && node.op === "+") {
      signedTerms(node.l, sign, out);
      signedTerms(node.r, sign, out);
    } else if (node.type === "bin" && node.op === "-") {
      signedTerms(node.l, sign, out);
      signedTerms(node.r, -sign, out);
    } else {
      out.push({ sign: sign, node: node });
    }
    return out;
  }

  /** Числовой коэффициент и «основа» слагаемого. */
  function factorNumeric(node) {
    if (node.type === "num") return { coef: node.value, base: null };
    if (node.type === "un" && node.op === "-") {
      var inner = factorNumeric(node.a);
      return { coef: -inner.coef, base: inner.base };
    }
    if (node.type === "bin" && node.op === "*") {
      var left = factorNumeric(node.l);
      var right = factorNumeric(node.r);
      var base = null;
      if (left.base === null) base = right.base;
      else if (right.base === null) base = left.base;
      else if (JSON.stringify(left.base) === JSON.stringify(right.base)) {
        base = bin("^", left.base, num(2));
      } else base = bin("*", left.base, right.base);
      return { coef: left.coef * right.coef, base: base };
    }
    return { coef: 1, base: node };
  }

  /** Привести подобные слагаемые: `2x + x` → `3x`, `−sin − sin` → `−2 sin`. */
  function combineLikeTerms(node) {
    if (node.type !== "bin" || (node.op !== "+" && node.op !== "-")) return node;
    var terms = signedTerms(node, 1, []);
    var groups = [];
    terms.forEach(function (item) {
      var factored = factorNumeric(item.node);
      var coef = item.sign * factored.coef;
      var key = factored.base === null ? "" : JSON.stringify(factored.base);
      var existing = null;
      groups.forEach(function (group) {
        if (group.key === key) existing = group;
      });
      if (existing !== null) existing.coef += coef;
      else groups.push({ key: key, coef: coef, base: factored.base });
    });
    var parts = [];
    groups.forEach(function (group) {
      if (isZero(group.coef)) return;
      var magnitude = Math.abs(group.coef);
      var term;
      if (group.base === null) term = num(magnitude);
      else if (isZero(magnitude - 1)) term = group.base;
      else term = bin("*", num(magnitude), group.base);
      parts.push(group.coef < 0 ? un("-", term) : term);
    });
    if (parts.length === 0) return num(0);
    var total = parts[0];
    for (var i = 1; i < parts.length; i += 1) total = add(total, parts[i]);
    return simplify(total);
  }

  /** Подставить числовые параметры в AST (для #ode/#sys). */
  function substituteParams(node, params) {
    if (node === null || typeof node !== "object") return node;
    if (node.type === "var" && Object.prototype.hasOwnProperty.call(params, node.name)) {
      var value = params[node.name];
      if (isComplex(value)) throw new Error("параметр не может быть комплексным");
      return { type: "num", value: value };
    }
    if (node.type === "bin") {
      return { type: "bin", op: node.op, l: substituteParams(node.l, params), r: substituteParams(node.r, params) };
    }
    if (node.type === "un") {
      return { type: "un", op: node.op, a: substituteParams(node.a, params) };
    }
    if (node.type === "call") {
      return {
        type: "call",
        name: node.name,
        args: node.args.map(function (arg) {
          return substituteParams(arg, params);
        }),
      };
    }
    if (node.type === "matrix") {
      return {
        type: "matrix",
        rows: node.rows.map(function (row) {
          return row.map(function (cell) {
            return substituteParams(cell, params);
          });
        }),
      };
    }
    if (node.type === "vector") {
      return {
        type: "vector",
        items: node.items.map(function (item) {
          return substituteParams(item, params);
        }),
      };
    }
    if (node.type === "eq" || node.type === "cmp") {
      return { type: node.type, op: node.op, l: substituteParams(node.l, params), r: substituteParams(node.r, params) };
    }
    return node;
  }

  /** Параметры вида `k = 2` в #ode/#sys (не диапазон и не условие). */
  function collectParams(parts) {
    var params = {};
    parts.forEach(function (part) {
      var match = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/.exec(part);
      if (match === null) return;
      if (/\.\./.test(part)) return; // диапазон
      if (/[(']/.test(part)) return; // условие или уравнение
      params[match[1]] = evaluate(parse(match[2]), params);
    });
    return params;
  }

  /** Разложить произведение на множители (AST). */
  function productFactors(node) {
    if (node.type === "bin" && node.op === "*") {
      return productFactors(node.l).concat(productFactors(node.r));
    }
    if (node.type === "bin" && node.op === "^" && node.r.type === "num" &&
        node.r.value > 1 && node.r.value <= 12 && Math.abs(node.r.value - Math.round(node.r.value)) < 1e-9) {
      var repeated = [];
      for (var i = 0; i < Math.round(node.r.value); i += 1) repeated.push(node.l);
      return repeated;
    }
    return [node];
  }

  /** Квадратный корень множителя (для разности квадратов). */
  function squareRootFactor(node) {
    if (node.type === "bin" && node.op === "^" && node.r.type === "num" && Math.abs(node.r.value - 2) < 1e-9) {
      return node.l;
    }
    if (node.type === "num" && node.value >= 0) {
      var root = Math.sqrt(node.value);
      if (Math.abs(root - Math.round(root)) < 1e-9) return num(Math.round(root));
    }
    return null;
  }

  /** Разность квадратов: a² − b² → (a − b)(a + b). */
  function differenceOfSquares(ast) {
    var terms = signedTerms(ast, 1, []);
    if (terms.length !== 2) return null;
    function squarePart(term) {
      var factored = factorNumeric(term.node);
      var magnitude = Math.abs(factored.coef);
      var radicand;
      if (factored.base === null) radicand = num(magnitude);
      else if (Math.abs(magnitude - 1) < 1e-9) radicand = factored.base;
      else return null;
      var root = squareRootFactor(radicand);
      return root === null ? null : { sign: term.sign, root: root };
    }
    var first = squarePart(terms[0]);
    var second = squarePart(terms[1]);
    if (first === null || second === null || first.sign === second.sign) return null;
    var positive = first.sign > 0 ? first.root : second.root;
    var negative = first.sign > 0 ? second.root : first.root;
    return simplify(bin("*", sub(positive, negative), add(positive, negative)));
  }

  /** Вынести общие множители: a·x + a·y → a(x + y). */
  function factorCommon(ast) {
    if (!(ast.type === "bin" && (ast.op === "+" || ast.op === "-"))) return null;
    var terms = signedTerms(ast, 1, []);
    if (terms.length < 2) return null;
    var parsed = terms.map(function (item) {
      var factored = factorNumeric(item.node);
      var coef = item.sign * factored.coef;
      var factors = factored.base === null ? [] : productFactors(factored.base);
      return { coef: coef, factors: factors };
    });
    var counts = null;
    parsed.forEach(function (term) {
      var local = {};
      term.factors.forEach(function (factor) {
        var key = JSON.stringify(factor);
        local[key] = (local[key] || 0) + 1;
      });
      if (counts === null) {
        counts = local;
        return;
      }
      Object.keys(counts).forEach(function (key) {
        counts[key] = Math.min(counts[key], local[key] || 0);
      });
    });
    var commonKeys = Object.keys(counts).filter(function (key) {
      return counts[key] > 0;
    });
    if (commonKeys.length === 0) return null;

    var remainingParts = [];
    parsed.forEach(function (term) {
      var factors = term.factors.slice();
      commonKeys.forEach(function (key) {
        var removed = 0;
        factors = factors.filter(function (factor) {
          if (removed < counts[key] && JSON.stringify(factor) === key) {
            removed += 1;
            return false;
          }
          return true;
        });
      });
      var magnitude = Math.abs(term.coef);
      var coefficient = isZero(magnitude - 1) ? 1 : magnitude;
      var product = null;
      factors.forEach(function (factor) {
        product = product === null ? factor : bin("*", product, factor);
      });
      var piece = product;
      if (piece === null) piece = num(coefficient);
      else if (coefficient !== 1) piece = bin("*", num(coefficient), piece);
      remainingParts.push(term.coef < 0 ? un("-", piece) : piece);
    });
    var sum = remainingParts[0];
    for (var i = 1; i < remainingParts.length; i += 1) sum = add(sum, remainingParts[i]);
    sum = simplify(sum);

    var commonProduct = null;
    commonKeys.forEach(function (key) {
      var factor = JSON.parse(key);
      for (var c = 0; c < counts[key]; c += 1) {
        commonProduct = commonProduct === null ? factor : bin("*", commonProduct, factor);
      }
    });
    if (commonProduct === null) return null;
    return simplify(bin("*", commonProduct, sum));
  }

  // ------------------------------------------------------ векторный анализ
  /**
   * Символьный векторный анализ: grad, div, curl, lap.
   *
   * @param name - имя операции.
   * @param args - AST-аргументы (первый — выражение или вектор).
   * @returns `{ symbolic }` (скаляр) либо `{ symbolicVector: [latex…] }`.
   */
  function vectorCalculus(name, args) {
    if (name === "grad" || name === "lap") {
      if (args.length < 2) throw new Error(name + "(expr, x, y, …)");
      var variables = args.slice(1).map(function (arg) {
        return requireVar(arg, name);
      });
      var combined = null;
      variables.forEach(function (variable) {
        var derivative = simplify(differentiate(args[0], variable));
        if (name === "lap") derivative = simplify(differentiate(derivative, variable));
        combined = combined === null ? derivative : add(combined, derivative);
      });
      var finalAst = simplify(combineLikeTerms(combined));
      if (name === "lap") return { symbolic: toLatex(finalAst) };
      return {
        symbolicVector: variables.map(function (variable) {
          return toLatex(combineLikeTerms(simplify(differentiate(args[0], variable))));
        }),
      };
    }

    if (args[0].type !== "vector") {
      throw new Error(name + ": первый аргумент — вектор [Fx, Fy, …]");
    }
    var components = args[0].items;
    var vars = args.slice(1).map(function (arg) {
      return requireVar(arg, name);
    });

    if (name === "div") {
      if (components.length !== vars.length) {
        throw new Error("div: число компонент и переменных должно совпадать");
      }
      var total = null;
      components.forEach(function (component, index) {
        var derivative = simplify(differentiate(component, vars[index]));
        total = total === null ? derivative : add(total, derivative);
      });
      return { symbolic: toLatex(combineLikeTerms(simplify(total))) };
    }

    if (vars.length === 2 && components.length === 2) {
      var dFy = simplify(differentiate(components[1], vars[0]));
      var dFx = simplify(differentiate(components[0], vars[1]));
      return { symbolic: toLatex(combineLikeTerms(simplify(sub(dFy, dFx)))) };
    }
    if (vars.length !== 3 || components.length !== 3) {
      throw new Error("curl: [Fx, Fy, Fz] и x, y, z (или [Fx, Fy] и x, y)");
    }
    var x = vars[0];
    var y = vars[1];
    var z = vars[2];
    var cx = simplify(sub(differentiate(components[2], y), differentiate(components[1], z)));
    var cy = simplify(sub(differentiate(components[0], z), differentiate(components[2], x)));
    var cz = simplify(sub(differentiate(components[1], x), differentiate(components[0], y)));
    return {
      symbolicVector: [
        toLatex(combineLikeTerms(cx)),
        toLatex(combineLikeTerms(cy)),
        toLatex(combineLikeTerms(cz)),
      ],
    };
  }

  // ------------------------------------------------------------ неравенства
  /** Полиномиальное/непрерывное выражение без тригонометрии и делений на x. */
  function isPolynomial(node) {
    if (node.type === "call" || node.type === "matrix" || node.type === "vector") return false;
    if (node.type === "num" || node.type === "const" || node.type === "var") return true;
    if (node.type === "un") return isPolynomial(node.a);
    if (node.type === "bin") {
      if (node.op === "^") return collectVars(node.r).length === 0 && isPolynomial(node.l);
      if (node.op === "/") return isPolynomial(node.l) && collectVars(node.r).length === 0;
      if (node.op === ",") return false;
      return isPolynomial(node.l) && isPolynomial(node.r);
    }
    return false;
  }

  /** Корни f(x) на отрезке: смена знака + касания (чётная кратность). */
  function inequalityRoots(fn, from, to) {
    var roots = solveNumeric(fn, from, to);
    var steps = 2000;
    var h = (to - from) / steps;
    for (var i = 1; i < steps; i += 1) {
      var x = from + i * h;
      var value = Math.abs(tryNumber(fn, x));
      if (!isFinite(value) || value > 1e-6) continue;
      var left = Math.abs(tryNumber(fn, x - h));
      var right = Math.abs(tryNumber(fn, x + h));
      if (value <= left && value <= right) pushRoot(roots, x);
    }
    return roots.sort(function (a, b) {
      return a - b;
    });
  }

  function satisfiesInequality(op, value) {
    if (!isFinite(value)) return false;
    if (op === ">") return value > 1e-9;
    if (op === "<") return value < -1e-9;
    if (op === ">=") return value >= -1e-7;
    if (op === "<=") return value <= 1e-7;
    return false;
  }

  function autoInequality(cmp) {
    var name = soloVariable(sub(cmp.l, cmp.r), "solve");
    return { solutionSet: inequalitySolution(cmp, name, null, null) };
  }

  /** Множество решений неравенства как объединение интервалов. */
  function inequalitySolution(cmp, varName, from, to) {
    var target = sub(cmp.l, cmp.r);
    var fn = functionOf(target, varName);
    var polynomial = isPolynomial(target);
    var lo = from === null ? (polynomial ? -100 : -10) : from;
    var hi = to === null ? (polynomial ? 100 : 10) : to;
    if (!(hi > lo)) throw new Error("solve: конец диапазона должен быть больше начала");

    var roots = inequalityRoots(fn, lo, hi);
    var strict = cmp.op === ">" || cmp.op === "<";
    var tolerance = 1e-7;
    var cells = [];

    if (polynomial) {
      if (roots.length === 0) {
        var probeValue = tryNumber(fn, 0);
        if (probeValue === 0) probeValue = tryNumber(fn, 1);
        if (satisfiesInequality(cmp.op, probeValue)) {
          cells.push({ lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false });
        }
      } else {
        for (var i = 0; i <= roots.length; i += 1) {
          var cellLo = i === 0 ? -Infinity : roots[i - 1];
          var cellHi = i === roots.length ? Infinity : roots[i];
          var probe = i === 0
            ? roots[0] - 1
            : i === roots.length ? roots[roots.length - 1] + 1 : (roots[i - 1] + roots[i]) / 2;
          if (satisfiesInequality(cmp.op, tryNumber(fn, probe))) {
            cells.push({ lo: cellLo, hi: cellHi, loClosed: false, hiClosed: false });
          }
        }
      }
    } else {
      var cuts = [lo].concat(roots).concat([hi]);
      for (var k = 0; k + 1 < cuts.length; k += 1) {
        var a = cuts[k];
        var b = cuts[k + 1];
        if (!(b > a)) continue;
        if (!satisfiesInequality(cmp.op, tryNumber(fn, (a + b) / 2))) continue;
        var loClosed = !strict && Math.abs(tryNumber(fn, a)) <= tolerance;
        var hiClosed = !strict && Math.abs(tryNumber(fn, b)) <= tolerance;
        cells.push({ lo: a, hi: b, loClosed: loClosed, hiClosed: hiClosed });
      }
    }

    if (!strict) {
      roots.forEach(function (root) {
        if (Math.abs(tryNumber(fn, root)) > tolerance) return;
        var left = null;
        var right = null;
        cells.forEach(function (cell) {
          if (cell.hi === root) left = cell;
          if (cell.lo === root) right = cell;
        });
        if (left !== null) left.hiClosed = true;
        if (right !== null) right.loClosed = true;
        if (left === null && right === null) {
          cells.push({ lo: root, hi: root, loClosed: true, hiClosed: true });
        }
      });
    }

    cells.sort(function (p, q) {
      return p.lo - q.lo;
    });
    var merged = [];
    cells.forEach(function (cell) {
      var last = merged[merged.length - 1];
      if (last !== void 0 && last.hi === cell.lo && (last.hiClosed || cell.loClosed)) {
        last.hi = cell.hi;
        last.hiClosed = cell.hiClosed;
      } else {
        merged.push({ lo: cell.lo, hi: cell.hi, loClosed: cell.loClosed, hiClosed: cell.hiClosed });
      }
    });

    // Убираем численные «щели» у границ (ширина меньше 1e-4), но не точки.
    var clean = merged.filter(function (interval) {
      if (interval.lo === -Infinity || interval.hi === Infinity) return true;
      if (interval.hi <= interval.lo) return true;
      return interval.hi - interval.lo >= 1e-4;
    });

    return { name: varName, intervals: clean };
  }

  // ---------------------------------------------------------- статистика
  function numbersOf(args, vars, where) {
    var values = args.map(function (arg) {
      return evaluate(arg, vars);
    });
    if (values.length === 1 && Array.isArray(values[0])) values = values[0];
    values.forEach(function (value) {
      if (typeof value !== "number" || !isFinite(value)) throw new Error(where + ": нужны числа");
    });
    return values;
  }

  function statistic(name, args, vars) {
    var values = numbersOf(args, vars, name);
    if (values.length === 0) throw new Error(name + ": пустые данные");
    var total = values.reduce(function (acc, value) { return acc + value; }, 0);
    var mean = total / values.length;

    if (name === "sum") return total;
    if (name === "mean") return mean;
    if (name === "median") {
      var sorted = values.slice().sort(function (p, q) { return p - q; });
      var middle = Math.floor(sorted.length / 2);
      return sorted.length % 2 === 1 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
    }
    var variance = values.reduce(function (acc, value) {
      return acc + (value - mean) * (value - mean);
    }, 0) / values.length;
    if (name === "var") return variance;
    if (name === "std") return Math.sqrt(variance);
    throw new Error("неизвестная статистика: " + name);
  }

  /** Линейная регрессия y = a·x + b или коэффициент корреляции. */
  function fit(name, args, vars) {
    var values = args.map(function (arg) {
      return evaluate(arg, vars);
    });
    if (values.length !== 2 || !Array.isArray(values[0]) || !Array.isArray(values[1])) {
      throw new Error(name + ": нужны два вектора, например linfit([1,2,3], [2,4,7])");
    }
    var xs = values[0];
    var ys = values[1];
    if (xs.length !== ys.length || xs.length < 2) throw new Error(name + ": векторы разной длины или слишком короткие");
    var n = xs.length;
    var meanX = xs.reduce(function (acc, value) { return acc + value; }, 0) / n;
    var meanY = ys.reduce(function (acc, value) { return acc + value; }, 0) / n;
    var sxx = 0;
    var sxy = 0;
    var syy = 0;
    for (var i = 0; i < n; i += 1) {
      sxx += (xs[i] - meanX) * (xs[i] - meanX);
      sxy += (xs[i] - meanX) * (ys[i] - meanY);
      syy += (ys[i] - meanY) * (ys[i] - meanY);
    }
    if (sxx === 0) throw new Error(name + ": все x одинаковые");
    var slope = sxy / sxx;
    var intercept = meanY - slope * meanX;
    var ssRes = 0;
    for (var j = 0; j < n; j += 1) {
      var predicted = slope * xs[j] + intercept;
      ssRes += (ys[j] - predicted) * (ys[j] - predicted);
    }
    var r2 = syy === 0 ? 1 : 1 - ssRes / syy;
    if (name === "corr") return slope >= 0 ? Math.sqrt(Math.max(0, r2)) : -Math.sqrt(Math.max(0, r2));
    return { fit: { slope: slope, intercept: intercept, r2: r2 } };
  }

  // ------------------------------------------------------------- матрицы
  function asMatrix(value, where) {
    if (!Array.isArray(value) || value.length === 0 || !Array.isArray(value[0])) {
      throw new Error(where + ": нужна матрица вида [[a, b], [c, d]]");
    }
    var width = value[0].length;
    value.forEach(function (row) {
      if (row.length !== width) throw new Error(where + ": строки разной длины");
    });
    return value;
  }

  function requireSquare(matrix, where) {
    if (matrix.length !== matrix[0].length) throw new Error(where + ": матрица должна быть квадратной");
    return matrix;
  }

  /** Определитель методом Гаусса с выбором главного элемента. */
  function determinant(matrix) {
    var n = matrix.length;
    var a = matrix.map(function (row) {
      return row.slice();
    });
    var result = 1;
    for (var col = 0; col < n; col += 1) {
      var pivot = col;
      for (var row = col + 1; row < n; row += 1) {
        if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
      }
      if (Math.abs(a[pivot][col]) < 1e-12) return 0;
      if (pivot !== col) {
        var swap = a[pivot];
        a[pivot] = a[col];
        a[col] = swap;
        result = -result;
      }
      result *= a[col][col];
      for (var r = col + 1; r < n; r += 1) {
        var factor = a[r][col] / a[col][col];
        for (var c = col; c < n; c += 1) a[r][c] -= factor * a[col][c];
      }
    }
    return result;
  }

  function inverse(matrix) {
    var n = matrix.length;
    var a = matrix.map(function (row, index) {
      return row.concat(
        row.map(function (_, j) {
          return j === index ? 1 : 0;
        }),
      );
    });
    for (var col = 0; col < n; col += 1) {
      var pivot = col;
      for (var row = col + 1; row < n; row += 1) {
        if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
      }
      if (Math.abs(a[pivot][col]) < 1e-12) throw new Error("inv: матрица вырождена");
      var swap = a[pivot];
      a[pivot] = a[col];
      a[col] = swap;
      var divisor = a[col][col];
      for (var c = 0; c < 2 * n; c += 1) a[col][c] /= divisor;
      for (var r = 0; r < n; r += 1) {
        if (r === col) continue;
        var factor = a[r][col];
        for (var c2 = 0; c2 < 2 * n; c2 += 1) a[r][c2] -= factor * a[col][c2];
      }
    }
    return a.map(function (row) {
      return row.slice(n);
    });
  }

  function transpose(matrix) {
    return matrix[0].map(function (_, col) {
      return matrix.map(function (row) {
        return row[col];
      });
    });
  }

  function trace(matrix) {
    var sum = 0;
    for (var i = 0; i < matrix.length; i += 1) sum += matrix[i][i];
    return sum;
  }

  function eigenvalues2x2(matrix) {
    var a = matrix[0][0];
    var b = matrix[0][1];
    var c = matrix[1][0];
    var d = matrix[1][1];
    var tr = a + d;
    var det = a * d - b * c;
    var discriminant = tr * tr - 4 * det;
    if (discriminant < -1e-12) {
      var real = tr / 2;
      var imaginary = Math.sqrt(-discriminant) / 2;
      return [{ re: real, im: imaginary }, { re: real, im: -imaginary }];
    }
    var root = Math.sqrt(Math.max(0, discriminant));
    return [(tr - root) / 2, (tr + root) / 2];
  }

  function solveLinear(system, rhs) {
    var n = system.length;
    var a = system.map(function (row) {
      return row.slice();
    });
    var b = rhs.slice();
    for (var col = 0; col < n; col += 1) {
      var pivot = col;
      for (var row = col + 1; row < n; row += 1) {
        if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
      }
      if (Math.abs(a[pivot][col]) < 1e-12) throw new Error("linsolve: система вырождена");
      var swap = a[pivot];
      a[pivot] = a[col];
      a[col] = swap;
      var swapB = b[pivot];
      b[pivot] = b[col];
      b[col] = swapB;
      for (var r = col + 1; r < n; r += 1) {
        var factor = a[r][col] / a[col][col];
        for (var c = col; c < n; c += 1) a[r][c] -= factor * a[col][c];
        b[r] -= factor * b[col];
      }
    }
    var x = new Array(n);
    for (var i = n - 1; i >= 0; i -= 1) {
      var sum = b[i];
      for (var j = i + 1; j < n; j += 1) sum -= a[i][j] * x[j];
      x[i] = sum / a[i][i];
    }
    return x;
  }

  function matrixOperation(name, args, vars) {
    if (name === "linsolve") {
      if (args.length !== 2) throw new Error("linsolve(A, b)");
      var system = requireSquare(asMatrix(evaluate(args[0], vars), "linsolve"), "linsolve");
      var rhs = evaluate(args[1], vars);
      if (!Array.isArray(rhs) || Array.isArray(rhs[0])) throw new Error("linsolve: b должен быть вектором");
      if (rhs.length !== system.length) throw new Error("linsolve: размеры A и b не совпадают");
      return { solution: solveLinear(system, rhs) };
    }

    var matrix = asMatrix(evaluate(args[0], vars), name);
    if (name === "det") return determinant(requireSquare(matrix, "det"));
    if (name === "inv") return inverse(requireSquare(matrix, "inv"));
    if (name === "trace") return trace(requireSquare(matrix, "trace"));
    if (name === "transpose") return transpose(matrix);
    if (name === "eig") {
      requireSquare(matrix, "eig");
      if (matrix.length !== 2) throw new Error("eig: поддерживаются матрицы 2×2");
      return { eigen: eigenvalues2x2(matrix) };
    }
    throw new Error("неизвестная матричная операция: " + name);
  }

  // -------------------------------------------------------------- LaTeX
  function formatNumber(value) {
    if (!isFinite(value)) return String(value);
    if (value === 0) return "0";
    var magnitude = Math.abs(value);
    if (magnitude >= 1e-4 && magnitude < 1e6) {
      var rounded = Number(value.toPrecision(10));
      return String(rounded);
    }
    return value.toExponential(6).replace(/e([+-])(\d)$/, "e$10$2");
  }

  function toLatex(node, parentPrecedence) {
    parentPrecedence = parentPrecedence || 0;
    switch (node.type) {
      case "num":
        return formatNumber(node.value);
      case "const":
        return CONSTANT_TEX[node.name] || node.name;
      case "var":
        return Object.prototype.hasOwnProperty.call(GREEK_TEX, node.name) ? GREEK_TEX[node.name] : node.name;
      case "eq":
        return toLatex(node.l, 1) + " = " + toLatex(node.r, 1);
      case "un":
        return "-" + toLatex(node.a, 3);
      case "call": {
        var arg = node.args
          .map(function (item) {
            return toLatex(item, 0);
          })
          .join(", ");
        var known = { sqrt: "\\sqrt", abs: "\\left|", ln: "\\ln", log: "\\ln", exp: "\\exp" };
        if (node.name === "sqrt") return "\\sqrt{" + toLatex(node.args[0], 0) + "}";
        if (node.name === "abs") return "\\left|" + toLatex(node.args[0], 0) + "\\right|";
        if (node.name === "factorial") return toLatex(node.args[0], 3) + "!";
        if (known[node.name] !== void 0 && node.args.length === 1) {
          return known[node.name] + "\\left(" + arg + "\\right)";
        }
        if (node.args.length === 1) {
          return "\\" + (node.name === "ln" ? "ln" : node.name) + "\\left(" + arg + "\\right)";
        }
        return "\\operatorname{" + node.name + "}\\left(" + arg + "\\right)";
      }
      case "bin": {
        var precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2, "^": 3 }[node.op] || 0;
        var precedenceOf = function (child) {
          if (child.type === "bin") return { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2, "^": 3 }[child.op] || 0;
          if (child.type === "un") return 3;
          return 4; // атомы (число, имя, вызов, константа) связываются крепче любой операции
        };
        var wrap = function (child, side) {
          var text = toLatex(child, precedence);
          var childPrecedence = precedenceOf(child);
          if (childPrecedence < precedence) text = "\\left(" + text + "\\right)";
          if (childPrecedence === precedence && side === "right" && (node.op === "-" || node.op === "/")) {
            text = "\\left(" + text + "\\right)";
          }
          return text;
        };
        if (node.op === "/") return "\\frac{" + toLatex(node.l, 0) + "}{" + toLatex(node.r, 0) + "}";
        if (node.op === "+" && node.r.type === "un" && node.r.op === "-") {
          return wrap(node.l, "left") + " - " + toLatex(node.r.a, 0);
        }
        if (node.op === "-" && node.r.type === "un" && node.r.op === "-") {
          return wrap(node.l, "left") + " + " + toLatex(node.r.a, 0);
        }
        if (node.op === "*") {
          // «3x²» читается лучше, чем «3 \cdot x²»; между выражениями — \cdot.
          if (node.l.type === "num") return wrap(node.l, "left") + wrap(node.r, "right");
          return wrap(node.l, "left") + " \\cdot " + wrap(node.r, "right");
        }
        if (node.op === "^") return wrap(node.l, "left") + "^{" + toLatex(node.r, 0) + "}";
        if (node.op === "%") return wrap(node.l, "left") + " \\bmod " + wrap(node.r, "right");
        return wrap(node.l, "left") + " " + node.op + " " + wrap(node.r, "right");
      }
      default:
        return "?";
    }
  }

  // ---------------------------------------------------------- численные методы
  function integrateNumeric(fn, a, b) {
    var sign = 1;
    if (b < a) {
      var swap = a;
      a = b;
      b = swap;
      sign = -1;
    }
    var intervals = 2000;
    var h = (b - a) / intervals;
    var sum = fn(a) + fn(b);
    for (var i = 1; i < intervals; i += 1) {
      sum += fn(a + i * h) * (i % 2 === 0 ? 2 : 4);
    }
    return (sign * sum * h) / 3;
  }

  function solveNumeric(fn, from, to) {
    var steps = 4000;
    var h = (to - from) / steps;
    var roots = [];
    var previousX = from;
    var previousY = fn(from);

    for (var i = 1; i <= steps; i += 1) {
      var x = from + i * h;
      var y = fn(x);
      if (previousY === 0) pushRoot(roots, previousX);
      if (previousY * y < 0) {
        pushRoot(roots, bisect(fn, previousX, x));
      }
      previousX = x;
      previousY = y;
    }
    if (previousY === 0) pushRoot(roots, previousX);
    return roots.sort(function (p, q) {
      return p - q;
    });
  }

  function pushRoot(roots, value) {
    var rounded = Number(value.toPrecision(10));
    for (var i = 0; i < roots.length; i += 1) {
      if (Math.abs(roots[i] - rounded) < 1e-6 * (1 + Math.abs(rounded))) return;
    }
    if (roots.length < 8) roots.push(rounded);
  }

  function bisect(fn, a, b) {
    var fa = fn(a);
    for (var i = 0; i < 80; i += 1) {
      var mid = (a + b) / 2;
      var fm = fn(mid);
      if (fa * fm <= 0) {
        b = mid;
      } else {
        a = mid;
        fa = fm;
      }
    }
    return (a + b) / 2;
  }

  function extremumNumeric(fn, a, b, wantMax) {
    var samples = 2000;
    var bestX = a;
    var bestY = fn(a);
    for (var i = 1; i <= samples; i += 1) {
      var x = a + ((b - a) * i) / samples;
      var y = fn(x);
      if (wantMax ? y > bestY : y < bestY) {
        bestX = x;
        bestY = y;
      }
    }
    // уточнение золотым сечением вокруг лучшей точки выборки
    var step = (b - a) / samples;
    var lo = Math.max(a, bestX - 2 * step);
    var hi = Math.min(b, bestX + 2 * step);
    var ratio = (Math.sqrt(5) - 1) / 2;
    var x1 = hi - ratio * (hi - lo);
    var x2 = lo + ratio * (hi - lo);
    var f1 = fn(x1);
    var f2 = fn(x2);
    for (var k = 0; k < 100; k += 1) {
      if (wantMax ? f1 < f2 : f1 > f2) {
        lo = x1;
        x1 = x2;
        f1 = f2;
        x2 = lo + ratio * (hi - lo);
        f2 = fn(x2);
      } else {
        hi = x2;
        x2 = x1;
        f2 = f1;
        x1 = hi - ratio * (hi - lo);
        f1 = fn(x1);
      }
    }
    var at = (lo + hi) / 2;
    return { at: at, value: fn(at) };
  }

  // --------------------------------------------------------------- единицы
  /**
   * Размерности: M — масса, L — длина, T — время, TH — температура,
   * N — количество вещества, I — ток.
   */
  function dimEqual(a, b) {
    var keys = Object.keys(a).concat(Object.keys(b));
    for (var i = 0; i < keys.length; i += 1) {
      if ((a[keys[i]] || 0) !== (b[keys[i]] || 0)) return false;
    }
    return true;
  }

  function dimAdd(a, b, sign) {
    var out = {};
    Object.keys(a).forEach(function (key) {
      out[key] = a[key];
    });
    Object.keys(b).forEach(function (key) {
      out[key] = (out[key] || 0) + sign * b[key];
    });
    Object.keys(out).forEach(function (key) {
      if (out[key] === 0) delete out[key];
    });
    return out;
  }

  function dimScale(a, factor) {
    var out = {};
    Object.keys(a).forEach(function (key) {
      if (a[key] * factor !== 0) out[key] = a[key] * factor;
    });
    return out;
  }

  function dimText(a) {
    var names = { M: "масса", L: "длина", T: "время", TH: "температура", N: "количество", I: "ток" };
    var keys = Object.keys(a).filter(function (key) {
      return a[key] !== 0;
    });
    if (keys.length === 0) return "безразмерная";
    return keys
      .map(function (key) {
        return (names[key] || key) + "^" + a[key];
      })
      .join("·");
  }

  /** Единицы СИ и их десятичные кратные: имя → множитель к СИ и размерность. */
  var UNITS = {};
  function unit(name, factor, dim) {
    UNITS[name] = { factor: factor, dim: dim };
  }

  var U_L = { L: 1 };
  var U_T = { T: 1 };
  var U_M = { M: 1 };
  var U_TH = { TH: 1 };
  var U_N = { N: 1 };
  var U_I = { I: 1 };
  var U_ENERGY = { M: 1, L: 2, T: -2 };
  var U_FORCE = { M: 1, L: 1, T: -2 };
  var U_PRESSURE = { M: 1, L: -1, T: -2 };
  var U_POWER = { M: 1, L: 2, T: -3 };
  var U_VOLT = { M: 1, L: 2, T: -3, I: -1 };
  var U_FREQ = { T: -1 };

  unit("m", 1, U_L);
  unit("cm", 1e-2, U_L);
  unit("mm", 1e-3, U_L);
  unit("um", 1e-6, U_L);
  unit("nm", 1e-9, U_L);
  unit("pm", 1e-12, U_L);
  unit("fm", 1e-15, U_L);
  unit("km", 1e3, U_L);
  unit("Å", 1e-10, U_L);
  unit("angstrom", 1e-10, U_L);

  unit("s", 1, U_T);
  unit("ms", 1e-3, U_T);
  unit("us", 1e-6, U_T);
  unit("ns", 1e-9, U_T);
  unit("ps", 1e-12, U_T);
  unit("fs", 1e-15, U_T);
  unit("min", 60, U_T);
  unit("h", 3600, U_T);
  unit("hour", 3600, U_T);

  unit("kg", 1, U_M);
  unit("g", 1e-3, U_M);
  unit("mg", 1e-6, U_M);
  unit("ug", 1e-9, U_M);
  unit("t", 1e3, U_M);

  unit("K", 1, U_TH);
  unit("mK", 1e-3, U_TH);

  unit("mol", 1, U_N);
  unit("mmol", 1e-3, U_N);
  unit("umol", 1e-6, U_N);

  unit("Hz", 1, U_FREQ);
  unit("kHz", 1e3, U_FREQ);
  unit("MHz", 1e6, U_FREQ);
  unit("GHz", 1e9, U_FREQ);
  unit("THz", 1e12, U_FREQ);

  unit("J", 1, U_ENERGY);
  unit("kJ", 1e3, U_ENERGY);
  unit("MJ", 1e6, U_ENERGY);
  unit("eV", 1.602176634e-19, U_ENERGY);
  unit("meV", 1.602176634e-22, U_ENERGY);
  unit("keV", 1.602176634e-16, U_ENERGY);
  unit("MeV", 1.602176634e-13, U_ENERGY);
  unit("GeV", 1.602176634e-10, U_ENERGY);
  unit("cal", 4.184, U_ENERGY);
  unit("kcal", 4184, U_ENERGY);

  unit("N", 1, U_FORCE);
  unit("kN", 1e3, U_FORCE);
  unit("mN", 1e-3, U_FORCE);

  unit("Pa", 1, U_PRESSURE);
  unit("kPa", 1e3, U_PRESSURE);
  unit("MPa", 1e6, U_PRESSURE);
  unit("GPa", 1e9, U_PRESSURE);
  unit("bar", 1e5, U_PRESSURE);
  unit("mbar", 1e2, U_PRESSURE);
  unit("atm", 101325, U_PRESSURE);
  unit("Torr", 101325 / 760, U_PRESSURE);

  unit("W", 1, U_POWER);
  unit("kW", 1e3, U_POWER);
  unit("MW", 1e6, U_POWER);
  unit("mW", 1e-3, U_POWER);

  unit("A", 1, U_I);
  unit("mA", 1e-3, U_I);
  unit("uA", 1e-6, U_I);
  unit("V", 1, U_VOLT);
  unit("mV", 1e-3, U_VOLT);
  unit("kV", 1e3, U_VOLT);
  unit("T", 1, { M: 1, T: -2, I: -1 });
  unit("mT", 1e-3, { M: 1, T: -2, I: -1 });

  unit("L", 1e-3, { L: 3 });
  unit("mL", 1e-6, { L: 3 });
  unit("rad", 1, {});
  unit("deg", Math.PI / 180, {});

  /** Размерности физических постоянных из CONSTANTS. */
  var CONST_DIM = {
    h: { M: 1, L: 2, T: -1 },
    hbar: { M: 1, L: 2, T: -1 },
    c: { L: 1, T: -1 },
    kB: { M: 1, L: 2, T: -2, TH: -1 },
    NA: { N: -1 },
    R: { M: 1, L: 2, T: -2, TH: -1, N: -1 },
    me: { M: 1 },
    mp: { M: 1 },
  };

  /**
   * Вычислить выражение с единицами: значение в СИ и размерность.
   */
  function evalUnits(node, scope) {
    switch (node.type) {
      case "num":
        return { value: node.value, dim: {} };
      case "const":
        if (isComplex(CONSTANTS[node.name])) {
          throw new Error("комплексные числа не поддерживаются вместе с единицами");
        }
        return { value: CONSTANTS[node.name], dim: Object.assign({}, CONST_DIM[node.name] || {}) };
      case "var":
        if (scope !== void 0 && Object.prototype.hasOwnProperty.call(scope, node.name)) {
          return { value: scope[node.name], dim: {} };
        }
        if (UNITS[node.name] !== void 0) return { value: UNITS[node.name].factor, dim: Object.assign({}, UNITS[node.name].dim) };
        throw new Error("неизвестная единица или переменная: " + node.name);
      case "un": {
        var inner = evalUnits(node.a, scope);
        return node.op === "-" ? { value: -inner.value, dim: inner.dim } : inner;
      }
      case "bin": {
        var left = evalUnits(node.l, scope);
        var right = evalUnits(node.r, scope);
        if (node.op === "+" || node.op === "-") {
          if (!dimEqual(left.dim, right.dim)) {
            throw new Error("нельзя сложить " + dimText(left.dim) + " и " + dimText(right.dim));
          }
          return { value: node.op === "+" ? left.value + right.value : left.value - right.value, dim: left.dim };
        }
        if (node.op === "*") return { value: left.value * right.value, dim: dimAdd(left.dim, right.dim, 1) };
        if (node.op === "/") return { value: left.value / right.value, dim: dimAdd(left.dim, right.dim, -1) };
        if (node.op === "^") {
          if (Object.keys(right.dim).length !== 0) throw new Error("показатель степени должен быть безразмерным");
          if (Object.keys(left.dim).length !== 0) {
            if (Math.abs(right.value - Math.round(right.value)) > 1e-9) {
              throw new Error("степень размерной величины должна быть целой");
            }
            return { value: Math.pow(left.value, right.value), dim: dimScale(left.dim, Math.round(right.value)) };
          }
          return { value: Math.pow(left.value, right.value), dim: {} };
        }
        throw new Error("операция " + node.op + " не поддерживается с единицами");
      }
      case "call": {
        var args = node.args.map(function (arg) {
          return evalUnits(arg, scope);
        });
        args.forEach(function (arg) {
          if (Object.keys(arg.dim).length !== 0) {
            throw new Error("функция " + node.name + ": аргумент должен быть безразмерным");
          }
        });
        var fn = FUNCS[node.name];
        if (fn === void 0) throw new Error("неизвестная функция: " + node.name);
        return { value: fn.apply(null, args.map(function (arg) { return arg.value; })), dim: {} };
      }
      case "matrix":
      case "vector":
        throw new Error("матрицы и векторы не поддерживаются с единицами");
      default:
        throw new Error("не умею работать с размерностями в этом выражении");
    }
  }

  /** Экранировать текст для `\text{…}` в LaTeX. */
  function escapeLatexText(text) {
    return String(text).replace(/[\\{}%$#&_^~]/g, function (ch) {
      return "\\" + ch;
    });
  }

  /** Найти верхнеуровневую стрелку конверсии `->` или ` to `. */
  function splitArrow(text) {
    var depth = 0;
    for (var i = 0; i < text.length; i += 1) {
      var ch = text[i];
      if (ch === "(") depth += 1;
      else if (ch === ")") depth -= 1;
      else if (depth === 0) {
        if (text.slice(i, i + 2) === "->") return [text.slice(0, i), text.slice(i + 2)];
        if (text.slice(i, i + 4) === " to " && i > 0) return [text.slice(0, i), text.slice(i + 4)];
      }
    }
    return null;
  }

  /** Конверсия единиц: `5 eV -> J`. */
  function computeConversion(valueText, unitText) {
    try {
      var quantity = evalUnits(parse(valueText), {});
      var target = evalUnits(parse(unitText), {});
      if (!dimEqual(quantity.dim, target.dim)) {
        throw new Error("несовместимые размерности: " + dimText(quantity.dim) + " и " + dimText(target.dim));
      }
      var value = quantity.value / target.value;
      var shown = formatNumber(Number(value.toPrecision(6)));
      var label = String(unitText).trim();
      return {
        ok: true,
        latex: shown + "\\ \\text{" + escapeLatexText(label) + "}",
        text: shown + " " + label,
      };
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  // --------------------------------------------------------------- графики
  /**
   * Построить SVG-график функции: `plot(sin(x)/x, x, 0, 10)`.
   *
   * @param body - текст внутри plot(...) или после `#plot`.
   * @returns `{ ok: true, svg, text }` либо `{ ok: false, reason }`.
   */
  /**
   * Собрать SVG-график из точек [[x, y], ...].
   *
   * @param samples - точки выборки (могут содержать NaN — они режут кривую).
   * @param a - начало диапазона по x.
   * @param b - конец диапазона по x.
   * @returns `{ ok: true, svg, text }` либо `{ ok: false, reason }`.
   */
  /** Пунктиры для нескольких кривых на одном графике. */
  var CHART_DASHES = ["", "6 4", "2 3", "8 3 2 3", "1 2"];

  /** Экранировать текст для SVG. */
  function escapeXml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Собрать SVG-график из нескольких серий.
   *
   * @param series - `[{ label, points }]`, точки `[x, y]` (NaN режет кривую).
   * @param a - начало диапазона по x.
   * @param b - конец диапазона по x.
   * @returns `{ ok: true, svg, text }` либо `{ ok: false, reason }`.
   */
  function chartFromSeries(series, a, b) {
    try {
      var allValues = [];
      series.forEach(function (item) {
        item.points.forEach(function (point) {
          if (isFinite(point[1])) allValues.push(point[1]);
        });
      });
      if (allValues.length < 2) throw new Error("функция нигде не определена");

      var yMin = Math.min.apply(null, allValues);
      var yMax = Math.max.apply(null, allValues);
      if (yMin === yMax) {
        yMin -= 1;
        yMax += 1;
      }
      var pad = (yMax - yMin) * 0.08;
      yMin -= pad;
      yMax += pad;

      var W = 340;
      var H = 200;
      var left = 44;
      var right = 10;
      var top = 12;
      var bottom = 26;

      function sx(x) {
        return left + ((x - a) / (b - a)) * (W - left - right);
      }
      function sy(y) {
        return top + ((yMax - y) / (yMax - yMin)) * (H - top - bottom);
      }
      function f(value) {
        return Number(value.toPrecision(5));
      }

      var jumpLimit = (yMax - yMin) * 0.6;

      var grid = "";
      for (var g = 0; g <= 4; g += 1) {
        var gx = left + ((W - left - right) * g) / 4;
        var gy = top + ((H - top - bottom) * g) / 4;
        grid += '<line x1="' + f(gx) + '" y1="' + top + '" x2="' + f(gx) + '" y2="' +
          (H - bottom) + '" stroke="currentColor" stroke-opacity="0.12"/>';
        grid += '<line x1="' + left + '" y1="' + f(gy) + '" x2="' + (W - right) + '" y2="' +
          f(gy) + '" stroke="currentColor" stroke-opacity="0.12"/>';
      }

      var axes = "";
      if (yMin <= 0 && yMax >= 0) {
        axes += '<line x1="' + left + '" y1="' + f(sy(0)) + '" x2="' + (W - right) + '" y2="' +
          f(sy(0)) + '" stroke="currentColor" stroke-opacity="0.5"/>';
      }
      if (a <= 0 && b >= 0) {
        axes += '<line x1="' + f(sx(0)) + '" y1="' + top + '" x2="' + f(sx(0)) + '" y2="' +
          (H - bottom) + '" stroke="currentColor" stroke-opacity="0.5"/>';
      }

      var paths = series
        .map(function (item, index) {
          var dash = CHART_DASHES[index % CHART_DASHES.length];
          var segments = [];
          var current = [];
          var previousY = null;
          item.points.forEach(function (point) {
            if (!isFinite(point[1])) {
              if (current.length > 1) segments.push(current);
              current = [];
              previousY = null;
              return;
            }
            if (previousY !== null && Math.abs(point[1] - previousY) > jumpLimit) {
              if (current.length > 1) segments.push(current);
              current = [];
            }
            current.push([sx(point[0]), sy(point[1])]);
            previousY = point[1];
          });
          if (current.length > 1) segments.push(current);
          return segments
            .map(function (segment) {
              return (
                '<path d="' +
                segment
                  .map(function (point, i) {
                    return (i === 0 ? "M" : "L") + f(point[0]) + " " + f(point[1]);
                  })
                  .join(" ") +
                '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"' +
                (dash === "" ? "" : ' stroke-dasharray="' + dash + '"') + "/>"
              );
            })
            .join("");
        })
        .join("");

      var labels =
        '<text x="' + left + '" y="' + (H - 8) + '" font-size="10" fill="currentColor" opacity="0.7">' +
        f(a) + '</text>' +
        '<text x="' + (W - right) + '" y="' + (H - 8) + '" font-size="10" fill="currentColor" ' +
        'opacity="0.7" text-anchor="end">' + f(b) + '</text>' +
        '<text x="' + (left - 6) + '" y="' + (top + 10) + '" font-size="10" fill="currentColor" ' +
        'opacity="0.7" text-anchor="end">' + f(yMax) + '</text>' +
        '<text x="' + (left - 6) + '" y="' + (H - bottom) + '" font-size="10" fill="currentColor" ' +
        'opacity="0.7" text-anchor="end">' + f(yMin) + '</text>';

      var legend = "";
      if (series.length > 1) {
        legend = series
          .map(function (item, index) {
            var y = top + 8 + index * 12;
            var dash = CHART_DASHES[index % CHART_DASHES.length];
            return (
              '<line x1="' + (left + 6) + '" y1="' + y + '" x2="' + (left + 22) + '" y2="' + y +
              '" stroke="currentColor" stroke-width="1.8"' +
              (dash === "" ? "" : ' stroke-dasharray="' + dash + '"') + "/>" +
              '<text x="' + (left + 26) + '" y="' + (y + 3) + '" font-size="9" fill="currentColor" opacity="0.8">' +
              escapeXml(item.label) + "</text>"
            );
          })
          .join("");
      }

      var svg =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="' + W +
        '" height="' + H + '" role="img" aria-label="plot">' + grid + axes + paths + labels + legend + "</svg>";

      return {
        ok: true,
        svg: svg,
        text: "min = " + formatNumber(Number(Math.min.apply(null, allValues).toPrecision(6))) +
          ", max = " + formatNumber(Number(Math.max.apply(null, allValues).toPrecision(6))),
      };
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  /** Собрать SVG-график из точек [[x, y], ...]. */
  function chartFromPoints(samples, a, b) {
    return chartFromSeries([{ label: "y", points: samples }], a, b);
  }

  /** 3D-поверхность z = f(x, y) каркасом в изометрической проекции. */
  function computePlot3(body) {
    try {
      var parts = splitCommas(body);
      if (parts.length !== 7) throw new Error("plot3: нужно «выражение, x, y, xmin, xmax, ymin, ymax»");
      var exprAst = parse(parts[0]);
      var xName = parts[1].trim();
      var yName = parts[2].trim();
      if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(xName) || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(yName)) {
        throw new Error("plot3: имена осей должны быть идентификаторами");
      }
      var xMin = evaluate(parse(parts[3]), {});
      var xMax = evaluate(parse(parts[4]), {});
      var yMin = evaluate(parse(parts[5]), {});
      var yMax = evaluate(parse(parts[6]), {});
      if (!(xMax > xMin) || !(yMax > yMin)) throw new Error("plot3: пределы должны быть возрастающими");

      var N = 18;
      var grid = [];
      var zValues = [];
      for (var i = 0; i <= N; i += 1) {
        var row = [];
        var x = xMin + ((xMax - xMin) * i) / N;
        for (var j = 0; j <= N; j += 1) {
          var y = yMin + ((yMax - yMin) * j) / N;
          var z = NaN;
          try {
            var scope = {};
            scope[xName] = x;
            scope[yName] = y;
            z = evaluate(exprAst, scope);
          } catch (error) {
            z = NaN;
          }
          if (isFinite(z)) zValues.push(z);
          row.push({ x: x, y: y, z: z });
        }
        grid.push(row);
      }
      if (zValues.length < 4) throw new Error("plot3: функция нигде не определена");
      var zMin = Math.min.apply(null, zValues);
      var zMax = Math.max.apply(null, zValues);
      if (zMin === zMax) {
        zMin -= 1;
        zMax += 1;
      }

      var sizeX = xMax - xMin;
      var sizeY = yMax - yMin;
      var scaleXY = Math.max(sizeX, sizeY);
      var zRange = zMax - zMin;
      function project(point) {
        var ux = (point.x - (xMin + xMax) / 2) / scaleXY;
        var uy = (point.y - (yMin + yMax) / 2) / scaleXY;
        var uz = (point.z - (zMin + zMax) / 2) / (zRange || 1);
        return { sx: (ux - uy) * 0.866, sy: (ux + uy) * 0.5 - uz * 0.6 };
      }

      var projected = grid.map(function (row) {
        return row.map(function (point) {
          return isFinite(point.z) ? project(point) : null;
        });
      });
      var xs = [];
      var ys = [];
      projected.forEach(function (row) {
        row.forEach(function (point) {
          if (point !== null) {
            xs.push(point.sx);
            ys.push(point.sy);
          }
        });
      });
      var minSx = Math.min.apply(null, xs);
      var maxSx = Math.max.apply(null, xs);
      var minSy = Math.min.apply(null, ys);
      var maxSy = Math.max.apply(null, ys);
      var W = 360;
      var H = 260;
      var pad = 18;
      var scale = Math.min(
        (W - 2 * pad) / (maxSx - minSx || 1),
        (H - 2 * pad) / (maxSy - minSy || 1),
      );
      var offsetX = pad + ((W - 2 * pad) - (maxSx - minSx) * scale) / 2;
      var offsetY = pad + ((H - 2 * pad) - (maxSy - minSy) * scale) / 2;
      function mapX(value) {
        return offsetX + (value - minSx) * scale;
      }
      function mapY(value) {
        return offsetY + (value - minSy) * scale;
      }

      var paths = [];
      function polyline(points) {
        var current = [];
        points.forEach(function (point) {
          if (point === null) {
            if (current.length > 1) paths.push(current);
            current = [];
            return;
          }
          current.push([mapX(point.sx), mapY(point.sy)]);
        });
        if (current.length > 1) paths.push(current);
      }
      for (var r = 0; r <= N; r += 1) polyline(projected[r]);
      for (var c = 0; c <= N; c += 1) {
        polyline(projected.map(function (row) {
          return row[c];
        }));
      }

      var lines = paths.map(function (segment) {
        return '<path d="' + segment.map(function (point, index) {
          return (index === 0 ? "M" : "L") + point[0].toFixed(1) + " " + point[1].toFixed(1);
        }).join(" ") + '" fill="none" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.55"/>';
      }).join("");

      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="' + W +
        '" height="' + H + '" role="img" aria-label="surface">' + lines + "</svg>";

      return {
        ok: true,
        svg: svg,
        text: "z: min = " + formatNumber(Number(zMin.toPrecision(6))) +
          ", max = " + formatNumber(Number(zMax.toPrecision(6))) +
          ", " + xName + " ∈ [" + formatNumber(xMin) + ", " + formatNumber(xMax) + "], " +
          yName + " ∈ [" + formatNumber(yMin) + ", " + formatNumber(yMax) + "]",
      };
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  /** Построить SVG-график функции: `plot(sin(x)/x, x, 0, 10)`. */
  function computePlot(body) {
    try {
      var parts = splitCommas(body);
      if (parts.length !== 3 && parts.length !== 4) {
        throw new Error("plot: нужно «выражение, x, a, b»");
      }
      var exprText = parts[0];
      var varName = parts.length === 4 ? parts[1].trim() : "x";
      var a = evaluate(parse(parts[parts.length - 2]), {});
      var b = evaluate(parse(parts[parts.length - 1]), {});
      if (!(b > a)) throw new Error("plot: конец должен быть больше начала");

      var ast = parse(exprText);
      var samples = [];
      for (var i = 0; i <= 240; i += 1) {
        var x = a + ((b - a) * i) / 240;
        var y = NaN;
        try {
          var scope = {};
          scope[varName] = x;
          y = evaluate(ast, scope);
        } catch (error) {
          y = NaN;
        }
        samples.push([x, y]);
      }
      return chartFromPoints(samples, a, b);
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  // ------------------------------------------------------------------ ОДУ
  /** Имя переменной для LaTeX (греческие — символом). */
  function nameTex(name) {
    return Object.prototype.hasOwnProperty.call(GREEK_TEX, name) ? GREEK_TEX[name] : name;
  }

  /** Заменить y'' и y' в правой части на ypp и yp — их понимает обычный парсер. */
  function odeRhs(source) {
    return String(source).replace(/y''/g, "ypp").replace(/y'/g, "yp");
  }

  /**
   * Привести запись ОДУ/системы к канонической: `y`` и типографские штрихи
   * считаются производной, `;` и «точка с пробелом» — разделителями частей.
   */
  function normalizeOdeText(source) {
    return String(source)
      .replace(/[`′’‘]/g, "'")
      .replace(/;\s*/g, ", ")
      .replace(/\.\s+(?=[A-Za-z_(])/g, ", ");
  }

  var NUMBER_LITERAL = "-?\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?";

  // ------------------------------------------------- аналитическое решение ОДУ
  function probe(fn, x, y) {
    try {
      return fn(x, y);
    } catch (error) {
      return NaN;
    }
  }

  /** Линейность/постоянство правой части: y' = a·y + b. */
  function detectLinearFirst(rhs, xName) {
    var fn = function (x, y) {
      var scope = {};
      scope[xName] = x;
      scope.y = y;
      return evaluate(rhs, scope);
    };
    var b = fn(0, 0);
    var a = fn(0, 1) - b;
    if (!isFinite(a) || !isFinite(b)) return null;
    var xs = [-2, 1.5, 3];
    var ys = [-3, 0, 2, 4];
    for (var i = 0; i < xs.length; i += 1) {
      for (var j = 0; j < ys.length; j += 1) {
        var predicted = a * ys[j] + b;
        var actual = fn(xs[i], ys[j]);
        if (!isFinite(actual) || Math.abs(actual - predicted) > 1e-9 * (1 + Math.abs(predicted))) return null;
      }
    }
    return { a: a, b: b };
  }

  /** Красивое число для формул. */
  function texNumber(value) {
    return formatNumber(Number(value.toPrecision(6)));
  }

  /** Эквивалентность нулю с допуском. */
  function isZero(value, scale) {
    return Math.abs(value) <= 1e-9 * (1 + Math.abs(scale || 0));
  }

  /** Коэффициент в формуле: 1 → ничего, −1 → «−», иначе число. */
  function coeffTex(value) {
    if (isZero(value - 1)) return "";
    if (isZero(value + 1)) return "-";
    return texNumber(value);
  }

  /** Множитель e^(s·(x − x0)) в LaTeX. */
  function expTex(rate, x0, xName) {
    var tau = isZero(x0) ? xName : xName + " - " + texNumber(x0);
    if (isZero(rate)) return "";
    var exponent;
    if (isZero(rate - 1)) exponent = tau;
    else if (isZero(rate + 1)) exponent = "-" + tau;
    else if (isZero(x0)) exponent = texNumber(rate) + tau;
    else exponent = texNumber(rate) + "\\left(" + tau + "\\right)";
    return "\\mathrm{e}^{" + exponent + "}";
  }

  /** Разложить сумму/разность на слагаемые со знаками. */
  function flattenTerms(node, sign, out) {
    if (node.type === "bin" && node.op === "+") {
      flattenTerms(node.l, sign, out);
      flattenTerms(node.r, sign, out);
    } else if (node.type === "bin" && node.op === "-") {
      flattenTerms(node.l, sign, out);
      flattenTerms(node.r, -sign, out);
    } else {
      out.push({ sign: sign, node: node });
    }
    return out;
  }

  /** Аргумент вида ω·x (линейный, без свободного члена). */
  function parseLinearArg(arg, xName) {
    var vars = collectVars(arg);
    if (vars.length !== 1 || vars[0] !== xName) return null;
    var zero = {};
    zero[xName] = 0;
    var one = {};
    one[xName] = 1;
    var atZero = evaluate(arg, zero);
    if (!isFinite(atZero) || Math.abs(atZero) > 1e-9) return null;
    var omega = evaluate(arg, one);
    if (!isFinite(omega) || Math.abs(omega) < 1e-12) return null;
    return omega;
  }

  /** Слагаемое вида F·sin(ωx) или F·cos(ωx). */
  function parseTrigTerm(node, xName) {
    var coeff = 1;
    var trig = node;
    if (node.type === "bin" && node.op === "*") {
      if (collectVars(node.l).indexOf(xName) === -1) {
        coeff = evaluate(node.l, {});
        trig = node.r;
      } else {
        coeff = evaluate(node.r, {});
        trig = node.l;
      }
    }
    if (trig.type !== "call" || (trig.name !== "sin" && trig.name !== "cos")) return null;
    var omega = parseLinearArg(trig.args[0], xName);
    if (omega === null || !isFinite(coeff)) return null;
    return { kind: trig.name, F: coeff, omega: omega };
  }

  /**
   * Разобрать правую часть: y'' = a·y + b·y' + c + F·sin(ωx).
   *
   * @returns `{ a, b, c, force }` либо `null`, если класс не распознан.
   */
  function analyzeSecond(rhs, xName) {
    var terms = flattenTerms(rhs, 1, []);
    var a = 0;
    var b = 0;
    var c = 0;
    var force = null;

    for (var i = 0; i < terms.length; i += 1) {
      var item = terms[i];
      var vars = collectVars(item.node);
      var hasY = vars.indexOf("y") !== -1;
      var hasYP = vars.indexOf("yp") !== -1;
      var hasX = vars.indexOf(xName) !== -1;

      if (hasY && hasYP) return null;

      if (hasY || hasYP) {
        if (hasX) return null;
        var origin = {};
        origin[xName] = 0;
        origin.y = 0;
        origin.yp = 0;
        var atOrigin = evaluate(item.node, origin);
        if (!isFinite(atOrigin) || Math.abs(atOrigin) > 1e-9) return null;
        var atY = evaluate(item.node, { x: 0, y: 1, yp: 0 });
        var atYP = evaluate(item.node, { x: 0, y: 0, yp: 1 });
        var twiceY = evaluate(item.node, { x: 0, y: 2, yp: 0 });
        var twiceYP = evaluate(item.node, { x: 0, y: 0, yp: 2 });
        if (!isFinite(atY) || !isFinite(atYP)) return null;
        if (Math.abs(twiceY - 2 * atY) > 1e-9 * (1 + Math.abs(2 * atY))) return null;
        if (Math.abs(twiceYP - 2 * atYP) > 1e-9 * (1 + Math.abs(2 * atYP))) return null;
        if (hasY) a += item.sign * atY;
        else b += item.sign * atYP;
        continue;
      }

      if (!hasX) {
        c += item.sign * evaluate(item.node, {});
        continue;
      }

      var parsed = parseTrigTerm(item.node, xName);
      if (parsed === null || force !== null) return null;
      parsed.F *= item.sign;
      force = parsed;
    }

    if (!isFinite(a) || !isFinite(b) || !isFinite(c)) return null;
    return { a: a, b: b, c: c, force: force };
  }

  /** Кусок формулы F·sin(ωx) / F·cos(ωx). */
  function trigPiece(coeff, fn, omega, xName) {
    if (isZero(coeff)) return "";
    var factor = isZero(omega - 1) ? "" : texNumber(omega);
    return coeffTex(coeff) + "\\" + fn + "\\left(" + factor + xName + "\\right)";
  }

  /** Соединить слагаемые в сумму, аккуратно с минусами. */
  function joinSum(parts) {
    var out = "";
    parts.forEach(function (part) {
      if (part === "") return;
      if (out === "") out = part;
      else if (part.charAt(0) === "-") out += " - " + part.slice(1);
      else out += " + " + part;
    });
    return out === "" ? "0" : out;
  }

  /**
   * Явное решение линейного ОДУ (для второго порядка — с вынуждающей силой).
   */
  function buildAnalytic(linear, order, x0, y0, dy0, xName) {
    var tau = xName + (isZero(x0) ? "" : " - " + texNumber(x0));

    if (order === 1) {
      var a = linear.a;
      var b = linear.b;
      if (isZero(a, Math.abs(b))) {
        var slope = b;
        var offset = y0 - slope * x0;
        var partsLine = [texNumber(offset)];
        if (!isZero(slope)) {
          var shift = isZero(x0) ? xName : "\\left(" + xName + " - " + texNumber(x0) + "\\right)";
          partsLine.push(coeffTex(slope) + shift);
        }
        return {
          latex: "y\\left(" + xName + "\\right) = " + joinSum(partsLine),
          text: "y = " + joinSum([texNumber(offset), isZero(slope) ? "" : textCoeff(slope) + xName]),
        };
      }
      var constant = -b / a;
      var amplitude = y0 - constant;
      var body = isZero(amplitude) ? "" : coeffTex(amplitude) + expTex(a, x0, xName);
      var latex = "y\\left(" + xName + "\\right) = " + joinSum([body, isZero(constant) ? "" : texNumber(constant)]);
      return {
        latex: latex,
        text: "y = " + texNumber(y0) + "·e^(" + texNumber(a) + "·(" + xName + " - " + texNumber(x0) + "))" +
          (isZero(constant) ? "" : " + " + texNumber(constant)),
      };
    }

    // Второй порядок: y'' = a·y + b·y' + c + F·sin/cos(ωx).
    var A = linear.a;
    var B = linear.b;
    var C = linear.c;
    var value = 0;
    var slope = 0;
    var pieces = [];

    if (!isZero(C)) {
      if (isZero(A, Math.abs(C))) return null;
      var constantPart = -C / A;
      value += constantPart;
      pieces.push(texNumber(constantPart));
    }

    if (linear.force !== null) {
      var F = linear.force.F;
      var omega = linear.force.omega;
      var kind = linear.force.kind;
      var natural = omega * omega + A;
      var resonant = Math.abs(natural) < 1e-9 && isZero(B);

      if (resonant) {
        // Резонанс: y'' + ω²y = F·sin(ωx) → y_p = −F/(2ω)·x·cos(ωx).
        var amplitude2 = (kind === "sin" ? -F : F) / (2 * omega);
        value += amplitude2 * x0 * (kind === "sin" ? Math.cos(omega * x0) : Math.sin(omega * x0));
        slope += amplitude2 * (
          kind === "sin"
            ? Math.cos(omega * x0) - omega * x0 * Math.sin(omega * x0)
            : Math.sin(omega * x0) + omega * x0 * Math.cos(omega * x0)
        );
        var factorTex2 = isZero(omega - 1) ? "" : texNumber(omega);
        var resonantFn = kind === "sin" ? "cos" : "sin";
        pieces.push(coeffTex(amplitude2) + xName + "\\" + resonantFn + "\\left(" + factorTex2 + xName + "\\right)");
      } else {
        var denominator = natural * natural + B * B * omega * omega;
        var P = kind === "sin" ? (-F * natural) / denominator : (F * B * omega) / denominator;
        var Q = kind === "sin" ? (-F * B * omega) / denominator : (-F * natural) / denominator;
        value += P * Math.sin(omega * x0) + Q * Math.cos(omega * x0);
        slope += P * omega * Math.cos(omega * x0) - Q * omega * Math.sin(omega * x0);
        pieces.push(trigPiece(P, "sin", omega, xName));
        pieces.push(trigPiece(Q, "cos", omega, xName));
      }
    }

    var homY0 = y0 - value;
    var homDY0 = dy0 - slope;
    var disc = B * B + 4 * A;
    var homParts = [];
    var homText = "";

    if (disc > 1e-12) {
      var root1 = (B + Math.sqrt(disc)) / 2;
      var root2 = (B - Math.sqrt(disc)) / 2;
      if (Math.abs(root1 - root2) < 1e-9) {
        var c2 = homDY0 - root1 * homY0;
        homParts.push("\\left(" + texNumber(homY0) + " + " + texNumber(c2) + "\\left(" + tau + "\\right)\\right)" +
          expTex(root1, x0, xName));
        homText = "(" + texNumber(homY0) + " + " + texNumber(c2) + "(" + xName + " - " + texNumber(x0) + "))·e^(" +
          texNumber(root1) + "(" + xName + " - " + texNumber(x0) + "))";
      } else {
        var second = (homDY0 - root1 * homY0) / (root2 - root1);
        var first = homY0 - second;
        if (!isZero(first)) homParts.push(coeffTex(first) + expTex(root1, x0, xName));
        if (!isZero(second)) homParts.push(coeffTex(second) + expTex(root2, x0, xName));
        homText = texNumber(first) + "e^(" + texNumber(root1) + xName + ") + " + texNumber(second) +
          "e^(" + texNumber(root2) + xName + ")";
      }
    } else if (disc < -1e-12) {
      var beta = B / 2;
      var omega0 = Math.sqrt(-disc) / 2;
      var c1 = homY0;
      var c2t = (homDY0 - beta * c1) / omega0;
      var omegaFactor = isZero(omega0 - 1) ? "" : texNumber(omega0);
      var trig = [];
      if (!isZero(c1)) trig.push(coeffTex(c1) + "\\cos\\left(" + omegaFactor + tau + "\\right)");
      if (!isZero(c2t)) trig.push(coeffTex(c2t) + "\\sin\\left(" + omegaFactor + tau + "\\right)");
      var trigTex = trig.length === 0 ? "" : trig.join(" + ");
      var damp = expTex(beta, x0, xName);
      if (trig.length > 0) {
        homParts.push(damp === "" ? trigTex : damp + "\\left(" + trigTex + "\\right)");
      }
      homText = (damp === "" ? "" : "e^(" + texNumber(beta) + "x)·") + "(" +
        (isZero(c1) ? "" : texNumber(c1) + "cos(" + texNumber(omega0) + xName + ")") +
        (isZero(c2t) ? "" : (isZero(c1) ? "" : " + ") + texNumber(c2t) + "sin(" + texNumber(omega0) + xName + ")") + ")";
    } else {
      var root = B / 2;
      var c2d = homDY0 - root * homY0;
      homParts.push("\\left(" + texNumber(homY0) + " + " + texNumber(c2d) + "\\left(" + tau + "\\right)\\right)" +
        expTex(root, x0, xName));
      homText = "(" + texNumber(homY0) + " + " + texNumber(c2d) + "·(" + xName + " - " + texNumber(x0) + "))·e^(" +
        texNumber(root) + xName + ")";
    }

    var allParts = homParts.slice();
    pieces.forEach(function (piece) {
      if (piece !== "") allParts.push(piece);
    });
    var texSum = joinSum(allParts);
    var textParts = [];
    if (homText !== "") textParts.push(homText);
    pieces.forEach(function (piece) {
      if (piece !== "") textParts.push(piece);
    });

    return {
      latex: "y\\left(" + xName + "\\right) = " + texSum,
      text: "y = " + textParts.join(" + "),
    };
  }

  /**
   * Посчитать ОДУ методом Рунге—Кутты 4-го порядка.
   *
   * Синтаксис: `y' = f(x, y), y(0) = 1, x = 0..5`
   * (второй порядок: `y'' = f(x, y, y'), y(0) = 1, y'(0) = 0, x = 0..5`).
   *
   * @param text - правая часть тега `#ode`.
   * @returns `{ ok: true, latex, text }` либо `{ ok: false, reason }`.
   */
  function computeOde(text) {
    try {
      var parts = splitCommas(normalizeOdeText(text));
      if (parts.length < 1) throw new Error("#ode: нужно уравнение вида y' = …");
      var params = collectParams(parts);
      if (params.y !== void 0 || params.yp !== void 0 || params.ypp !== void 0) {
        throw new Error("#ode: y — искомая функция, а не параметр");
      }

      var head = /^\s*y('{1,2})\s*=\s*(.+)$/.exec(parts[0]);
      if (head === null) throw new Error("#ode: начните с y' = … или y'' = …");
      var order = head[1].length;
      var rhs = parse(odeRhs(head[2]));

      var xName = "x";
      var x0 = null;
      var y0 = null;
      var dy0 = null;
      var from = null;
      var to = null;
      var wantPlot = false;
      var wantNumeric = false;

      for (var i = 1; i < parts.length; i += 1) {
        var part = parts[i];
        if (/^\s*plot\s*$/i.test(part)) {
          wantPlot = true;
          continue;
        }
        if (/^\s*numeric\s*$/i.test(part)) {
          wantNumeric = true;
          continue;
        }
        if (Object.prototype.hasOwnProperty.call(params, (/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*/.exec(part) || [])[1] || "")) {
          continue; // параметр
        }
        var range = new RegExp("^\\s*([A-Za-z_][A-Za-z0-9_]*)\\s*=\\s*(" + NUMBER_LITERAL +
          ")\\s*\\.\\.\\s*(" + NUMBER_LITERAL + ")\\s*$").exec(part);
        if (range !== null) {
          xName = range[1];
          from = Number(range[2]);
          to = Number(range[3]);
          continue;
        }
        var second = /^\s*y''\s*\(([^)]*)\)\s*=\s*(.+)$/.exec(part);
        if (second !== null) {
          if (order !== 2) throw new Error("#ode: y'(0) лишнее для уравнения первого порядка");
          x0 = evaluate(parse(second[1]), params);
          dy0 = evaluate(parse(odeRhs(second[2])), params);
          continue;
        }
        var slope = /^\s*y'\s*\(([^)]*)\)\s*=\s*(.+)$/.exec(part);
        if (slope !== null) {
          if (order !== 2) throw new Error("#ode: y'(0) лишнее для уравнения первого порядка");
          x0 = evaluate(parse(slope[1]), params);
          dy0 = evaluate(parse(odeRhs(slope[2])), params);
          continue;
        }
        var first = /^\s*y\s*\(([^)]*)\)\s*=\s*(.+)$/.exec(part);
        if (first !== null) {
          x0 = evaluate(parse(first[1]), params);
          y0 = evaluate(parse(odeRhs(first[2])), params);
          continue;
        }
        throw new Error("#ode: непонятная часть «" + part.trim() + "»");
      }

      rhs = substituteParams(rhs, params);

      if (y0 === null) {
        // Без начальных условий — общее решение (если уравнение линейное).
        if (dy0 !== null) throw new Error("#ode: задайте y(x0) = … вместе с y'(x0) = …");
        var linearGeneral = order === 1 ? detectLinearFirst(rhs, xName) : analyzeSecond(rhs, xName);
        if (linearGeneral === null) throw new Error("#ode: для численного решения нужны y(x0) = …");
        var general = generalSolution(linearGeneral, order, xName);
        if (general === null) throw new Error("#ode: аналитики нет — задайте y(x0) = …");
        if (wantPlot || wantNumeric) throw new Error("#ode: таблица и график требуют начальных условий");
        return { ok: true, latex: general.latex, text: general.text };
      }
      if (order === 2 && dy0 === null) throw new Error("#ode: для второго порядка нужно y'(x0) = …");
      if (from === null) {
        from = x0;
        to = x0 + 1;
      } else if (Math.abs(from - x0) > 1e-9) {
        throw new Error("#ode: диапазон должен начинаться с точки начального условия");
      }
      if (!(to > from)) throw new Error("#ode: конец диапазона должен быть больше начала");

      var linear = order === 1
        ? detectLinearFirst(rhs, xName)
        : analyzeSecond(rhs, xName);
      var analytic = linear === null ? null : buildAnalytic(linear, order, x0, y0, order === 2 ? dy0 : void 0, xName);

      var steps = 2000;
      var h = (to - from) / steps;
      var state = order === 2 ? [y0, dy0] : [y0];
      var samples = [];
      var wanted = 5;
      var nextSample = 0;

      function deriv(x, s) {
        var scope = {};
        scope[xName] = x;
        scope.y = s[0];
        if (order === 2) scope.yp = s[1];
        var d = order === 2 ? [s[1], evaluate(rhs, scope)] : [evaluate(rhs, scope)];
        if (d.some(function (v) { return !isFinite(v); })) {
          throw new Error("#ode: решение ушло в бесконечность");
        }
        return d;
      }

      function sample(x, s) {
        samples.push({ x: x, y: s[0], dy: s.length > 1 ? s[1] : void 0 });
      }

      sample(from, state);
      for (var step = 0; step < steps; step += 1) {
        var x = from + step * h;
        var k1 = deriv(x, state);
        var k2 = deriv(x + h / 2, state.map(function (v, idx) { return v + (h / 2) * k1[idx]; }));
        var k3 = deriv(x + h / 2, state.map(function (v, idx) { return v + (h / 2) * k2[idx]; }));
        var k4 = deriv(x + h, state.map(function (v, idx) { return v + h * k3[idx]; }));
        state = state.map(function (v, idx) {
          return v + (h / 6) * (k1[idx] + 2 * k2[idx] + 2 * k3[idx] + k4[idx]);
        });
        var nextX = from + (step + 1) * h;
        if (samples.length < wanted && nextX >= from + (to - from) * samples.length / (wanted - 1) - 1e-12) {
          sample(nextX, state);
        }
      }
      if (samples.length < wanted) sample(to, state);

      // Таблица строится всегда: она нужна и как самостоятельный результат,
      // и как подпись под графиком при `numeric, plot`.
      var cols = "c|" + new Array(samples.length).join("c");
      var xs = samples.map(function (item) { return formatNumber(Number(item.x.toPrecision(4))); });
      var ys = samples.map(function (item) { return formatNumber(Number(item.y.toPrecision(6))); });
      var rows = ["x & " + xs.join(" & ")];
      rows.push("\\hline y & " + ys.join(" & "));
      if (order === 2) {
        var ds = samples.map(function (item) { return formatNumber(Number(item.dy.toPrecision(6))); });
        rows.push("y' & " + ds.join(" & "));
      }
      var tableLatex = "\\begin{array}{" + cols + "} " + rows.join(" \\\\ ") + " \\end{array}";
      var tableText = samples.map(function (item) {
        return "y(" + formatNumber(item.x) + ") = " + formatNumber(item.y);
      }).join(", ");

      // Функция решения выводится всегда, если она найдена; флаги numeric/plot
      // только добавляют таблицу и/или график к ней.
      var result = {
        ok: true,
        latex: analytic === null ? "" : analytic.latex,
        text: analytic === null ? tableText : analytic.text,
      };
      if (wantNumeric || analytic === null) {
        result.table = tableLatex;
        result.text = analytic === null ? tableText : analytic.text + "; " + tableText;
      }
      if (wantPlot) {
        var chart = chartFromPoints(
          samples.map(function (item) {
            return [item.x, item.y];
          }),
          from,
          to,
        );
        if (!chart.ok) return chart;
        result.svg = chart.svg;
        result.text += "; " + chart.text;
      }
      return result;

    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  // ------------------------------------------------------------- результат
  /**
   * Посчитать выражение и вернуть результат для отрисовки.
   *
   * @returns `{ ok: true, latex, text }` либо `{ ok: false, reason }`.
   */
  function compute(source, vars) {
    try {
      var ast = parse(source);
      // «= x^2 - 4x + 3 = 0» — уравнение, «= x^2 - 1 > 0» — неравенство.
      var result = ast.type === "eq" ? solveEquation(ast)
        : ast.type === "cmp" ? autoInequality(ast)
        : evaluate(ast, vars || {});
      var formatted = formatResult(result);
      formatted.value = result;
      return formatted;
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  function matrixLatex(rows) {
    return "\\begin{pmatrix}" + rows
      .map(function (row) {
        return row.map(function (value) {
          return typeof value === "string" ? value : formatNumber(value);
        }).join(" & ");
      })
      .join(" \\\\ ") + "\\end{pmatrix}";
  }

  /** Текст матрицы/вектора для буфера обмена. */
  function matrixText(rows) {
    return "[" + rows
      .map(function (row) {
        return "[" + row.map(function (value) {
          return typeof value === "string" ? value : formatNumber(value);
        }).join(", ") + "]";
      })
      .join(", ") + "]";
  }

  function formatResult(result) {
    if (isComplex(result)) {
      var complexText = formatComplex(result);
      return { ok: true, latex: complexText, text: complexText };
    }
    if (Array.isArray(result)) {
      if (result.length > 0 && Array.isArray(result[0])) {
        return { ok: true, latex: matrixLatex(result), text: matrixText(result) };
      }
      return {
        ok: true,
        latex: matrixLatex(result.map(function (value) { return [value]; })),
        text: matrixText(result.map(function (value) { return [value]; })),
      };
    }

    if (result !== null && typeof result === "object") {
      if (Array.isArray(result.eigen)) {
        var eigenvalueText = function (value) {
          if (typeof value === "number") return formatNumber(Number(value.toPrecision(10)));
          var real = formatNumber(Number(value.re.toPrecision(10)));
          var imaginary = Math.abs(Number(value.im.toPrecision(10)));
          if (isZero(value.im)) return real;
          var imaginaryText = isZero(imaginary - 1) ? "i" : texNumber(imaginary) + "i";
          if (isZero(value.re)) return (value.im < 0 ? "-" : "") + imaginaryText;
          return real + (value.im < 0 ? " - " : " + ") + imaginaryText;
        };
        var eigenvalues = result.eigen.map(eigenvalueText);
        return { ok: true, latex: "\\lambda = " + eigenvalues.join(",\\ "), text: "λ = " + eigenvalues.join(", ") };
      }
      if (result.fit !== void 0) {
        var fit = result.fit;
        var slopeTex = texNumber(fit.slope);
        var interceptTex = texNumber(Math.abs(fit.intercept));
        var signTex = fit.intercept < 0 ? "-" : "+";
        var r2Tex = texNumber(Math.max(0, fit.r2));
        return {
          ok: true,
          latex: "y = " + slopeTex + "x " + signTex + " " + interceptTex + ",\\quad r^2 = " + r2Tex,
          text: "y = " + slopeTex + "x " + signTex + " " + interceptTex + ", r² = " + r2Tex,
        };
      }
      if (Array.isArray(result.solution)) {
        var names = ["x", "y", "z", "w"];
        var solution = result.solution.map(function (value) {
          return formatNumber(Number(value.toPrecision(10)));
        });
        var pairs = result.solution.map(function (value, index) {
          return (names[index] || "x" + (index + 1)) + " = " + formatNumber(Number(value.toPrecision(10)));
        });
        return {
          ok: true,
          latex: matrixLatex(solution.map(function (value) { return [value]; })),
          text: pairs.join(", "),
        };
      }
    }

    if (result !== null && typeof result === "object") {
      if (typeof result.symbolic === "string") return { ok: true, latex: result.symbolic, text: result.symbolic };
      if (result.factorBranches !== void 0) {
        var fb = result.factorBranches;
        var factoredLatex = fb.factored + " = 0";
        if (fb.branches.length > 1) {
          factoredLatex += " \\;\\Rightarrow\\; " + fb.branches.join(" \\;\\text{or}\\; ");
        }
        return {
          ok: true,
          latex: factoredLatex,
          text: fb.factored + " = 0" + (fb.branches.length > 1 ? " ⇒ " + fb.branches.join(" or ") : ""),
        };
      }
      if (result.stationarity !== void 0) {
        var st = result.stationarity;
        var stRootsTex = st.roots.length === 0
          ? "\\text{нет стационарных точек}"
          : nameTex(st.name) + " = " + st.roots.map(function (value) {
            return texNumber(value);
          }).join(",\\ ");
        return {
          ok: true,
          latex: st.derivative + " = 0 \\;\\Rightarrow\\; " + stRootsTex,
          text: st.derivative + " = 0 ⇒ " + (st.roots.length === 0
            ? "нет стационарных точек"
            : st.name + " = " + st.roots.map(function (value) {
              return texNumber(value);
            }).join(", ")),
        };
      }
      if (Array.isArray(result.symbolicVector)) {
        return {
          ok: true,
          latex: "\\begin{pmatrix}" + result.symbolicVector.join(" \\\\ ") + "\\end{pmatrix}",
          text: "[" + result.symbolicVector.join(", ") + "]",
        };
      }
      if (result.solutionSet !== void 0) {
        var set = result.solutionSet;
        if (set.intervals.length === 0) return { ok: true, latex: "\\text{нет решений}", text: "нет решений" };
        var intervalTex = function (interval) {
          var lo = interval.lo === -Infinity ? "-\\infty" : texNumber(interval.lo);
          var hi = interval.hi === Infinity ? "\\infty" : texNumber(interval.hi);
          return (interval.loClosed ? "[" : "(") + lo + ", " + hi + (interval.hiClosed ? "]" : ")");
        };
        var intervalText = function (interval) {
          var lo = interval.lo === -Infinity ? "-∞" : texNumber(interval.lo);
          var hi = interval.hi === Infinity ? "∞" : texNumber(interval.hi);
          return (interval.loClosed ? "[" : "(") + lo + ", " + hi + (interval.hiClosed ? "]" : ")");
        };
        return {
          ok: true,
          latex: nameTex(set.name) + " \\in " + set.intervals.map(intervalTex).join(" \\cup "),
          text: set.name + " ∈ " + set.intervals.map(intervalText).join(" ∪ "),
        };
      }
      if (Array.isArray(result.roots)) {
        var list = result.roots
          .map(function (value) {
            return formatNumber(value);
          })
          .join(",\\ ");
        var rootName = result.name || "x";
        return {
          ok: true,
          latex: result.roots.length === 0 ? "\\text{нет корней}" : nameTex(rootName) + " = " + list,
          text: result.roots.length === 0 ? "нет корней" : rootName + " = " + result.roots.join(", "),
        };
      }
      if (typeof result.value === "number") {
        var value = formatNumber(result.value);
        if (typeof result.at === "number") {
          return {
            ok: true,
            latex: value + "\\ \\text{при } x = " + formatNumber(result.at),
            text: value + " при x = " + formatNumber(result.at),
          };
        }
        return { ok: true, latex: value, text: value };
      }
    }
    var plain = formatNumber(result);
    return { ok: true, latex: plain, text: plain };
  }

  /**
   * Найти в тексте строку-вычисление: первая непробельная — `=` (не `==`).
   *
   * @param text - текст сообщения пользователя.
   * @param from - с чего искать.
   * @returns Кандидат `{ id, start, end, data }` или `undefined`.
   */
  /** Кусок формулы с учётом сдвига t0: F·cos(ω(t − t0)), F·sin(…). */
  function trigShift(coeff, fn, omega, t0, xName) {
    if (isZero(coeff)) return "";
    var tau = isZero(t0) ? xName : xName + " - " + texNumber(t0);
    var factor = isZero(omega - 1) ? "" : texNumber(omega);
    return coeffTex(coeff) + "\\" + fn + "\\left(" + factor + tau + "\\right)";
  }

  /** Линейная система с постоянными коэффициентами: A и свободный член b. */
  function detectLinearSystem(equations, names, tName) {
    var n = names.length;
    var base = {};
    base[tName] = 0;
    names.forEach(function (name) {
      base[name] = 0;
    });
    var A = [];
    var b = [];
    for (var i = 0; i < n; i += 1) {
      var rhs = equations[i].rhs;
      var zero = evaluate(rhs, base);
      if (!isFinite(zero) || Math.abs(zero) > 1e-9) return null;
      var row = [];
      var sum = zero;
      for (var j = 0; j < n; j += 1) {
        var at1Scope = {};
        at1Scope[tName] = 0;
        names.forEach(function (name, k) {
          at1Scope[name] = k === j ? 1 : 0;
        });
        var at1 = evaluate(rhs, at1Scope);
        var at2Scope = {};
        at2Scope[tName] = 0;
        names.forEach(function (name, k) {
          at2Scope[name] = k === j ? 2 : 0;
        });
        var at2 = evaluate(rhs, at2Scope);
        if (!isFinite(at1) || Math.abs(at2 - 2 * at1) > 1e-9 * (1 + Math.abs(2 * at1))) return null;
        row.push(at1);
        sum += at1;
      }
      // Смешанные члены вроде x·y ловятся проверкой на векторе из единиц.
      var ones = {};
      ones[tName] = 0;
      names.forEach(function (name) {
        ones[name] = 1;
      });
      var atOnes = evaluate(rhs, ones);
      if (!isFinite(atOnes) || Math.abs(atOnes - sum) > 1e-9 * (1 + Math.abs(sum))) return null;
      A.push(row);
      b.push(zero);
    }
    return { A: A, b: b };
  }

  /** Коэффициент в текстовой формуле. */
  function textCoeff(value) {
    if (isZero(value - 1)) return "";
    if (isZero(value + 1)) return "-";
    return texNumber(value);
  }

  /** Текст слагаемого C·e^(λ(t − t0)). */
  function termText(coeff, rate, t0, tName) {
    if (isZero(coeff)) return "";
    if (isZero(rate)) return textCoeff(coeff);
    var tau = isZero(t0) ? texNumber(rate) + tName : texNumber(rate) + "(" + tName + " - " + texNumber(t0) + ")";
    return textCoeff(coeff) + "e^(" + tau + ")";
  }

  /** Текст решения колебательной моды e^(a(t − t0))(P·cos + Q·sin). */
  function dampedText(P, Q, real, omega, t0, tName) {
    var factor = isZero(omega - 1) ? "" : texNumber(omega);
    var tau = isZero(t0) ? factor + tName : factor + "(" + tName + " - " + texNumber(t0) + ")";
    var parts = [];
    if (!isZero(P)) parts.push(textCoeff(P) + "cos(" + tau + ")");
    if (!isZero(Q)) parts.push(textCoeff(Q) + "sin(" + tau + ")");
    var inner = parts.length === 0 ? "0" : parts.join(" + ");
    var expArg = isZero(t0) ? tName : "(" + tName + " - " + texNumber(t0) + ")";
    return isZero(real) ? inner : "e^(" + texNumber(real) + expArg + ")(" + inner + ")";
  }

  /** Общее решение линейного ОДУ (без начальных условий), с C₁, C₂. */
  function generalSolution(linear, order, xName) {
    if (order === 1) {
      var a = linear.a;
      var b = linear.b;
      if (isZero(a)) {
        return {
          latex: "y\\left(" + xName + "\\right) = C_1" + (isZero(b) ? "" : " + " + texNumber(b) + xName),
          text: "y = C1" + (isZero(b) ? "" : " + " + texNumber(b) + xName),
        };
      }
      var particular = -b / a;
      var parts = ["C_1" + expTex(a, 0, xName)];
      if (!isZero(particular)) parts.push(texNumber(particular));
      return {
        latex: "y\\left(" + xName + "\\right) = " + joinSum(parts),
        text: "y = C1e^(" + texNumber(a) + xName + ")" +
          (isZero(particular) ? "" : " + " + texNumber(particular)),
      };
    }

    var A = linear.a;
    var B = linear.b;
    var C = linear.c;
    var disc = B * B + 4 * A;
    var hom = [];
    var homText = [];

    if (disc > 1e-12) {
      var r1 = (B + Math.sqrt(disc)) / 2;
      var r2 = (B - Math.sqrt(disc)) / 2;
      hom.push("C_1" + expTex(r1, 0, xName));
      hom.push("C_2" + expTex(r2, 0, xName));
      homText.push("C1e^(" + texNumber(r1) + xName + ")");
      homText.push("C2e^(" + texNumber(r2) + xName + ")");
    } else if (disc < -1e-12) {
      var beta = B / 2;
      var omega = Math.sqrt(-disc) / 2;
      var factor = isZero(omega - 1) ? "" : texNumber(omega);
      var trig = "C_1\\cos\\left(" + factor + xName + "\\right) + C_2\\sin\\left(" + factor + xName + "\\right)";
      var damp = expTex(beta, 0, xName);
      hom.push(damp === "" ? trig : damp + "\\left(" + trig + "\\right)");
      homText.push((damp === "" ? "" : "e^(" + texNumber(beta) + xName + ")") +
        "(C1cos(" + factor + xName + ") + C2sin(" + factor + xName + "))");
    } else {
      var root = B / 2;
      hom.push("\\left(C_1 + C_2" + xName + "\\right)" + expTex(root, 0, xName));
      homText.push("(C1 + C2" + xName + ")" + expTex(root, 0, xName));
    }

    var pieces = [];
    if (!isZero(C)) {
      if (isZero(A)) return null;
      pieces.push(texNumber(-C / A));
    }

    if (linear.force !== null) {
      var F = linear.force.F;
      var omegaF = linear.force.omega;
      var kind = linear.force.kind;
      var natural = omegaF * omegaF + A;
      var resonant = Math.abs(natural) < 1e-9 && isZero(B);
      if (resonant) {
        var amplitude = (kind === "sin" ? -F : F) / (2 * omegaF);
        var factor2 = isZero(omegaF - 1) ? "" : texNumber(omegaF);
        pieces.push(coeffTex(amplitude) + xName + "\\" + (kind === "sin" ? "cos" : "sin") +
          "\\left(" + factor2 + xName + "\\right)");
      } else {
        var denominator = natural * natural + B * B * omegaF * omegaF;
        var P = kind === "sin" ? (-F * natural) / denominator : (F * B * omegaF) / denominator;
        var Q = kind === "sin" ? (-F * B * omegaF) / denominator : (-F * natural) / denominator;
        pieces.push(trigPiece(P, "sin", omegaF, xName));
        pieces.push(trigPiece(Q, "cos", omegaF, xName));
      }
    }

    return {
      latex: "y\\left(" + xName + "\\right) = " + joinSum(hom.concat(pieces)),
      text: "y = " + homText.join(" + ") + (pieces.length === 0 ? "" : " + " + pieces.join(" + ")),
    };
  }

  /** Явное решение линейной системы (n = 1, 2) через собственные моды. */
  function analyticSystem(A, b, names, t0, x0, tName) {
    var n = names.length;
    b.forEach(function (value) {
      if (Math.abs(value) > 1e-9) n = -1;
    });
    if (n === -1) return null;

    if (n === 1) {
      var a = A[0][0];
      if (isZero(a)) {
        return {
          latex: names[0] + "\\left(" + tName + "\\right) = " + texNumber(x0[0]),
          text: names[0] + " = " + texNumber(x0[0]),
        };
      }
      return {
        latex: names[0] + "\\left(" + tName + "\\right) = " + coeffTex(x0[0]) + expTex(a, t0, tName),
        text: names[0] + " = " + textCoeff(x0[0]) + "e^(" +
          (isZero(t0) ? texNumber(a) + tName : texNumber(a) + "(" + tName + " - " + texNumber(t0) + ")") + ")",
      };
    }

    if (n !== 2) return null;
    var a11 = A[0][0];
    var a12 = A[0][1];
    var a21 = A[1][0];
    var a22 = A[1][1];
    var trace = a11 + a22;
    var determinant = a11 * a22 - a12 * a21;
    var discriminant = trace * trace - 4 * determinant;
    var lines = [];
    var texts = [];

    if (discriminant < -1e-12) {
      // Комплексные λ = real ± i·omega.
      var real = trace / 2;
      var omega = Math.sqrt(-discriminant) / 2;
      var vx = real - a22;
      var vy = omega;
      if (Math.abs(vx) + Math.abs(vy) < 1e-9) {
        vx = a12;
        vy = real - a11;
      }
      var u = [vx, a21];
      var w = [vy, 0];
      var detC = u[0] * w[1] - u[1] * w[0];
      if (Math.abs(detC) < 1e-12) return null;
      var C1 = (x0[0] * w[1] - x0[1] * w[0]) / detC;
      var C2 = (u[0] * x0[1] - u[1] * x0[0]) / detC;
      var damp = expTex(real, t0, tName);
      for (var i = 0; i < 2; i += 1) {
        var P = C1 * u[i] + C2 * w[i];
        var Q = C2 * u[i] - C1 * w[i];
        var inner = joinSum([
          trigShift(P, "cos", omega, t0, tName),
          trigShift(Q, "sin", omega, t0, tName),
        ]);
        var body = damp === "" ? inner : damp + "\\left(" + inner + "\\right)";
        lines.push(names[i] + "\\left(" + tName + "\\right) = " + body);
        texts.push(names[i] + " = " + dampedText(P, Q, real, omega, t0, tName));
      }
    } else if (discriminant > 1e-12) {
      var root = Math.sqrt(discriminant);
      var lambda1 = (trace - root) / 2;
      var lambda2 = (trace + root) / 2;
      var eigenvector = function (lambda) {
        var r1 = a11 - lambda;
        var r2 = a12;
        var r3 = a21;
        var r4 = a22 - lambda;
        if (Math.abs(r2) + Math.abs(r3) > 1e-9) {
          if (Math.abs(r2) >= Math.abs(r3)) return [r2, -r1];
          return [r4, -r3];
        }
        return [1, 0];
      };
      var v1 = eigenvector(lambda1);
      var v2 = eigenvector(lambda2);
      var detV = v1[0] * v2[1] - v1[1] * v2[0];
      if (Math.abs(detV) < 1e-12) return null;
      var k1 = (x0[0] * v2[1] - x0[1] * v2[0]) / detV;
      var k2 = (v1[0] * x0[1] - v1[1] * x0[0]) / detV;
      for (var j = 0; j < 2; j += 1) {
        var sum = joinSum([
          isZero(k1 * v1[j]) ? "" : coeffTex(k1 * v1[j]) + expTex(lambda1, t0, tName),
          isZero(k2 * v2[j]) ? "" : coeffTex(k2 * v2[j]) + expTex(lambda2, t0, tName),
        ]);
        lines.push(names[j] + "\\left(" + tName + "\\right) = " + sum);
        texts.push(names[j] + " = " + joinSum([
          termText(k1 * v1[j], lambda1, t0, tName),
          termText(k2 * v2[j], lambda2, t0, tName),
        ]));
      }
    } else {
      return null; // кратный корень — численно
    }

    return {
      latex: "\\begin{gathered}" + lines.join(" \\\\ ") + "\\end{gathered}",
      text: texts.join("; "),
    };
  }

  /**
   * Численно решить систему ОДУ первого порядка.
   *
   * Синтаксис: `x' = -x + y, y' = x - y, x(0) = 1, y(0) = 0, t = 0..10`
   * (флаг `plot` рисует все переменные на одном графике).
   *
   * @param body - аргументы тега `#sys`.
   * @returns `{ ok: true, table, svg?, text }` либо `{ ok: false, reason }`.
   */
  function computeSystem(body) {
    try {
      var parts = splitCommas(normalizeOdeText(body));
      var params = collectParams(parts);
      var equations = [];
      var conditions = {};
      var tName = "t";
      var from = null;
      var to = null;
      var t0 = null;
      var wantPlot = false;
      var wantNumeric = false;

      parts.forEach(function (part) {
        if (/^\s*plot\s*$/i.test(part)) {
          wantPlot = true;
          return;
        }
        if (/^\s*numeric\s*$/i.test(part)) {
          wantNumeric = true;
          return;
        }
        if (Object.prototype.hasOwnProperty.call(params, (/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*/.exec(part) || [])[1] || "")) {
          return; // параметр
        }
        var equation = /^\s*([A-Za-z_][A-Za-z0-9_]*)'\s*=\s*(.+)$/.exec(part);
        if (equation !== null) {
          equations.push({ name: equation[1], rhs: parse(equation[2]) });
          return;
        }
        var range = new RegExp("^\\s*([A-Za-z_][A-Za-z0-9_]*)\\s*=\\s*(" + NUMBER_LITERAL +
          ")\\s*\\.\\.\\s*(" + NUMBER_LITERAL + ")\\s*$").exec(part);
        if (range !== null) {
          tName = range[1];
          from = Number(range[2]);
          to = Number(range[3]);
          return;
        }
        var condition = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*\(\s*([^)]*)\s*\)\s*=\s*(.+)$/.exec(part);
        if (condition !== null) {
          var point = evaluate(parse(condition[2]), params);
          if (t0 === null) t0 = point;
          else if (Math.abs(t0 - point) > 1e-9) throw new Error("#sys: начальные условия в разных точках");
          conditions[condition[1]] = evaluate(parse(condition[3]), params);
          return;
        }
        throw new Error("#sys: непонятная часть «" + part.trim() + "»");
      });

      if (equations.length === 0) throw new Error("#sys: нужны уравнения вида x' = …");
      if (t0 === null) throw new Error("#sys: нет начальных условий");
      equations.forEach(function (equation) {
        if (conditions[equation.name] === void 0) throw new Error("#sys: нет начального условия для " + equation.name);
      });
      equations.forEach(function (equation) {
        equation.rhs = substituteParams(equation.rhs, params);
      });
      var equationNames = equations.map(function (equation) {
        return equation.name;
      });
      Object.keys(params).forEach(function (name) {
        if (equationNames.indexOf(name) !== -1 || name === tName) {
          throw new Error("#sys: параметр не может называться как переменная: " + name);
        }
      });
      Object.keys(conditions).forEach(function (name) {
        if (equationNames.indexOf(name) === -1) {
          throw new Error("#sys: начальное условие для " + name + " лишнее");
        }
      });
      if (from === null) {
        from = t0;
        to = t0 + 1;
      } else if (Math.abs(from - t0) > 1e-9) {
        throw new Error("#sys: диапазон должен начинаться с точки начального условия");
      }
      if (!(to > from)) throw new Error("#sys: конец диапазона должен быть больше начала");

      var names = equations.map(function (equation) {
        return equation.name;
      });
      var steps = 2000;
      var h = (to - from) / steps;
      var initial = names.map(function (name) {
        return conditions[name];
      });
      var linearSystem = detectLinearSystem(equations, names, tName);
      var analytic = linearSystem === null ? null : analyticSystem(linearSystem.A, linearSystem.b, names, t0, initial, tName);

      var state = initial.slice();

      function deriv(t, values) {
        var scope = {};
        scope[tName] = t;
        names.forEach(function (name, index) {
          scope[name] = values[index];
        });
        return equations.map(function (equation) {
          var value = evaluate(equation.rhs, scope);
          if (!isFinite(value)) throw new Error("#sys: решение ушло в бесконечность");
          return value;
        });
      }

      var samples = [];
      function sample(t, values) {
        samples.push({ t: t, values: values.slice() });
      }

      var wanted = 5;
      sample(from, state);
      for (var step = 0; step < steps; step += 1) {
        var t = from + step * h;
        var k1 = deriv(t, state);
        var k2 = deriv(t + h / 2, state.map(function (value, index) { return value + (h / 2) * k1[index]; }));
        var k3 = deriv(t + h / 2, state.map(function (value, index) { return value + (h / 2) * k2[index]; }));
        var k4 = deriv(t + h, state.map(function (value, index) { return value + h * k3[index]; }));
        state = state.map(function (value, index) {
          return value + (h / 6) * (k1[index] + 2 * k2[index] + 2 * k3[index] + k4[index]);
        });
        var nextT = from + (step + 1) * h;
        if (samples.length < wanted && nextT >= from + ((to - from) * samples.length) / (wanted - 1) - 1e-12) {
          sample(nextT, state);
        }
      }
      if (samples.length < wanted) sample(to, state);

      var ts = samples.map(function (item) {
        return formatNumber(Number(item.t.toPrecision(4)));
      });
      var cols = "c|" + new Array(samples.length).join("c");
      var rows = [tName + " & " + ts.join(" & ")];
      names.forEach(function (name, index) {
        rows.push(name + " & " + samples.map(function (item) {
          return formatNumber(Number(item.values[index].toPrecision(6)));
        }).join(" & "));
      });
      var tableLatex = "\\begin{array}{" + cols + "} " + rows.join(" \\\\ ") + " \\end{array}";
      var tableText = samples.map(function (item) {
        return tName + " = " + formatNumber(item.t) + ": " + names.map(function (name, index) {
          return name + " = " + formatNumber(item.values[index]);
        }).join(", ");
      }).join("; ");

      var result = {
        ok: true,
        latex: analytic === null ? "" : analytic.latex,
        text: analytic === null ? tableText : analytic.text,
      };
      if (analytic === null || wantNumeric) {
        result.table = tableLatex;
        result.text = analytic === null ? tableText : analytic.text + "; " + tableText;
      }
      if (wantPlot) {
        var chart = chartFromSeries(
          names.map(function (name, index) {
            return {
              label: name,
              points: samples.map(function (item) {
                return [item.t, item.values[index]];
              }),
            };
          }),
          from,
          to,
        );
        if (!chart.ok) return chart;
        result.svg = chart.svg;
        result.text += "; " + chart.text;
      }
      return result;
    } catch (error) {
      return { ok: false, reason: String((error && error.message) || error) };
    }
  }

  /** Теги-директивы: `#solve`, `#diff`, `#int`, `#eval`. */
  var TAGS = /^\s*#(solve|diff|int|integrate|eval|calc|ode|sys|plot3|plot|factor|stationary)\s+(.+?)\s*$/;

  /** Разбить аргументы по запятым верхнего уровня. */
  function splitCommas(text) {
    var parts = [];
    var depth = 0;
    var current = "";
    for (var i = 0; i < text.length; i += 1) {
      var ch = text[i];
      if (ch === "(" || ch === "[") depth += 1;
      else if (ch === ")" || ch === "]") depth -= 1;
      if (ch === "," && depth === 0) {
        parts.push(current.trim());
        current = "";
        continue;
      }
      current += ch;
    }
    if (current.trim() !== "") parts.push(current.trim());
    return parts;
  }

  /** Превратить строку с тегом в вызов движка. */
  function buildTagExpression(tag, body) {
    if (tag === "solve") return "solve(" + body + ")";
    if (tag === "factor") return "factor(" + body + ")";
    if (tag === "stationary") return "stationary(" + body + ")";
    if (tag === "eval" || tag === "calc") return body;
    if (tag === "diff") {
      return body.indexOf(",") === -1 ? "diff(" + body + ", x)" : "diff(" + body + ")";
    }
    if (tag === "int" || tag === "integrate") {
      var parts = splitCommas(body);
      if (parts.length !== 3) throw new Error("#int: нужно «выражение, a, b»");
      var vars = collectVars(parse(parts[0]));
      if (vars.length !== 1) throw new Error("#int: в выражении должна быть ровно одна переменная");
      return "integrate(" + parts[0] + ", " + vars[0] + ", " + parts[1] + ", " + parts[2] + ")";
    }
    throw new Error("неизвестный тег #" + tag);
  }

  /**
   * Найти в тексте строку-вычисление.
   *
   * Поддерживаются:
   *   `= выражение`              — вычислить;
   *   `= x^2 - 4x + 3 = 0`       — уравнение: решается автоматически;
   *   `#solve x^2 - 4x + 3 = 0`  — то же явным тегом;
   *   `#diff x^3`                — производная (переменная x по умолчанию);
   *   `#int sin(x), 0, pi`       — определённый интеграл;
   *   `#eval 2^10`               — просто значение.
   *
   * @param text - текст сообщения пользователя.
   * @param from - с чего искать.
   * @returns Кандидат `{ id, start, end, data }` или `undefined`.
   */
  function findCalc(text, from) {
    var source = String(text == null ? "" : text);
    var index = Math.max(0, Number(from) || 0);
    if (index === 0) HISTORY.length = 0;

    while (index <= source.length) {
      var lineEnd = source.indexOf("\n", index);
      if (lineEnd === -1) lineEnd = source.length;

      var line = source.slice(index, lineEnd);
      var result = null;

      // Естественный ввод: строка начинается с известной функции — вычисляем.
      if (result === null) {
        var bare = /^\s*(mean|median|std|var|sum|linfit|corr|det|inv|trace|transpose|eig|linsolve|plot3|plot|diff|integrate|solve|grad|div|curl|lap|factor|stationary)\s*\(([\s\S]*)\)\s*$/.exec(line);
        if (bare !== null) {
          if (bare[1] === "plot") result = computePlot(bare[2]);
          else if (bare[1] === "plot3") result = computePlot3(bare[2]);
          else result = compute(bare[1] + "(" + bare[2] + ")");
        }
      }

      var plain = /^\s*=\s*(?!=)(.+?)\s*$/.exec(line);
      if (plain !== null) {
        var plot3Call = /^\s*plot3\s*\(([\s\S]*)\)\s*$/.exec(plain[1]);
        var plotCall = plot3Call === null ? /^\s*plot\s*\(([\s\S]*)\)\s*$/.exec(plain[1]) : null;
        var arrow = plot3Call === null && plotCall === null ? splitArrow(plain[1]) : null;
        if (plot3Call !== null) {
          result = computePlot3(plot3Call[1]);
        } else if (plotCall !== null) {
          result = computePlot(plotCall[1]);
        } else {
          result = arrow === null ? compute(plain[1]) : computeConversion(arrow[0], arrow[1]);
        }
      } else {
        var tagged = TAGS.exec(line);
        if (tagged !== null) {
          try {
            if (tagged[1] === "ode") {
              result = computeOde(tagged[2]);
            } else if (tagged[1] === "sys") {
              result = computeSystem(tagged[2]);
            } else if (tagged[1] === "plot3") {
              result = computePlot3(tagged[2]);
            } else if (tagged[1] === "plot") {
              result = computePlot(tagged[2]);
            } else if (tagged[1] === "eval" || tagged[1] === "calc") {
              var tagArrow = splitArrow(tagged[2]);
              result = tagArrow === null
                ? compute(tagged[2])
                : computeConversion(tagArrow[0], tagArrow[1]);
            } else {
              result = compute(buildTagExpression(tagged[1], tagged[2]));
            }
          } catch (error) {
            result = null;
          }
        }
      }

      if (result !== null && result.ok) {
        if (typeof result.value === "number" || isComplex(result.value)) {
          HISTORY.unshift(result.value);
          if (HISTORY.length > 20) HISTORY.pop();
        }
        return {
          id: "user-calc",
          start: index,
          end: lineEnd,
          data: {
            expr: line.trim(),
            latex: result.latex || "",
            table: result.table || "",
            text: result.text,
            svg: result.svg || "",
          },
        };
      }

      if (lineEnd >= source.length) break;
      index = lineEnd + 1;
    }

    return void 0;
  }

  root.DshCalc = {
    parse: parse,
    evaluate: evaluate,
    differentiate: differentiate,
    simplify: simplify,
    toLatex: toLatex,
    compute: compute,
    findCalc: findCalc,
    history: function () {
      return HISTORY.slice();
    },
    computeOde: computeOde,
    computeSystem: computeSystem,
    computeConversion: computeConversion,
    computePlot: computePlot,
    UNITS: UNITS,
    collectVars: collectVars,
    formatNumber: formatNumber,
    CONSTANTS: CONSTANTS,
    version: "0.3.0",
  };
})(typeof globalThis !== "undefined" ? globalThis : this);

/* ---- браузерная половина плагина ---- */
/**
 * Браузерная половина `dsh-math`.
 *
 * Формат файла: классическая обёртка `window.__ModuleLoader__.load`, которую
 * ядро DSH материализует лениво (`factory(require)` → exports). React берётся из
 * базовой таблицы модулей оболочки, поэтому ни сборщика, ни JSX не нужно —
 * `lib/client.js` собирается из этого файла скриптом `tools/build.mjs` вместе
 * с KaTeX и mhchem.
 *
 * Что делает плагин.
 *
 *  1. Формулы в сообщениях пользователя. Сообщения пользователя рисуются как
 *     простой текст (`UserText`), markdown там не работает — значит, и KaTeX
 *     тоже. Плагин добавляет ровно одно исключение: находит `$...$` и
 *     `$$...$$` и рисует их так же, как в ответах ассистента. Для этого
 *     используются документированные механизмы:
 *       - `ctx.uiConversation.userText.register(rule)` — синхронный
 *         `match(text, from)` возвращает кандидата `{ id, start, end, data }`;
 *       - слот `conversation.user.text.node` — рендерер узла с тем же `key`.
 *
 *  2. Формулы в ответах ассистента. Их рисует сама оболочка, но без пакета
 *     физических макросов и без mhchem: `\abs{x}`, `\ket{\psi}`, `\ce{H2O}`
 *     для неё — неизвестные команды, и она показывает красный исходник.
 *     Плагин доводит готовый DOM: такие формулы он перерисовывает своим KaTeX
 *     с макропакетом, а совсем неразборные заменяет аккуратным бейджем
 *     «формула» с раскрываемым исходником и ошибкой в подсказке.
 *
 *  3. По клику на формулу её TeX копируется в буфер обмена.
 *
 * Точки расширения markdown-узлов у ответов ассистента в DSH не объявлены,
 * поэтому второй пункт сделан постобработкой DOM — сознательно и аккуратно:
 * обрабатываются только готовые узлы, результаты помечаются атрибутом и повторно
 * не трогаются.
 */
/**
 * Диагностический маркер уровня бандла: виден в DevTools, даже если фабрика
 * почему-либо не запустилась. `loaded: true` — файл доехал до браузера;
 * `katex`/`calc` — встроенные библиотеки поднялись; `active` — apply() вызван.
 */
globalThis.__dshMath = {
  id: "@vkozachek/dsh-math",
  loaded: true,
  katex: globalThis.katex !== void 0,
  calc: globalThis.DshCalc !== void 0,
  active: false,
};

window.__ModuleLoader__.load({
  id: "@vkozachek/dsh-math",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;

    const React = require("react");
    const h = React.createElement;

    /** Логика из `src/pure.js` (в собранном файле уже лежит рядом). */
    const M = globalThis.DshMath;
    /** Вычислительный движок из `src/calc.js`. */
    const C = globalThis.DshCalc;
    /** KaTeX из собранного бандла; UMD-сборка кладёт его в `globalThis`. */
    const katex = globalThis.katex;
    /** Быстрая диагностика из консоли DevTools и для тестов. */
    const DIAG = globalThis.__dshMath || { id: "@vkozachek/dsh-math" };
    DIAG.katex = katex !== void 0;
    DIAG.calc = C !== void 0;


    /** Метки, чтобы постобработка не зацикливалась на собственных результатах. */
    const DONE = "data-dsh-math-done";
    const USER = "data-dsh-math-user";
    const STYLE_ID = "dsh-math-style";
    const DEBOUNCE_MS = 150;

    /** Блочная формула в сообщении пользователя: отдельной строкой, как уравнение. */
    const DISPLAY_STYLE = {
      display: "block",
      margin: "8px 0",
      textAlign: "left",
    };

    /** Стили плагина: бейдж вместо красного исходника и раскрываемый код. */
    const STYLE =
      "." + "dsh-math-errwrap{display:inline-flex;flex-direction:column;align-items:flex-start;vertical-align:baseline}" +
      ".dsh-math-err{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:6px;" +
      "border:1px dashed rgba(127,127,127,.55);background:rgba(127,127,127,.14);color:inherit;" +
      "font:inherit;font-size:.92em;cursor:pointer;white-space:nowrap;opacity:.85}" +
      ".dsh-math-err:hover{opacity:1}" +
      ".dsh-math-err::before{content:'\\2211';opacity:.6}" +
      ".dsh-math-src{margin-top:3px;padding:4px 7px;border-radius:6px;font-size:.85em;white-space:pre-wrap;" +
      "overflow-x:auto;max-width:min(72ch,100%);background:rgba(127,127,127,.12);" +
      "font-family:ui-monospace,SFMono-Regular,Menlo,monospace}" +
      ".dsh-math-copy{cursor:copy}";

    /**
     * Скопировать текст в буфер обмена, если браузер это разрешает.
     *
     * @param text - что копировать.
     */
    function copyText(text) {
      const clipboard = typeof navigator === "undefined" ? void 0 : navigator.clipboard;
      if (clipboard === void 0 || clipboard === null) return;
      if (typeof clipboard.writeText !== "function") return;
      clipboard.writeText(text).catch(() => void 0);
    }

    /**
     * TeX-исходник уже отрисованной формулы: KaTeX кладёт его в MathML-разметку.
     *
     * @param element - корень формулы.
     * @returns TeX или пустая строка.
     */
    function texOf(element) {
      const annotation = element.querySelector('annotation[encoding="application/x-tex"]');
      if (annotation !== null && typeof annotation.textContent === "string") {
        return annotation.textContent;
      }
      return element.getAttribute("data-tex") || "";
    }

    /**
     * Отрисовать формулу в span: HTML KaTeX кладётся через `dangerouslySetInnerHTML`,
     * поэтому компонент не зависит от JSX.
     *
     * @param tex - TeX.
     * @param display - блочная формула?
     * @returns Готовый React-узел.
     */
    function formulaNode(tex, display) {
      const result = M.render(katex, tex, { displayMode: display });
      const html = result.ok ? result.html : M.escapeHtml(tex);
      return h("span", {
        [USER]: "",
        "data-tex": result.tex,
        style: display ? DISPLAY_STYLE : void 0,
        title: "Click to copy TeX",
        className: "dsh-math-copy",
        dangerouslySetInnerHTML: { __html: html },
        onClick: () => copyText(result.tex),
      });
    }

    /**
     * Рендерер узла `conversation.user.text.node`: формула в сообщении пользователя.
     *
     * @param props - `{ node }`; `node.data` = `{ tex, display }`.
     * @returns Формула или исходный текст, если формула не разобралась.
     */
    function UserMath({ node }) {
      const data = (node && node.data) || {};
      const tex = typeof data.tex === "string" ? data.tex : "";
      const display = data.display === true;

      // Разбор повторяется только при смене текста: renderToString не бесплатный.
      return React.useMemo(() => formulaNode(tex, display), [tex, display]);
    }

    /** Моноширинное выражение калькулятора: приглушённое, рядом с результатом. */
    const CALC_EXPR_STYLE = {
      fontFamily: "ui-monospace,SFMono-Regular,Menlo,monospace",
      fontSize: "0.92em",
      opacity: 0.7,
      marginRight: "2px",
    };

    /** Оформление подсказок под полем ввода. */
    const HINT_BOX_STYLE = { margin: "4px 8px 0", padding: "2px 8px", fontSize: "0.9em", opacity: 0.85, borderLeft: "2px solid currentColor" };
    const HINT_LINE_STYLE = { fontFamily: "ui-monospace,SFMono-Regular,Menlo,monospace", fontSize: "0.85em", opacity: 0.8 };

    /**
     * Рендерер узла `conversation.user.text.node` для строки-вычисления:
     * строка, начинающаяся с `=`, превращается в «выражение → результат».
     *
     * @param props - `{ node }`; `node.data` = `{ expr, latex, text }`.
     * @returns Выражение и результат формулой.
     */
    function UserCalc({ node }) {
      const data = (node && node.data) || {};
      const expr = typeof data.expr === "string" ? data.expr : "";
      const latex = typeof data.latex === "string" ? data.latex : "";
      const table = typeof data.table === "string" ? data.table : "";
      const svg = typeof data.svg === "string" ? data.svg : "";

      return React.useMemo(() => {
        const formula = latex !== "" ? M.render(katex, latex, {}) : { ok: false };
        const grid = table !== "" ? M.render(katex, table, {}) : { ok: false };
        const formulaHtml = formula.ok ? formula.html : "";
        const gridHtml = grid.ok ? grid.html : "";

        const parts = [];
        parts.push(h("code", { key: "expr", style: CALC_EXPR_STYLE, title: "Expression: " + expr }, expr));
        if (formulaHtml !== "") {
          parts.push(h("span", {
            key: "formula",
            "data-tex": latex,
            style: { display: "block", margin: "4px 0" },
            dangerouslySetInnerHTML: { __html: formulaHtml },
            onClick: () => copyText(latex),
          }));
        }
        if (gridHtml !== "") {
          parts.push(h("span", {
            key: "table",
            style: { display: "block", margin: "4px 0" },
            dangerouslySetInnerHTML: { __html: gridHtml },
          }));
        }
        if (svg !== "") {
          parts.push(h("span", {
            key: "svg",
            title: "Click to download the chart (SVG)",
            style: { display: "block", marginTop: "4px", lineHeight: 0, cursor: "pointer" },
            dangerouslySetInnerHTML: { __html: svg },
            onClick: () => downloadSvg(svg, "plot.svg"),
          }));
        }
        if (data.text) {
          parts.push(h("span", { key: "note", style: { display: "block", fontSize: "0.85em", opacity: 0.7 } },
            data.text));
        }

        if (svg !== "") {
          return h("span", { className: "dsh-katex-plot", style: { display: "block", margin: "8px 0" } }, ...parts);
        }
        if (formulaHtml !== "" || gridHtml !== "") {
          return h("span", { className: "dsh-katex-calc", "data-dsh-katex-calc": "" }, ...parts);
        }
        return h("span", { className: "dsh-katex-calc", "data-dsh-katex-calc": "" },
          h("code", { key: "expr", style: CALC_EXPR_STYLE, title: "Expression: " + expr }, expr),
          h("span", { key: "note", style: { marginLeft: "6px" } }, String(data.text || "")));
      }, [expr, latex, table, svg, data.text]);
    }

    /**
     * Предпросмотр черновика в композере: полоса над полем ввода показывает,
     * как отрисуются формула или вычисление, пока вы печатаете.
     *
     * @param props - `{ session, input }`; `input.draft` — текст черновика.
     * @returns Полоса с формулой/результатом либо `null`.
     */
    function ComposerPreview({ input }) {
      const draft = input && typeof input.draft === "string" ? input.draft : "";

      return React.useMemo(() => {
        if (draft.trim() === "") return null;

        if (C !== void 0) {
          const calc = C.findCalc(draft, 0);
          if (calc && typeof calc.data.latex === "string" && calc.data.latex !== "") {
            const rendered = M.render(katex, calc.data.latex, {});
            if (rendered.ok) {
              return h(
                "div",
                {
                  className: "dsh-math-preview",
                  style: {
                    margin: "4px 8px 0",
                    padding: "2px 8px",
                    fontSize: "0.9em",
                    opacity: 0.9,
                    borderLeft: "2px solid currentColor",
                  },
                },
                h("span", { key: "result", dangerouslySetInnerHTML: { __html: rendered.html } }),
              );
            }
          }
        }

        const lastLine = draft.split("\n").pop() || "";

        // Набирают тег: `#`, `#o`, `#od`, … — показываем подходящие теги.
        const partial = /^\s*#([a-zA-Z]*)\s*$/.exec(lastLine);
        if (partial !== null) {
          const prefix = partial[1].toLowerCase();
          const matches = Object.keys(TAG_HINTS).filter((tag) => tag.startsWith(prefix));
          if (matches.length > 0) {
            return h(
              "div",
              { className: "dsh-math-preview", style: HINT_BOX_STYLE },
              matches.map((tag) => h("div", { key: tag, style: HINT_LINE_STYLE },
                "#" + tag + " — " + TAG_HINTS[tag].example)),
            );
          }
        }

        // Тег набран, но строка ещё не разбирается — подсказываем синтаксис.
        const full = /^\s*#(solve|diff|int|eval|ode|sys|plot3|plot|factor|stationary)\b/i.exec(lastLine);
        if (full !== null) {
          const tag = full[1].toLowerCase();
          return h(
            "div",
            { className: "dsh-math-preview", style: HINT_BOX_STYLE },
            h("div", { key: "example", style: HINT_LINE_STYLE }, TAG_HINTS[tag].example),
            h("div", { key: "note", style: HINT_LINE_STYLE }, TAG_HINTS[tag].note),
          );
        }

        if (M !== void 0) {
          const math = M.findMath(draft, 0);
          if (math) {
            const rendered = M.render(katex, math.data.tex, {});
            if (rendered.ok) {
              return h(
                "div",
                {
                  className: "dsh-math-preview",
                  style: {
                    margin: "4px 8px 0",
                    padding: "2px 8px",
                    fontSize: "0.9em",
                    opacity: 0.9,
                    borderLeft: "2px solid currentColor",
                  },
                },
                h("span", { key: "math", dangerouslySetInnerHTML: { __html: rendered.html } }),
              );
            }
          }
        }

        return null;
      }, [draft]);
    }

    /** Подсказки по синтаксису тегов — показываются, пока строка не разобрана. */
    const TAG_HINTS = {
      solve: { example: "#solve x^2 - 4x + 3 = 0", note: "equation → roots, or just = x^2 - 4x + 3 = 0" },
      diff: { example: "#diff x^3, x", note: "variable defaults to x" },
      int: { example: "#int sin(x), 0, pi", note: "expression, lower, upper" },
      eval: { example: "#eval 2^10", note: "just the value" },
      ode: { example: "#ode y' = -y, y(0) = 1, x = 0..5", note: "equation • y(x0) = … • range (optional); no IC → general solution" },
      sys: { example: "#sys x' = -y, y' = x, x(0) = 1, y(0) = 0, t = 0..6.28", note: "equations • IC for each • range" },
      plot: { example: "#plot sin(x), 0, 6.28", note: "expression, a, b" },
      plot3: { example: "#plot3 sin(x)*cos(y), x, y, -3, 3, -3, 3", note: "surface z = f(x, y) as a wireframe" },
      factor: { example: "#factor H_S*sin(2*alpha) - (K/2)*m*sin(2*alpha)*cos(2*alpha)", note: "factor out common terms → branches" },
      stationary: { example: "#stationary sin(2*alpha)^2, alpha, 0, 1.5708", note: "derivative = 0 → stationary angles" },
    };

    /** Теги-команды для меню композера (открывается по `/`, вставляет `#тег`). */
    const TAG_CANDIDATES = [
      { name: "solve", label: "#solve", value: "#solve", description: "equation → roots, e.g. #solve x^2 - 4x + 3 = 0" },
      { name: "diff", label: "#diff", value: "#diff", description: "symbolic derivative, e.g. #diff x^3, x" },
      { name: "int", label: "#int", value: "#int", description: "definite integral, e.g. #int sin(x), 0, pi" },
      { name: "eval", label: "#eval", value: "#eval", description: "evaluate an expression, e.g. #eval 2^10" },
      { name: "ode", label: "#ode", value: "#ode", description: "ODE, e.g. #ode y' = -y, y(0) = 1, x = 0..5" },
      { name: "sys", label: "#sys", value: "#sys", description: "ODE system, e.g. #sys x' = -y, y' = x, …" },
      { name: "plot", label: "#plot", value: "#plot", description: "chart, e.g. #plot sin(x), 0, 6.28" },
      { name: "plot3", label: "#plot3", value: "#plot3", description: "3D surface, e.g. #plot3 sin(x)*cos(y), x, y, -3, 3, -3, 3" },
      { name: "factor", label: "#factor", value: "#factor", description: "factor to branches, e.g. #factor x^2 - 1" },
      { name: "stationary", label: "#stationary", value: "#stationary", description: "stationary points, e.g. #stationary sin(2*alpha)^2, alpha, 0, 1.5708" },
    ];

    /** Палитра символов и конструкций: вставляются уже обёрнутыми в `$…$`. */
    const SYMBOL_CANDIDATES = [
      { name: "frac", label: "\\frac{a}{b}", description: "fraction" },
      { name: "sqrt", label: "\\sqrt{x}", description: "square root" },
      { name: "sum", label: "\\sum_{n=1}^{N}", description: "sum" },
      { name: "int", label: "\\int_a^b f\\,dx", description: "integral" },
      { name: "prod", label: "\\prod_{n}", description: "product" },
      { name: "limit", label: "\\lim_{x \\to 0}", description: "limit" },
      { name: "alpha", label: "\\alpha", description: "Greek" },
      { name: "beta", label: "\\beta", description: "Greek" },
      { name: "gamma", label: "\\gamma", description: "Greek" },
      { name: "delta", label: "\\delta", description: "Greek" },
      { name: "epsilon", label: "\\varepsilon", description: "Greek" },
      { name: "theta", label: "\\theta", description: "Greek" },
      { name: "lambda", label: "\\lambda", description: "Greek" },
      { name: "mu", label: "\\mu", description: "Greek" },
      { name: "nu", label: "\\nu", description: "Greek" },
      { name: "xi", label: "\\xi", description: "Greek" },
      { name: "pi", label: "\\pi", description: "Greek" },
      { name: "rho", label: "\\rho", description: "Greek" },
      { name: "sigma", label: "\\sigma", description: "Greek" },
      { name: "tau", label: "\\tau", description: "Greek" },
      { name: "phi", label: "\\varphi", description: "Greek" },
      { name: "chi", label: "\\chi", description: "Greek" },
      { name: "psi", label: "\\psi", description: "Greek" },
      { name: "omega", label: "\\omega", description: "Greek" },
      { name: "Gamma", label: "\\Gamma", description: "Greek" },
      { name: "Delta", label: "\\Delta", description: "Greek" },
      { name: "Theta", label: "\\Theta", description: "Greek" },
      { name: "Lambda", label: "\\Lambda", description: "Greek" },
      { name: "Pi", label: "\\Pi", description: "Greek" },
      { name: "Sigma", label: "\\Sigma", description: "Greek" },
      { name: "Phi", label: "\\Phi", description: "Greek" },
      { name: "Psi", label: "\\Psi", description: "Greek" },
      { name: "Omega", label: "\\Omega", description: "Greek" },
      { name: "hbar", label: "\\hbar", description: "reduced Planck constant" },
      { name: "infty", label: "\\infty", description: "infinity" },
      { name: "partial", label: "\\partial", description: "partial derivative" },
      { name: "nabla", label: "\\nabla", description: "nabla" },
      { name: "cdot", label: "\\cdot", description: "dot product" },
      { name: "times", label: "\\times", description: "times" },
      { name: "pm", label: "\\pm", description: "plus/minus" },
      { name: "leq", label: "\\leq", description: "less or equal" },
      { name: "geq", label: "\\geq", description: "greater or equal" },
      { name: "neq", label: "\\neq", description: "not equal" },
      { name: "approx", label: "\\approx", description: "approximately" },
      { name: "to", label: "\\to", description: "arrow" },
      { name: "ket", label: "\\ket{\\psi}", description: "state vector (macro)" },
      { name: "bra", label: "\\bra{\\psi}", description: "bra (macro)" },
      { name: "braket", label: "\\braket{\\phi}{\\psi}", description: "matrix element (macro)" },
      { name: "abs", label: "\\abs{x}", description: "absolute value (macro)" },
      { name: "norm", label: "\\norm{x}", description: "norm (macro)" },
      { name: "dv", label: "\\dv{f}{x}", description: "derivative (macro)" },
      { name: "pdv", label: "\\pdv{f}{x}", description: "partial derivative (macro)" },
      { name: "Tr", label: "\\Tr A", description: "trace (macro)" },
      { name: "ce", label: "\\ce{H2O}", description: "chemistry (mhchem)" },
      { name: "matrix", label: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}", description: "matrix" },
      { name: "cases", label: "\\begin{cases} a & x>0 \\\\ b & x<0 \\end{cases}", description: "piecewise" },
    ];

    /** Источник меню: символы вставляются как `$\alpha$`, `$\frac{a}{b}$` и т.п. */
    const MATH_SYMBOL_SOURCE = {
      trigger: "/",
      name: "symbols",
      order: 6,
      showGroupTitle: true,
      candidates(session, request) {
        const query = String((request && request.query) || "").toLowerCase();
        return Promise.resolve(
          SYMBOL_CANDIDATES.filter((item) => item.name.toLowerCase().startsWith(query)).map((item) => ({
            name: item.name,
            label: item.label,
            description: item.description,
            value: "$" + item.label + "$",
          })),
        );
      },
      onPick({ candidate }) {
        const value = candidate && typeof candidate.value === "string" ? candidate.value : "$" + candidate.label + "$";
        return { text: value };
      },
    };

    /**
     * Источник для меню композера: `/` открывает список тегов, выбор вставляет
     * `#solve ` (и т.п.) в поле ввода. Детекция триггера в ядре DSH зашита на
     * `/` и `@`, поэтому меню открывается по `/`, а вставляется уже `#тег`.
     */
    const MATH_TAG_SOURCE = {
      trigger: "/",
      name: "math",
      order: 5,
      showGroupTitle: true,
      candidates(session, request) {
        const query = String((request && request.query) || "").toLowerCase();
        const items = TAG_CANDIDATES.filter((item) => item.name.startsWith(query)).map((item) => ({
          name: item.name,
          label: item.label,
          description: item.description,
          value: item.value,
        }));
        return Promise.resolve(items);
      },
      onPick({ candidate }) {
        const value = candidate && typeof candidate.value === "string" ? candidate.value : candidate.name;
        return { text: value + " " };
      },
    };

    /** Вставить стили плагина один раз. */
    function injectStyle() {
      if (typeof document === "undefined") return;
      if (document.getElementById(STYLE_ID) !== null) return;
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = STYLE;
      document.head.appendChild(style);
    }

    /**
     * Заменить красный исходник, который показала оболочка, на что-то осмысленное:
     * перерисованную формулу или компактный бейдж.
     *
     * @param element - `.katex-error`.
     */
    function fixBroken(element) {
      if (element.hasAttribute(DONE)) return;
      element.setAttribute(DONE, "broken");

      const raw = element.textContent || "";
      const reason = element.getAttribute("title") || "";
      const result = M.render(katex, raw, { displayMode: false });

      if (result.ok) {
        const holder = document.createElement("span");
        holder.setAttribute(DONE, "fixed");
        holder.setAttribute("data-tex", result.tex);
        holder.className = "dsh-math-copy";
        holder.title =
          "Rendered by dsh-math (macro pack + mhchem). Click to copy TeX";
        holder.innerHTML = result.html;
        holder.addEventListener("click", () => copyText(result.tex));
        element.replaceWith(holder);
        return;
      }

      const wrap = document.createElement("span");
      wrap.className = "dsh-math-errwrap";
      wrap.setAttribute(DONE, "failed");

      const badge = document.createElement("button");
      badge.type = "button";
      badge.className = "dsh-math-err";
      badge.textContent = "formula";
      badge.title = "Formula is not parsed: " + (result.reason || reason || "KaTeX error") +
        (result.suggestion ? " — " + result.suggestion : "");

      const source = document.createElement("code");
      source.className = "dsh-math-src";
      source.hidden = true;
      source.textContent = raw;

      badge.addEventListener("click", () => {
        source.hidden = !source.hidden;
      });

      wrap.append(badge, source);
      element.replaceWith(wrap);
    }

    /**
     * Пометить корректно отрисованную оболочкой формулу: клик копирует TeX.
     *
     * @param element - корень `.katex`.
     */
    function enhanceFormula(element) {
      if (element.closest("[" + DONE + "]") !== null) return;
      if (element.closest("[" + USER + "]") !== null) return;
      const tex = texOf(element);
      if (tex === "") return;
      element.setAttribute(DONE, "ok");
      element.setAttribute("data-tex", tex);
      element.classList.add("dsh-math-copy");
      element.title = "Click to copy TeX";
      element.addEventListener("click", () => copyText(element.getAttribute("data-tex") || ""));
    }

    /** Обработать всё, что появилось в чате с прошлого прохода. */
    function scan() {
      if (typeof document === "undefined") return;
      injectStyle();
      document.querySelectorAll(".katex-error").forEach(fixBroken);
      document.querySelectorAll(".katex").forEach(enhanceFormula);
    }

    /** Наблюдатель за чатом: сообщения стримятся, DOM дорисовывается постепенно. */
    let observer = null;
    let timer = null;

    /** Запустить постобработку и наблюдение. */
    function start() {
      if (typeof document === "undefined") return;
      if (document.body === null) {
        // Плагин активируется после монтирования приложения, но на всякий случай
        // ждём готовности тела документа, а не подписываемся на пустоту.
        document.addEventListener("DOMContentLoaded", start, { once: true });
        return;
      }
      scan();
      if (typeof MutationObserver !== "function") return;
      if (observer !== null) return;
      observer = new MutationObserver(() => {
        if (timer !== null) return;
        timer = setTimeout(() => {
          timer = null;
          scan();
        }, DEBOUNCE_MS);
      });
      if (document.body !== null) observer.observe(document.body, { childList: true, subtree: true });
    }

    /** Остановить наблюдение (при выгрузке плагина). */
    function stop() {
      if (observer !== null) observer.disconnect();
      observer = null;
      if (timer !== null) clearTimeout(timer);
      timer = null;
    }

    /**
     * Регистрация правил и рендерера.
     *
     * @param ctx - клиентский контекст плагина.
     */
    function apply(ctx) {
      ctx.uiConversation.userText.register({
        id: M.KEY,
        order: M.ORDER,
        match(text, from) {
          return M.findMath(text, from, katex);
        },
      });

      ctx.slots.inject("conversation.user.text.node", () =>
        ctx.slots.register(
          { name: "conversation.user.text.node", key: M.KEY, priority: 100 },
          UserMath,
        ),
      );

      // Калькулятор: строка «= выражение» в сообщении пользователя.
      if (C !== void 0) {
        ctx.uiConversation.userText.register({
          id: "user-calc",
          order: M.ORDER + 5,
          match(text, from) {
            return C.findCalc(text, from);
          },
        });
        ctx.slots.inject("conversation.user.text.node", () =>
          ctx.slots.register(
            { name: "conversation.user.text.node", key: "user-calc", priority: 100 },
            UserCalc,
      ComposerPreview,
      MATH_TAG_SOURCE,
      MATH_SYMBOL_SOURCE,
          ),
        );
      }

      // Меню тегов в композере: `/` → выбор → вставка `#тег`.
      if (typeof ctx.get === "function") {
        const inputTriggers = ctx.get("inputTriggers");
        if (inputTriggers !== void 0 && typeof inputTriggers.registerSource === "function") {
          ctx.effect(() => inputTriggers.registerSource(MATH_TAG_SOURCE));
          ctx.effect(() => inputTriggers.registerSource(MATH_SYMBOL_SOURCE));
        }
      }

      // Предпросмотр черновика над полем ввода.
      if (M !== void 0) {
        ctx.slots.inject("conversation.input.dock", () =>
          ctx.slots.register(
            { name: "conversation.input.dock", id: "math-preview", order: 5 },
            ComposerPreview,
      MATH_TAG_SOURCE,
      MATH_SYMBOL_SOURCE,
          ),
        );
      }

      start();
      DIAG.active = true;
      console.info("[dsh-math] active:", DIAG.id,
        "| katex:", DIAG.katex, "| calc:", DIAG.calc);
      if (typeof document !== "undefined" && document.documentElement !== null) {
        document.documentElement.setAttribute("data-dsh-math-active", "1");
      }
      if (typeof ctx.on === "function") ctx.on("dispose", stop);
    }

    exports.apply = apply;
    exports.inject = ["slots", "uiConversation"];

    // Внутренности для тестов; рантайм DSH их не читает.
    exports.__internals = {
      UserMath,
      UserCalc,
      ComposerPreview,
      MATH_TAG_SOURCE,
      MATH_SYMBOL_SOURCE,
      formulaNode,
      fixBroken,
      enhanceFormula,
      scan,
      start,
      stop,
      copyText,
      texOf,
      KEY: M.KEY,
      ORDER: M.ORDER,
      DONE,
      USER,
      STYLE_ID,
    };

    return module.exports;
  },
});

})();
