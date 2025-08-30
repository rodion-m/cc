renderToolResultMessage({
    filePath: A,
    content: B,
    structuredPatch: Q,
    type: Z
  }, G, {
    style: Y,
    verbose: I
  }) {
    switch (Z) {
      case "create":
        {
          let W = B || "(No content)";
          let J = B.split(fF5).length;
          let X = J - hPB;
          let F = E9.createElement(O, null, "Wrote ", E9.createElement(O, {
            bold: true
          }, J), " lines to", " ", E9.createElement(O, {
            bold: true
          }, I ? A : fPB(BA(), A)));
          if (Y === "condensed" && !I) {
            return F;
          }
          return E9.createElement(jA, null, E9.createElement(k, {
            flexDirection: "column"
          }, F, E9.createElement(k, {
            flexDirection: "column"
          }, E9.createElement(ZH, {
            code: I ? W : W.split(`
`).slice(0, hPB).filter(V => V.trim() !== "").join(`
`),
            language: gF5(A).slice(1)
          }), !I && X > 0 && E9.createElement(O, {
            color: "secondaryText"
          }, "… +", X, " ", X === 1 ? "line" : "lines", " ", J > 0 && E9.createElement(et, null)))));
        }
      case "update":
        return E9.createElement(Py1, {
          filePath: A,
          structuredPatch: Q,
          verbose: I
        });
    }
  }