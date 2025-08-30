function Pb1({
  todos: A
}) {
  if (A.length === 0) {
    return null;
  }
  return JS.createElement(k, {
    flexDirection: "column"
  }, A.map((B, Q) => {
    let Z = B.status === "completed" ? AA.checkboxOn : AA.checkboxOff;
    return JS.createElement(k, {
      key: Q
    }, JS.createElement(O, {
      color: B.status === "completed" ? "secondaryText" : undefined
    }, Z, " "), JS.createElement(O, {
      bold: B.status === "in_progress",
      color: B.status === "in_progress" ? "permission" : undefined,
      dimColor: B.status === "completed",
      strikethrough: B.status === "completed"
    }, B.content));
  }));
}