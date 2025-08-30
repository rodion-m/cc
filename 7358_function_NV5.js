function NV5({
  mode: A
}) {
  switch (A) {
    case "tool-input":
      return M2.createElement(LV5, null);
    case "tool-use":
      return M2.createElement(k, {
        flexWrap: "wrap",
        flexGrow: 0,
        height: 1,
        width: 2
      }, M2.createElement(O, {
        dimColor: true
      }, "⚒"));
    case "responding":
      return M2.createElement(k, {
        width: 2
      }, M2.createElement(O, {
        dimColor: true
      }, AA.arrowDown));
    case "thinking":
      return M2.createElement(k, {
        width: 2
      }, M2.createElement(O, {
        dimColor: true
      }, AA.arrowDown));
    case "requesting":
      return M2.createElement(k, {
        width: 2
      }, M2.createElement(O, {
        dimColor: true
      }, AA.arrowUp));
  }
}