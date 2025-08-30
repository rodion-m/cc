async function Kj2(A) {
  let B = LB6(A);
  if (!B) {
    return null;
  }
  let Q = B;
  let Z;
  try {
    if (wB6(Q)) {
      Z = M1().readFileBytesSync(Q);
    } else {
      let J = NB6();
      if (J && Q === EB6(J)) {
        Z = M1().readFileBytesSync(J);
      }
    }
  } catch (J) {
    w1(J);
    return null;
  }
  if (!Z) {
    return null;
  }
  let G = $B6(Q).slice(1).toLowerCase() || "png";
  let {
    buffer: Y
  } = await V71(Z, Z.length, G);
  let I = Y.toString("base64");
  let W = Xj2(I);
  return {
    path: Q,
    base64: I,
    mediaType: W
  };
}