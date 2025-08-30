async function JS6(A, B) {
  let Q = M1().statSync(A);
  let Z = await Q1B();
  let G = M1().readFileBytesSync(A);
  let Y = await Z(G).metadata();
  let I = Y.format || "jpeg";
  let W = Math.floor(B / 0.125);
  let J = Math.floor(W * 0.75);
  return {
    imageBuffer: G,
    metadata: Y,
    format: I,
    maxBytes: J,
    originalSize: Q.size,
    sharp: Z
  };
}