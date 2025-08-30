autolink(A) {
    let B = this.rules.inline.autolink.exec(A);
    if (B) {
      let Q;
      let Z;
      if (B[2] === "@") {
        Q = B[1];
        Z = "mailto:" + Q;
      } else {
        Q = B[1];
        Z = Q;
      }
      return {
        type: "link",
        raw: B[0],
        text: Q,
        href: Z,
        tokens: [{
          type: "text",
          raw: Q,
          text: Q
        }]
      };
    }
  }