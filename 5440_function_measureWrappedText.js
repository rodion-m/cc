measureWrappedText() {
    let A = d81(this.text, this.columns, {
      hard: true,
      trim: false
    });
    let B = [];
    let Q = 0;
    let Z = -1;
    let G = A.split(`
`);
    for (let Y = 0; Y < G.length; Y++) {
      let I = G[Y];
      let W = J => Y === 0 || J > 0 && this.text[J - 1] === `
`;
      if (I.length === 0) {
        Z = this.text.indexOf(`
`, Z + 1);
        if (Z !== -1) {
          let J = Z;
          let X = true;
          B.push(new xR1(I, J, W(J), true));
        } else {
          let J = this.text.length;
          B.push(new xR1(I, J, W(J), false));
        }
      } else {
        let J = this.text.indexOf(I, Q);
        if (J === -1) {
          throw new Error("Failed to find wrapped line in text");
        }
        Q = J + I.length;
        let X = J + I.length;
        let F = X < this.text.length && this.text[X] === `
`;
        if (F) {
          Z = X;
        }
        B.push(new xR1(I, J, W(J), F));
      }
    }
    return B;
  }