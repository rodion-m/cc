async validateInput({
    file_path: A,
    offset: B,
    limit: Q
  }) {
    let Z = M1();
    let G = Uh(A);
    if (zC(G)) {
      return {
        result: false,
        message: "File is in a directory that is ignored by your project configuration.",
        errorCode: 1
      };
    }
    if (!Z.existsSync(G)) {
      let F = tz1(G);
      let V = "File does not exist.";
      let K = BA();
      let H = KQ();
      if (K !== H) {
        V += ` Current working directory: ${K}`;
      }
      if (F) {
        V += ` Did you mean ${F}?`;
      }
      return {
        result: false,
        message: V,
        errorCode: 2
      };
    }
    let I = Z.statSync(G).size;
    let W = oH0.extname(G).toLowerCase();
    if (ZS6.has(W.slice(1)) && (!vi() || !qz1(W))) {
      return {
        result: false,
        message: `This tool cannot read binary files. The file appears to be a binary ${W} file. Please use appropriate tools for binary file analysis.`,
        errorCode: 4
      };
    }
    if (I === 0) {
      if (Dy1.has(W.slice(1))) {
        return {
          result: false,
          message: "Empty image files cannot be processed.",
          errorCode: 5
        };
      }
    }
    let J = W === ".ipynb";
    let X = vi() && qz1(W);
    if (!Dy1.has(W.slice(1)) && !J && !X) {
      if (I > Cy1 && !B && !Q) {
        return {
          result: false,
          message: tH0(I),
          meta: {
            fileSize: I
          },
          errorCode: 6
        };
      }
    }
    return {
      result: true
    };
  }