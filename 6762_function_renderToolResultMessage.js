renderToolResultMessage(A, B, {
    verbose: Q
  }) {
    if (!A || A.length === 0) {
      return NV.createElement(k, {
        justifyContent: "space-between",
        overflowX: "hidden",
        width: "100%"
      }, NV.createElement(k, {
        flexDirection: "row"
      }, NV.createElement(O, null, "\xA0\xA0⎿ \xA0"), NV.createElement(O, {
        color: "secondaryText"
      }, "(No resources found)")));
    }
    let Z = JSON.stringify(A, null, 2);
    return NV.createElement(eK, {
      content: Z,
      verbose: Q
    });
  }