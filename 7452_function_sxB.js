function sxB({
  onSubmit: A,
  defaultSelections: B
}) {
  let [Q, Z] = c3.useState(new Set(B));
  let [G, Y] = c3.useState(0);
  let [I, W] = c3.useState(false);
  let J = [{
    value: "claude",
    label: "@Claude Code",
    description: "Tag @claude in issues and PR comments"
  }, {
    value: "claude-review",
    label: "Claude Code Review",
    description: "Automated code review on new PRs"
  }];
  s0((X, F) => {
    if (F.upArrow) {
      Y(V => V > 0 ? V - 1 : J.length - 1);
      W(false);
    } else if (F.downArrow) {
      Y(V => V < J.length - 1 ? V + 1 : 0);
      W(false);
    } else if (X === " ") {
      let V = J[G]?.value;
      if (V) {
        Z(K => {
          let H = new Set(K);
          if (H.has(V)) {
            H.delete(V);
          } else {
            H.add(V);
          }
          return H;
        });
      }
    } else if (F.return) {
      if (Q.size === 0) {
        W(true);
      } else {
        A(Array.from(Q));
      }
    }
  });
  return c3.default.createElement(c3.default.Fragment, null, c3.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingX: 1,
    width: "100%"
  }, c3.default.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, c3.default.createElement(O, {
    bold: true
  }, "Select GitHub workflows to install"), c3.default.createElement(O, {
    dimColor: true
  }, "We'll create a workflow file in your repository for each one you select."), c3.default.createElement(k, {
    marginTop: 1
  }, c3.default.createElement(O, {
    dimColor: true
  }, "More workflow examples (issue triage, CI fixes, etc.) at:", " ", c3.default.createElement(xe, {
    url: "https://github.com/anthropics/claude-code-action/blob/main/examples/"
  }, "https://github.com/anthropics/claude-code-action/blob/main/examples/")))), c3.default.createElement(k, {
    flexDirection: "column",
    paddingX: 1
  }, J.map((X, F) => {
    let V = Q.has(X.value);
    let K = F === G;
    return c3.default.createElement(k, {
      key: X.value,
      flexDirection: "row",
      marginBottom: F < J.length - 1 ? 1 : 0
    }, c3.default.createElement(k, {
      marginRight: 1,
      minWidth: 2
    }, c3.default.createElement(O, {
      bold: K
    }, V ? "✓" : " ")), c3.default.createElement(k, {
      flexDirection: "column"
    }, c3.default.createElement(O, {
      bold: K
    }, X.label), c3.default.createElement(O, {
      dimColor: true
    }, X.description)));
  }))), c3.default.createElement(k, {
    marginLeft: 2
  }, c3.default.createElement(O, {
    dimColor: true
  }, "↑↓ Navigate · Space to toggle · Enter to confirm")), I && c3.default.createElement(k, {
    marginLeft: 1
  }, c3.default.createElement(O, {
    color: "error"
  }, "You must select at least one workflow to continue")));
}