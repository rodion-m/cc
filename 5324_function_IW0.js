function IW0({
  error: A
}) {
  let B = A.stack ? A.stack.split(`
`).slice(1) : undefined;
  let Q = B ? KP2.parseLine(B[0]) : undefined;
  let Z = VP2(Q?.file);
  let G;
  let Y = 0;
  if (Z && Q?.line && PR1.existsSync(Z)) {
    let I = PR1.readFileSync(Z, "utf8");
    G = XP2(I, Q.line);
    if (G) {
      for (let {
        line: W
      } of G) {
        Y = Math.max(Y, String(W).length);
      }
    }
  }
  return XI.default.createElement(k, {
    flexDirection: "column",
    padding: 1
  }, XI.default.createElement(k, null, XI.default.createElement(O, {
    backgroundColor: "error",
    color: "text"
  }, " ", "ERROR", " "), XI.default.createElement(O, null, " ", A.message)), Q && Z && XI.default.createElement(k, {
    marginTop: 1
  }, XI.default.createElement(O, {
    dimColor: true
  }, Z, ":", Q.line, ":", Q.column)), Q && G && XI.default.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, G.map(({
    line: I,
    value: W
  }) => XI.default.createElement(k, {
    key: I
  }, XI.default.createElement(k, {
    width: Y + 1
  }, XI.default.createElement(O, {
    dimColor: I !== Q.line,
    backgroundColor: I === Q.line ? "error" : undefined,
    color: I === Q.line ? "text" : undefined
  }, String(I).padStart(Y, " "), ":")), XI.default.createElement(O, {
    key: I,
    backgroundColor: I === Q.line ? "error" : undefined,
    color: I === Q.line ? "text" : undefined
  }, " " + W)))), A.stack && XI.default.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, A.stack.split(`
`).slice(1).map(I => {
    let W = KP2.parseLine(I);
    if (!W) {
      return XI.default.createElement(k, {
        key: I
      }, XI.default.createElement(O, {
        dimColor: true
      }, "- "), XI.default.createElement(O, {
        dimColor: true,
        bold: true
      }, I));
    }
    return XI.default.createElement(k, {
      key: I
    }, XI.default.createElement(O, {
      dimColor: true
    }, "- "), XI.default.createElement(O, {
      dimColor: true,
      bold: true
    }, W.function), XI.default.createElement(O, {
      dimColor: true,
      color: "secondaryText"
    }, " ", "(", VP2(W.file) ?? "", ":", W.line, ":", W.column, ")"));
  })));
}