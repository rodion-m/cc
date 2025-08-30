renderToolResultMessage(A, B, {
    verbose: Q
  }) {
    let Z = A;
    let G = dD0(Z);
    let I = G > Wx6 ? `${AA.warning} Large MCP response (~${lZ(G)} tokens), this can fill up context quickly` : null;
    let W;
    if (Array.isArray(Z)) {
      let J = Z.map((X, F) => {
        if (X.type === "image") {
          return i8.createElement(k, {
            key: F,
            justifyContent: "space-between",
            overflowX: "hidden",
            width: "100%"
          }, i8.createElement(jA, {
            height: 1
          }, i8.createElement(O, null, "[Image]")));
        }
        let V = X.type === "text" && "text" in X && X.text !== null && X.text !== undefined ? String(X.text) : "";
        return i8.createElement(eK, {
          key: F,
          content: V,
          verbose: Q
        });
      });
      W = i8.createElement(k, {
        flexDirection: "column",
        width: "100%"
      }, J);
    } else if (!Z) {
      W = i8.createElement(k, {
        justifyContent: "space-between",
        overflowX: "hidden",
        width: "100%"
      }, i8.createElement(jA, {
        height: 1
      }, i8.createElement(O, {
        color: "secondaryText"
      }, "(No content)")));
    } else {
      W = i8.createElement(eK, {
        content: Z,
        verbose: Q
      });
    }
    if (I) {
      return i8.createElement(k, {
        flexDirection: "column"
      }, i8.createElement(jA, {
        height: 1
      }, i8.createElement(O, {
        color: "warning"
      }, I)), W);
    }
    return W;
  }