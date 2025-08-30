renderToolUseRejectedMessage({
    file_path: A,
    old_string: B,
    new_string: Q,
    replace_all: Z = false
  }, {
    style: G,
    verbose: Y
  }) {
    try {
      let I = M1().existsSync(A) ? M1().readFileSync(A, {
        encoding: "utf8"
      }) : "";
      let W = ze(I, B) || B;
      let {
        patch: J
      } = Lz0({
        filePath: A,
        fileContents: I,
        oldString: W,
        newString: Q,
        replaceAll: Z
      });
      return LV.createElement(jy1, {
        file_path: A,
        operation: B === "" ? "write" : "update",
        patch: J,
        style: G,
        verbose: Y
      });
    } catch (I) {
      w1(I);
      return LV.createElement(jA, {
        height: 1
      }, LV.createElement(O, null, "(No changes)"));
    }
  }