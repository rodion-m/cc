render(A, B, Q) {
    let {
      line: Z,
      column: G
    } = this.getPosition();
    return this.measuredText.getWrappedText().map((Y, I, W) => {
      let J = Y;
      if (B && I === W.length - 1) {
        let z = Math.max(0, Y.length - 6);
        J = B.repeat(z) + Y.slice(z);
      }
      if (Z !== I) {
        return J.trimEnd();
      }
      let X = this.measuredText.displayWidthToStringIndex(J, G);
      let F = Array.from(KW0.segment(J)).map(({
        segment: z,
        index: D
      }) => ({
        segment: z,
        index: D
      }));
      let V = "";
      let K = A;
      let H = "";
      for (let {
        segment: z,
        index: D
      } of F) {
        let C = D + z.length;
        if (C <= X) {
          V += z;
        } else if (D < X && C > X) {
          K = z;
        } else if (D === X) {
          K = z;
        } else {
          H += z;
        }
      }
      return V + Q(K) + H.trimEnd();
    }).join(`
`);
  }