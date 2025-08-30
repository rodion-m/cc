function ixB({
  error: A,
  errorReason: B,
  errorInstructions: Q
}) {
  return eI.default.createElement(eI.default.Fragment, null, eI.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingX: 1
  }, eI.default.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, eI.default.createElement(O, {
    bold: true
  }, "Install GitHub App")), eI.default.createElement(O, {
    color: "error"
  }, "Error: ", A), B && eI.default.createElement(k, {
    marginTop: 1
  }, eI.default.createElement(O, {
    dimColor: true
  }, "Reason: ", B)), Q && Q.length > 0 && eI.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, eI.default.createElement(O, {
    dimColor: true
  }, "How to fix:"), Q.map((Z, G) => eI.default.createElement(k, {
    key: G,
    marginLeft: 2
  }, eI.default.createElement(O, {
    dimColor: true
  }, "• "), eI.default.createElement(O, null, Z)))), eI.default.createElement(k, {
    marginTop: 1
  }, eI.default.createElement(O, {
    dimColor: true
  }, "For manual setup instructions, see:", " ", eI.default.createElement(O, {
    color: "claude"
  }, GO)))), eI.default.createElement(k, {
    marginLeft: 3
  }, eI.default.createElement(O, {
    dimColor: true
  }, "Press any key to exit")));
}