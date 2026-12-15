import { code_highlighter, escapeSvelte } from "mdsvex";
import Prism from "prismjs";

// Adapted from PrismJS/prism#3765 for Unicode operators, declaration names and tactics.
// https://github.com/PrismJS/prism/blob/c1943f760de0b38da36782eb5282577e0db4b65f/components/prism-lean.js
/*
MIT LICENSE

Copyright (c) 2012 Lea Verou

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
const lean: Prism.Grammar = {
  // shortcut: block comments end at the first -/, extend if articles use nested comments.
  comment: { pattern: /--[^\n]*|\/-[\s\S]*?-\//, greedy: true },
  string: {
    pattern: /"(?:\\[\s\S]|[^"\\])*"|'(?:\\.|[^'\\\n])'/,
    greedy: true,
  },
  number: [
    /\b0b[01]+\b/i, // Binary
    /\b0o[0-7]+\b/i, // Octal
    /\b0x[0-9a-f]+\b/i, // Hexadecimal
    { pattern: /(^|\W)-?\d+(?:\.\d+)?(?:e[-+]?\d+)?\b/i, lookbehind: true }, // Regular / Scientific notation
  ],

  "function-definition": {
    pattern:
      /(\b(?:inductive|coinductive|structure|theorem|axiom|abbrev|lemma|def|instance|class|constant)\s+)[\p{L}\p{N}_'.]+/u,
    lookbehind: true,
    alias: "function",
  },

  builtin:
    /\b(?:intro|obtain|refine|simp|only|induction|exact|apply|rw|rfl|cases|constructor|assumption|decide|trivial)\b/,
  "class-name": /\b(?:Type|Prop|Sort|Nat|Int|Real|Bool|String|List)\b|[ℕℤℚℝℂ]/,
  keyword: [
    /\b(?:theorem|lemma|show|have|from|suffices|nomatch|def|class|structure|instance|set_option|initialize|builtin_initialize|example|inductive|coinductive|axiom|constant|universe|universes|variable|variables|import|open|export|theory|prelude|renaming|hiding|exposing|do|by|let|extends|mutual|mut|where|rec|syntax|macro_rules|macro|deriving|fun|section|namespace|end|infix|infixl|infixr|postfix|prefix|notation|abbrev|if|then|else|calc|match|with|for|in|unless|try|catch|finally|return|continue|break|global|local|scoped|partial|unsafe|private|protected|noncomputable)\b/,
    /#(?:print|eval|reduce|check_failure|check)/,
  ],

  decorator: {
    pattern: /@\[[^\]\n]*\]/,
    alias: "keyword",
  },

  operator:
    /:=|=>|->|>>>|<<<|\^\^\^|&&&|\|\|\||\+\+|~~~|<=|>=|==|[∀∃→↔∘∧∨¬≠≤≥∈=<>+*/|%^-]/,
  punctuation: /[(){}[\]⟨⟩,:]/,

  boolean: /\b(?:true|false)\b/,

  important: /\b(?:sorry|admit)\b/,

  quotation: {
    pattern: /`[^(\s]*/, // Remove `(` to avoid capturing parsers
    alias: "symbol",
  },
};

export const highlighter: typeof code_highlighter = (code, lang, ...args) => {
  if (lang !== "lean") return code_highlighter(code, lang, ...args);
  const html = Prism.highlight(code, lean, lang);
  return `<pre class="language-lean"><code class="language-lean">${escapeSvelte(html)}</code></pre>`;
};
