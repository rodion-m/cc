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