renderToolResultMessage(A, B, {
    verbose: Q
  }) {
    if (!A || !A.contents || A.contents.length === 0) {
      return ez.createElement(k, {
        justifyContent: "space-between",
        overflowX: "hidden",
        width: "100%"
      }, ez.createElement(jA, {
        height: 1
      }, ez.createElement(O, {
        color: "secondaryText"
      }, "(No content)")));
    }
    let Z = JSON.stringify(A, null, 2);
    return ez.createElement(eK, {
      content: Z,
      verbose: Q
    });
  }