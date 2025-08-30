function WmB({
  content: A,
  defaultFilename: B,
  onDone: Q
}) {
  let [, Z] = d7.useState(null);
  let [G, Y] = d7.useState(B);
  let [I, W] = d7.useState(B.length);
  let [J, X] = d7.useState(false);
  let F = I2();
  s0((z, D) => {
    if (D.escape) {
      if (J) {
        X(false);
        Z(null);
      } else {
        Q({
          success: false,
          message: "Export cancelled"
        });
      }
    }
  });
  return d7.default.createElement(k, {
    width: "100%",
    flexDirection: "column"
  }, d7.default.createElement(k, {
    borderStyle: "round",
    borderColor: "permission",
    flexDirection: "column",
    padding: 1,
    width: "100%"
  }, d7.default.createElement(k, null, d7.default.createElement(O, {
    color: "permission",
    bold: true
  }, "Export Conversation")), !J ? d7.default.createElement(d7.default.Fragment, null, d7.default.createElement(k, {
    marginTop: 1
  }, d7.default.createElement(O, {
    dimColor: true
  }, "Select export method:")), d7.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, d7.default.createElement(SA, {
    options: [{
      label: "Copy to clipboard",
      value: "clipboard",
      description: "Copy the conversation to your system clipboard"
    }, {
      label: "Save to file",
      value: "file",
      description: "Save the conversation to a file in the current directory"
    }],
    onChange: z => {
      if (z === "clipboard") {
        if (YmB(A)) {
          Q({
            success: true,
            message: "Conversation copied to clipboard"
          });
        } else {
          Q({
            success: false,
            message: ImB()
          });
        }
      } else if (z === "file") {
        Z("file");
        X(true);
      }
    },
    onCancel: () => Q({
      success: false,
      message: "Export cancelled"
    })
  }))) : d7.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, d7.default.createElement(O, null, "Enter filename:"), d7.default.createElement(k, {
    flexDirection: "row",
    gap: 1,
    marginTop: 1
  }, d7.default.createElement(O, null, ">"), d7.default.createElement(g6, {
    value: G,
    onChange: Y,
    onSubmit: () => {
      let z = G.endsWith(".txt") ? G : G.replace(/\.[^.]+$/, "") + ".txt";
      let D = BM5(BA(), z);
      try {
        M1().writeFileSync(D, A, {
          encoding: "utf-8",
          flush: true
        });
        Q({
          success: true,
          message: `Conversation exported to: ${z}`
        });
      } catch (C) {
        Q({
          success: false,
          message: `Failed to export conversation: ${C instanceof Error ? C.message : "Unknown error"}`
        });
      }
    },
    focus: true,
    showCursor: true,
    columns: process.stdout.columns || 80,
    cursorOffset: I,
    onChangeCursorOffset: W
  })))), d7.default.createElement(k, {
    marginLeft: 2
  }, J ? d7.default.createElement(O, {
    dimColor: true
  }, "Enter to save · Esc to go back") : d7.default.createElement(d7.default.Fragment, null, F.pending ? d7.default.createElement(O, {
    dimColor: true
  }, "Press ", F.keyName, " again to exit") : d7.default.createElement(O, {
    dimColor: true
  }, "Esc to cancel"))));
}