function nP5(A) {
  switch (A) {
    case "network":
      return x9.default.createElement(k, {
        marginY: 1,
        flexDirection: "column"
      }, x9.default.createElement(O, {
        dimColor: true
      }, "Check your internet connection"));
    case "auth":
      return x9.default.createElement(k, {
        marginY: 1,
        flexDirection: "column"
      }, x9.default.createElement(O, {
        dimColor: true
      }, "Teleport requires a Claude account"), x9.default.createElement(O, {
        dimColor: true
      }, "Run ", x9.default.createElement(O, {
        bold: true
      }, "/login"), " and select \"Claude account with subscription\""));
    case "api":
      return x9.default.createElement(k, {
        marginY: 1,
        flexDirection: "column"
      }, x9.default.createElement(O, {
        dimColor: true
      }, "Sorry, Claude encountered an error"));
    case "other":
      return x9.default.createElement(k, {
        marginY: 1,
        flexDirection: "row"
      }, x9.default.createElement(O, {
        dimColor: true
      }, "Sorry, Claude Code encountered an error"));
  }
}