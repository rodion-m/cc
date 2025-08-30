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