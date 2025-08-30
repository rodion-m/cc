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