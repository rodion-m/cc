function BBB({
  onDone: A,
  installationStatus: B
}) {
  let Q = I2();
  m_6();
  s0((F, V) => {
    if (V.escape || V.return) {
      A();
    }
  });
  let Z = B?.ideType ?? null;
  let G = lU(Z);
  let Y = wM(Z);
  let I = B?.installedVersion;
  let W = G ? "plugin" : "extension";
  let J = dA.platform === "darwin" ? "Cmd+Q" : "Ctrl+Q";
  let X = dA.platform === "darwin" ? "Cmd+Option+K" : "Ctrl+Alt+K";
  return M8.default.createElement(M8.default.Fragment, null, M8.default.createElement(k, {
    flexDirection: "column"
  }, M8.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "ide",
    paddingLeft: 1,
    paddingRight: 1,
    gap: 1
  }, M8.default.createElement(k, null, M8.default.createElement(O, {
    color: "claude"
  }, "✻ "), M8.default.createElement(k, {
    flexDirection: "column"
  }, M8.default.createElement(O, null, "Welcome to ", M8.default.createElement(O, {
    bold: true
  }, "Claude Code"), " for", " ", M8.default.createElement(O, {
    color: "ide",
    bold: true
  }, Y)), M8.default.createElement(O, {
    color: "secondaryText"
  }, "installed ", W, " v", I))), G && M8.default.createElement(k, {
    marginTop: 1
  }, M8.default.createElement(O, {
    color: "warning"
  }, AA.warning, " Restart ", Y, " (", J, ") to continue (may require multiple restarts)")), M8.default.createElement(k, {
    flexDirection: "column",
    paddingLeft: 1,
    gap: 1
  }, M8.default.createElement(O, null, "• Claude has context of", " ", M8.default.createElement(O, {
    color: "suggestion"
  }, "⧉ open files"), " and", " ", M8.default.createElement(O, {
    color: "suggestion"
  }, "⧉ selected lines")), M8.default.createElement(O, null, "• Review Claude Code's changes", " ", M8.default.createElement(O, {
    color: "diffAddedWord"
  }, "+11"), " ", M8.default.createElement(O, {
    color: "diffRemovedWord"
  }, "-22"), " in the comfort of your IDE"), M8.default.createElement(O, null, "• Cmd+Esc", M8.default.createElement(O, {
    color: "secondaryText"
  }, " for Quick Launch")), M8.default.createElement(O, null, "• ", X, M8.default.createElement(O, {
    color: "secondaryText"
  }, " ", "to reference files or lines in your input")))), M8.default.createElement(k, {
    marginLeft: 3
  }, M8.default.createElement(O, {
    dimColor: true
  }, Q.pending ? M8.default.createElement(M8.default.Fragment, null, "Press ", Q.keyName, " again to exit") : M8.default.createElement(M8.default.Fragment, null, "Press Enter to continue")))));
}