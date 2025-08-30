function IuB({
  attachment: A,
  verbose: B
}) {
  if (A.files.length === 0) {
    return null;
  }
  let Q = A.files.reduce((G, Y) => G + Y.diagnostics.length, 0);
  let Z = A.files.length;
  if (B) {
    return XO.default.createElement(k, {
      flexDirection: "column"
    }, A.files.map((G, Y) => XO.default.createElement(XO.default.Fragment, {
      key: Y
    }, XO.default.createElement(jA, null, XO.default.createElement(O, {
      color: "secondaryText",
      wrap: "wrap"
    }, o1.bold(hN5(BA(), G.uri.replace("file://", "").replace("_claude_fs_right:", ""))), " ", o1.dim(G.uri.startsWith("file://") ? "(file://)" : G.uri.startsWith("_claude_fs_right:") ? "(claude_fs_right)" : `(${G.uri.split(":")[0]})`), ":")), G.diagnostics.map((I, W) => XO.default.createElement(jA, {
      key: W
    }, XO.default.createElement(O, {
      color: "secondaryText",
      wrap: "wrap"
    }, "  ", jw.getSeveritySymbol(I.severity), " [Line ", I.range.start.line + 1, ":", I.range.start.character + 1, "] ", I.message, I.code ? ` [${I.code}]` : "", I.source ? ` (${I.source})` : ""))))));
  } else {
    return XO.default.createElement(jA, null, XO.default.createElement(O, {
      color: "secondaryText",
      wrap: "wrap"
    }, `Found ${o1.bold(Q)} new diagnostic ${Q === 1 ? "issue" : "issues"} in ${Z} ${Z === 1 ? "file" : "files"} (ctrl-r to expand)`));
  }
}