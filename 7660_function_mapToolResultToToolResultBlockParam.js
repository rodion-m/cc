mapToolResultToToolResultBlockParam({
    mode: A = "files_with_matches",
    numFiles: B,
    filenames: Q,
    content: Z,
    numLines: G,
    numMatches: Y
  }, I) {
    if (A === "content") {
      let X = pR0(Z || "No matches found");
      return {
        tool_use_id: I,
        type: "tool_result",
        content: X
      };
    }
    if (A === "count") {
      let F = pR0(Z || "No matches found");
      let V = Y ?? 0;
      let K = B ?? 0;
      let H = `

Found ${V} total ${V === 1 ? "occurrence" : "occurrences"} across ${K} ${K === 1 ? "file" : "files"}.`;
      return {
        tool_use_id: I,
        type: "tool_result",
        content: F + H
      };
    }
    if (B === 0) {
      return {
        tool_use_id: I,
        type: "tool_result",
        content: "No files found"
      };
    }
    let W = `Found ${B} file${B === 1 ? "" : "s"}
${Q.join(`
`)}`;
    let J = pR0(W);
    return {
      tool_use_id: I,
      type: "tool_result",
      content: J
    };
  }