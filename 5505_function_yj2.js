function yj2(A, B) {
  if (A.length <= iB6) {
    return {
      truncatedText: A,
      placeholderContent: ""
    };
  }
  let Q = Math.floor(Pj2 / 2);
  let Z = Math.floor(Pj2 / 2);
  let G = A.slice(0, Q);
  let Y = A.slice(-Z);
  let I = A.slice(Q, -Z);
  let W = YT1(I);
  let X = dB6(B, W);
  return {
    truncatedText: G + X + Y,
    placeholderContent: I
  };
}