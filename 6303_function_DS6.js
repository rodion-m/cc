async function DS6(A, B) {
  try {
    let Z = M1().statSync(A).size;
    if (Z === 0) {
      throw new Error(`Image file is empty: ${A}`);
    }
    let G = M1().readFileBytesSync(A);
    let {
      buffer: Y,
      mediaType: I
    } = await V71(G, Z, B);
    return Sx(Y, I, Z);
  } catch (Q) {
    w1(Q);
    let Z = M1().statSync(A).size;
    let G = B === "jpg" ? "jpeg" : B;
    return Sx(M1().readFileBytesSync(A), G, Z);
  }
}