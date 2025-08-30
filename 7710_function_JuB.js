function JuB({
  message: A,
  addMargin: B,
  verbose: Q
}) {
  if (!Q && A.level === "info") {
    return null;
  }
  let Z = A.content;
  return hV.createElement(k, {
    flexDirection: "row",
    marginTop: B && !Q ? 1 : 0,
    width: "100%"
  }, hV.createElement(uN5, {
    content: Z,
    addMargin: B,
    dot: A.level !== "info",
    color: A.level === "warning" ? "warning" : undefined,
    dimColor: A.level !== "warning"
  }));
}