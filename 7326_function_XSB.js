function XSB({
  errors: A
}) {
  let [B] = pB();
  if (A.length === 0) {
    return null;
  }
  let Q = A.reduce((G, Y) => {
    let I = Y.file || "(file not specified)";
    if (!G[I]) {
      G[I] = [];
    }
    G[I].push(Y);
    return G;
  }, {});
  let Z = Object.keys(Q).sort();
  return EY.createElement(k, {
    flexDirection: "column",
    marginTop: 1,
    marginBottom: 1
  }, EY.createElement(O, {
    bold: true
  }, "Invalid Settings"), Z.map(G => {
    let Y = Q[G] || [];
    Y.sort((X, F) => {
      if (!X.path && F.path) {
        return -1;
      }
      if (X.path && !F.path) {
        return 1;
      }
      return (X.path || "").localeCompare(F.path || "");
    });
    let I = zV5(Y);
    let W = new Map();
    Y.forEach(X => {
      if (X.suggestion || X.docLink) {
        let F = `${X.suggestion || ""}|${X.docLink || ""}`;
        if (!W.has(F)) {
          W.set(F, {
            suggestion: X.suggestion,
            docLink: X.docLink
          });
        }
      }
    });
    let J = JSB(I, {
      showValues: true,
      themeName: B,
      treeCharColors: {
        treeChar: "secondaryText",
        key: "text",
        value: "secondaryText"
      }
    });
    return EY.createElement(k, {
      key: G,
      flexDirection: "column"
    }, EY.createElement(O, null, G), EY.createElement(k, {
      marginLeft: 1
    }, EY.createElement(O, {
      color: "secondaryText"
    }, J)), W.size > 0 && EY.createElement(k, {
      flexDirection: "column",
      marginTop: 1
    }, Array.from(W.values()).map((X, F) => EY.createElement(k, {
      key: `suggestion-pair-${F}`,
      flexDirection: "column",
      marginBottom: 1
    }, X.suggestion && EY.createElement(O, {
      color: "secondaryText",
      wrap: "wrap"
    }, X.suggestion), X.docLink && EY.createElement(O, {
      color: "secondaryText",
      wrap: "wrap"
    }, "Learn more: ", X.docLink)))));
  }));
}