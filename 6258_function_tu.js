function tu({
  content: A,
  verbose: B
}) {
  let {
    stdout: Q,
    stderr: Z,
    summary: G,
    isImage: Y,
    returnCodeInterpretation: I,
    backgroundTaskId: W
  } = A;
  let [J] = pB();
  if (Y) {
    return HF.default.createElement(jA, {
      height: 1
    }, HF.default.createElement(O, {
      color: "secondaryText"
    }, "[Image data detected and sent to Claude]"));
  }
  if (G) {
    if (!B) {
      return HF.default.createElement(k, {
        flexDirection: "column"
      }, HF.default.createElement(eK, {
        content: YX(G, J),
        verbose: false
      }));
    }
    return HF.default.createElement(k, {
      flexDirection: "column"
    }, HF.default.createElement(eK, {
      content: G,
      verbose: B
    }), (Q !== "" || Z !== "") && HF.default.createElement(k, {
      flexDirection: "column",
      marginTop: 1
    }, HF.default.createElement(O, {
      bold: true
    }, "=== Original Output ==="), Q !== "" ? HF.default.createElement(eK, {
      content: Q,
      verbose: B
    }) : null, Z !== "" ? HF.default.createElement(eK, {
      content: Z,
      verbose: B,
      isError: true
    }) : null));
  }
  return HF.default.createElement(k, {
    flexDirection: "column"
  }, Q !== "" ? HF.default.createElement(eK, {
    content: Q,
    verbose: B
  }) : null, Z !== "" ? HF.default.createElement(eK, {
    content: Z,
    verbose: B,
    isError: true
  }) : null, Q === "" && Z === "" ? HF.default.createElement(jA, {
    height: 1
  }, HF.default.createElement(O, {
    color: "secondaryText"
  }, W ? "Running in the background (down arrow to manage)" : I || "(No content)")) : null);
}