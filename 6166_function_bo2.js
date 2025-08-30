function bo2(A, B, Q, Z, G) {
  let Y = B.href;
  let I = B.title || null;
  let W = A[1].replace(G.other.outputLinkReplace, "$1");
  if (A[0].charAt(0) !== "!") {
    Z.state.inLink = true;
    let J = {
      type: "link",
      raw: Q,
      href: Y,
      title: I,
      text: W,
      tokens: Z.inlineTokens(W)
    };
    Z.state.inLink = false;
    return J;
  }
  return {
    type: "image",
    raw: Q,
    href: Y,
    title: I,
    text: W
  };
}