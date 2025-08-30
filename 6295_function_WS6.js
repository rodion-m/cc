async function WS6(A, B) {
  try {
    let Q = await JS6(A, B);
    let Z = await XS6(Q);
    if (Z) {
      return Z;
    }
    if (Q.format === "png") {
      let Y = await VS6(Q);
      if (Y) {
        return Y;
      }
    }
    let G = await KS6(Q, 50);
    if (G) {
      return G;
    }
    return await HS6(Q);
  } catch (Q) {
    w1(Q);
    return await zS6(A);
  }
}