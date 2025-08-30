function jr2(A) {
  let B = null;
  let Q = "";
  A.on("data", G => {
    if (B) {
      B.write(G);
    } else {
      Q += G;
    }
  });
  let Z = () => Q;
  return {
    get: Z,
    asStream() {
      B = new cq6({
        highWaterMark: 10485760
      });
      B.write(Z());
      Q = "";
      return B;
    }
  };
}