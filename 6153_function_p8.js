function p8(A, B = "") {
  let Q = typeof A === "string" ? A : A.source;
  let Z = {
    replace: (G, Y) => {
      let I = typeof Y === "string" ? Y : Y.source;
      I = I.replace(CV.caret, "$1");
      Q = Q.replace(G, I);
      return Z;
    },
    getRegex: () => {
      return new RegExp(Q, B);
    }
  };
  return Z;
}