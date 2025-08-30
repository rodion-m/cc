function uQ6(A) {
  let B = typeof A === "function" ? A : A.fetch;
  let Q = Oy2.get(B);
  if (Q) {
    return Q;
  }
  let Z = (async () => {
    try {
      let G = "Response" in B ? B.Response : (await B("data:,")).constructor;
      let Y = new FormData();
      if (Y.toString() === (await new G(Y).text())) {
        return false;
      }
      return true;
    } catch {
      return true;
    }
  })();
  Oy2.set(B, Z);
  return Z;
}