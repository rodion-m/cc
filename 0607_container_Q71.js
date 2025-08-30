class Q71 {
  width;
  height;
  operations = [];
  charCache = {};
  styledCharsToStringCache = {};
  constructor(A) {
    let {
      width: B,
      height: Q
    } = A;
    this.width = B;
    this.height = Q;
  }
  write(A, B, Q, Z) {
    let {
      transformers: G
    } = Z;
    if (!Q) {
      return;
    }
    this.operations.push({
      type: "write",
      x: A,
      y: B,
      text: Q,
      transformers: G
    });
  }
  clip(A) {
    this.operations.push({
      type: "clip",
      clip: A
    });
  }
  unclip() {
    this.operations.push({
      type: "unclip"
    });
  }
  get() {
    let A = [];
    for (let Z = 0; Z < this.height; Z++) {
      let G = [];
      for (let Y = 0; Y < this.width; Y++) {
        G.push({
          type: "char",
          value: " ",
          fullWidth: false,
          styles: []
        });
      }
      A.push(G);
    }
    let B = [];
    for (let Z of this.operations) {
      if (Z.type === "clip") {
        B.push(Z.clip);
      }
      if (Z.type === "unclip") {
        B.pop();
      }
      if (Z.type === "write") {
        let {
          text: G,
          transformers: Y
        } = Z;
        let {
          x: I,
          y: W
        } = Z;
        let J = G.split(`
`);
        let X = B.at(-1);
        if (X) {
          let V = typeof X?.x1 === "number" && typeof X?.x2 === "number";
          let K = typeof X?.y1 === "number" && typeof X?.y2 === "number";
          if (V) {
            let H = Oo(G);
            if (I + H < X.x1 || I > X.x2) {
              continue;
            }
          }
          if (K) {
            let H = J.length;
            if (W + H < X.y1 || W > X.y2) {
              continue;
            }
          }
          if (V) {
            J = J.map(H => {
              let z = I < X.x1 ? X.x1 - I : 0;
              let D = B3(H);
              let C = I + D > X.x2 ? X.x2 - I : D;
              return uI0(H, z, C);
            });
            if (I < X.x1) {
              I = X.x1;
            }
          }
          if (K) {
            let H = W < X.y1 ? X.y1 - W : 0;
            let z = J.length;
            let D = W + z > X.y2 ? X.y2 - W : z;
            J = J.slice(H, D);
            if (W < X.y1) {
              W = X.y1;
            }
          }
        }
        let F = 0;
        for (let [V, K] of J.entries()) {
          let H = A[W + F];
          if (!H) {
            continue;
          }
          for (let C of Y) {
            K = C(K, V);
          }
          if (!Object.prototype.hasOwnProperty.call(this.charCache, K)) {
            this.charCache[K] = yT2(_T2(K));
          }
          let z = this.charCache[K];
          let D = I;
          for (let C of z) {
            H[D] = C;
            let w = C.fullWidth || C.value.length > 1;
            if (w) {
              H[D + 1] = {
                type: "char",
                value: "",
                fullWidth: false,
                styles: C.styles
              };
            }
            D += w ? 2 : 1;
          }
          F++;
        }
      }
    }
    return {
      output: A.map(Z => {
        let G = Z.filter(I => I !== undefined);
        let Y = JSON.stringify(G);
        if (!Object.prototype.hasOwnProperty.call(this.styledCharsToStringCache, Y)) {
          let I = kT2(G).trimEnd();
          this.styledCharsToStringCache[Y] = I;
        }
        return this.styledCharsToStringCache[Y];
      }).join(`
`),
      height: A.length
    };
  }
}