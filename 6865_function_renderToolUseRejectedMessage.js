renderToolUseRejectedMessage({
    file_path: A,
    edits: B
  }, {
    style: Q,
    verbose: Z
  }) {
    try {
      let G = M1().existsSync(A) ? M1().readFileSync(A, {
        encoding: "utf8"
      }) : "";
      let {
        patch: Y
      } = fP({
        filePath: A,
        fileContents: G,
        edits: NZ1(B)
      });
      return Wm.createElement(jy1, {
        file_path: A,
        operation: HQB(B) ? "write" : "update",
        patch: Y,
        style: Q,
        verbose: Z
      });
    } catch (G) {
      w1(G);
      return Wm.createElement(jA, {
        height: 1
      }, Wm.createElement(O, null, "(No changes)"));
    }
  }