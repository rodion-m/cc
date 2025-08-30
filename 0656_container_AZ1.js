class AZ1 {
  options;
  parser;
  constructor(A) {
    this.options = A || lu;
  }
  space(A) {
    return "";
  }
  code({
    text: A,
    lang: B,
    escaped: Q
  }) {
    let Z = (B || "").match(CV.notSpaceStart)?.[0];
    let G = `${A.replace(CV.endingNewline, "")}
`;
    if (!Z) {
      return `${"<pre><code>" + (Q ? G : zM(G, true))}</code></pre>
`;
    }
    return `${"<pre><code class=\"language-" + zM(Z) + "\">" + (Q ? G : zM(G, true))}</code></pre>
`;
  }
  blockquote({
    tokens: A
  }) {
    return `<blockquote>
${this.parser.parse(A)}</blockquote>
`;
  }
  html({
    text: A
  }) {
    return A;
  }
  heading({
    tokens: A,
    depth: B
  }) {
    return `<h${B}>${this.parser.parseInline(A)}</h${B}>
`;
  }
  hr(A) {
    return `<hr>
`;
  }
  list(A) {
    let {
      ordered: B,
      start: Q
    } = A;
    let Z = "";
    for (let I = 0; I < A.items.length; I++) {
      let W = A.items[I];
      Z += this.listitem(W);
    }
    let G = B ? "ol" : "ul";
    let Y = B && Q !== 1 ? " start=\"" + Q + "\"" : "";
    return `${"<" + G + Y}>
${Z}</${G}>
`;
  }
  listitem(A) {
    let B = "";
    if (A.task) {
      let Q = this.checkbox({
        checked: !!A.checked
      });
      if (A.loose) {
        if (A.tokens[0]?.type === "paragraph") {
          A.tokens[0].text = Q + " " + A.tokens[0].text;
          if (A.tokens[0].tokens && A.tokens[0].tokens.length > 0 && A.tokens[0].tokens[0].type === "text") {
            A.tokens[0].tokens[0].text = Q + " " + zM(A.tokens[0].tokens[0].text);
            A.tokens[0].tokens[0].escaped = true;
          }
        } else {
          A.tokens.unshift({
            type: "text",
            raw: Q + " ",
            text: Q + " ",
            escaped: true
          });
        }
      } else {
        B += Q + " ";
      }
    }
    B += this.parser.parse(A.tokens, !!A.loose);
    return `<li>${B}</li>
`;
  }
  checkbox({
    checked: A
  }) {
    return "<input " + (A ? "checked=\"\" " : "") + "disabled=\"\" type=\"checkbox\">";
  }
  paragraph({
    tokens: A
  }) {
    return `<p>${this.parser.parseInline(A)}</p>
`;
  }
  table(A) {
    let B = "";
    let Q = "";
    for (let G = 0; G < A.header.length; G++) {
      Q += this.tablecell(A.header[G]);
    }
    B += this.tablerow({
      text: Q
    });
    let Z = "";
    for (let G = 0; G < A.rows.length; G++) {
      let Y = A.rows[G];
      Q = "";
      for (let I = 0; I < Y.length; I++) {
        Q += this.tablecell(Y[I]);
      }
      Z += this.tablerow({
        text: Q
      });
    }
    if (Z) {
      Z = `<tbody>${Z}</tbody>`;
    }
    return `<table>
<thead>
${B}</thead>
${Z}</table>
`;
  }
  tablerow({
    text: A
  }) {
    return `<tr>
${A}</tr>
`;
  }
  tablecell(A) {
    let B = this.parser.parseInline(A.tokens);
    let Q = A.header ? "th" : "td";
    return `${(A.align ? `<${Q} align="${A.align}">` : `<${Q}>`) + B}</${Q}>
`;
  }
  strong({
    tokens: A
  }) {
    return `<strong>${this.parser.parseInline(A)}</strong>`;
  }
  em({
    tokens: A
  }) {
    return `<em>${this.parser.parseInline(A)}</em>`;
  }
  codespan({
    text: A
  }) {
    return `<code>${zM(A, true)}</code>`;
  }
  br(A) {
    return "<br>";
  }
  del({
    tokens: A
  }) {
    return `<del>${this.parser.parseInline(A)}</del>`;
  }
  link({
    href: A,
    title: B,
    tokens: Q
  }) {
    let Z = this.parser.parseInline(Q);
    let G = xo2(A);
    if (G === null) {
      return Z;
    }
    A = G;
    let Y = "<a href=\"" + A + "\"";
    if (B) {
      Y += " title=\"" + zM(B) + "\"";
    }
    Y += ">" + Z + "</a>";
    return Y;
  }
  image({
    href: A,
    title: B,
    text: Q
  }) {
    let Z = xo2(A);
    if (Z === null) {
      return zM(Q);
    }
    A = Z;
    let G = `<img src="${A}" alt="${Q}"`;
    if (B) {
      G += ` title="${zM(B)}"`;
    }
    G += ">";
    return G;
  }
  text(A) {
    if ("tokens" in A && A.tokens) {
      return this.parser.parseInline(A.tokens);
    } else if ("escaped" in A && A.escaped) {
      return A.text;
    } else {
      return zM(A.text);
    }
  }
}