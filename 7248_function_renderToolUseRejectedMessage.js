renderToolUseRejectedMessage({
    file_path: A,
    content: B
  }, {
    columns: Q,
    style: Z,
    verbose: G
  }) {
    try {
      let Y = M1();
      let I = uF5(A) ? A : mF5(BA(), A);
      let W = Y.existsSync(I);
      let J = W ? RJ(I) : "utf-8";
      let X = W ? Y.readFileSync(I, {
        encoding: J
      }) : null;
      let F = X ? "update" : "create";
      let V = mU({
        filePath: A,
        fileContents: X ?? "",
        edits: [{
          old_string: X ?? "",
          new_string: B,
          replace_all: false
        }]
      });
      let K = E9.createElement(k, {
        flexDirection: "row"
      }, E9.createElement(O, {
        color: "error"
      }, "User rejected ", F === "update" ? "update" : "write", " to", " "), E9.createElement(O, {
        bold: true,
        color: "error"
      }, G ? A : fPB(BA(), A)));
      if (Z === "condensed" && !G) {
        return K;
      }
      return E9.createElement(jA, null, E9.createElement(k, {
        flexDirection: "column"
      }, K, GH(V.map(H => E9.createElement(k, {
        flexDirection: "column",
        key: H.newStart
      }, E9.createElement(YH, {
        patch: H,
        dim: true,
        width: Q - 12
      }))), H => E9.createElement(k, {
        key: `ellipsis-${H}`
      }, E9.createElement(O, {
        color: "secondaryText"
      }, "...")))));
    } catch (Y) {
      w1(Y);
      return E9.createElement(k, {
        flexDirection: "column"
      }, E9.createElement(O, null, "  ", "⎿ (No changes)"));
    }
  }