url(A) {
    let B;
    if (B = this.rules.inline.url.exec(A)) {
      let Q;
      let Z;
      if (B[2] === "@") {
        Q = B[0];
        Z = "mailto:" + Q;
      } else {
        let G;
        do {
          G = B[0];
          B[0] = this.rules.inline._backpedal.exec(B[0])?.[0] ?? "";
        } while (G !== B[0]);
        Q = B[0];
        if (B[1] === "www.") {
          Z = "http://" + B[0];
        } else {
          Z = B[0];
        }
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