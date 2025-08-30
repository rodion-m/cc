renderToolResultMessage({
    mode: A = "files_with_matches",
    filenames: B,
    numFiles: Q,
    content: Z,
    numLines: G,
    numMatches: Y
  }, I, {
    verbose: W
  }) {
    if (A === "content") {
      return fG.default.createElement(nR0, {
        count: G ?? 0,
        countLabel: "lines",
        content: Z,
        verbose: W
      });
    }
    if (A === "count") {
      return fG.default.createElement(nR0, {
        count: Y ?? 0,
        countLabel: "matches",
        secondaryCount: Q,
        secondaryLabel: "files",
        content: Z,
        verbose: W
      });
    }
    let J = B.map(X => X).join(`
`);
    return fG.default.createElement(nR0, {
      count: Q,
      countLabel: "files",
      content: J,
      verbose: W
    });
  }