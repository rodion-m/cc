async validateInput({
    file_path: A,
    edits: B
  }, Q) {
    for (let Y of B) {
      let I = await KI.validateInput({
        file_path: A,
        old_string: Y.old_string,
        new_string: Y.new_string,
        replace_all: Y.replace_all
      }, Q);
      if (!I.result) {
        return I;
      }
    }
    let Z = P7(A);
    let G = M1();
    if (G.existsSync(Z)) {
      let Y = G.readFileSync(Z, {
        encoding: "utf8"
      });
      let I = sk1(Z, Y, () => {
        let {
          updatedFile: W
        } = fP({
          filePath: Z,
          fileContents: Y,
          edits: NZ1(B)
        });
        return W;
      });
      if (I !== null) {
        return I;
      }
    }
    return {
      result: true
    };
  }