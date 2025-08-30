renderToolResultMessage(A, B, {
    verbose: Q
  }) {
    switch (A.type) {
      case "image":
        {
          let {
            originalSize: Z
          } = A.file;
          let G = PJ(Z);
          return H6.createElement(jA, {
            height: 1
          }, H6.createElement(O, null, "Read image (", G, ")"));
        }
      case "notebook":
        {
          let {
            cells: Z
          } = A.file;
          if (!Z || Z.length < 1) {
            return H6.createElement(O, {
              color: "error"
            }, "No cells found in notebook");
          }
          return H6.createElement(jA, {
            height: 1
          }, H6.createElement(O, null, "Read ", H6.createElement(O, {
            bold: true
          }, Z.length), " cells"));
        }
      case "pdf":
        {
          let {
            originalSize: Z
          } = A.file;
          let G = PJ(Z);
          return H6.createElement(jA, {
            height: 1
          }, H6.createElement(O, null, "Read PDF (", G, ")"));
        }
      case "text":
        {
          let {
            filePath: Z,
            content: G,
            numLines: Y
          } = A.file;
          let I = G || "(No content)";
          if (Q) {
            return H6.createElement(jA, null, H6.createElement(ZH, {
              code: I,
              language: J1B(Z).slice(1)
            }));
          }
          return H6.createElement(jA, {
            height: 1
          }, H6.createElement(O, null, "Read ", H6.createElement(O, {
            bold: true
          }, Y), " ", Y === 1 ? "line" : "lines", " ", Y > 0 && H6.createElement(et, null)));
        }
    }
  }