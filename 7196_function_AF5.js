function AF5(A, B) {
  let Q = bk1(B.options.mcpClients);
  if (!Q || A?.lineStart === undefined || !A.text || !A.filePath) {
    return [];
  }
  if (zC(A.filePath)) {
    return [];
  }
  return [{
    type: "selected_lines_in_ide",
    ideName: Q,
    lineStart: A.lineStart,
    lineEnd: A.lineStart + A.lineCount - 1,
    filename: A.filePath,
    content: A.text
  }];
}