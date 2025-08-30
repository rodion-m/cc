class UA1 extends Map {
  first;
  constructor(A) {
    let B = [];
    let Q;
    let Z;
    let G = 0;
    for (let Y of A) {
      let I = {
        ...Y,
        previous: Z,
        next: undefined,
        index: G
      };
      if (Z) {
        Z.next = I;
      }
      Q ||= I;
      B.push([Y.value, I]);
      G++;
      Z = I;
    }
    super(B);
    this.first = Q;
  }
}