function VpB({
  onStashAndContinue: A,
  onCancel: B
}) {
  let [Q, Z] = s8.useState(null);
  let G = Q !== null ? [...Q.tracked, ...Q.untracked] : [];
  let [Y, I] = s8.useState(true);
  let [W, J] = s8.useState(false);
  let [X, F] = s8.useState(null);
  s8.useEffect(() => {
    (async () => {
      try {
        let D = await or1();
        Z(D);
      } catch (D) {
        let C = D instanceof Error ? D.message : String(D);
        zA(`Error getting changed files: ${C}`);
        F("Failed to get changed files");
      } finally {
        I(false);
      }
    })();
  }, []);
  let V = async () => {
    J(true);
    try {
      x1("Stashing changes before teleport...");
      if (await cXA("Teleport auto-stash")) {
        x1("Successfully stashed changes");
        A();
      } else {
        F("Failed to stash changes");
      }
    } catch (z) {
      let D = z instanceof Error ? z.message : String(z);
      zA(`Error stashing changes: ${D}`);
      F("Failed to stash changes");
    } finally {
      J(false);
    }
  };
  let K = z => {
    if (z === "stash") {
      V();
    } else {
      B();
    }
  };
  if (Y) {
    return s8.default.createElement(k, {
      flexDirection: "column",
      padding: 1
    }, s8.default.createElement(k, {
      marginBottom: 1
    }, s8.default.createElement(c6, null), s8.default.createElement(O, null, " Checking git status", AA.ellipsis)));
  }
  if (X) {
    return s8.default.createElement(k, {
      flexDirection: "column",
      padding: 1
    }, s8.default.createElement(O, {
      bold: true,
      color: "error"
    }, "Error: ", X), s8.default.createElement(k, {
      marginTop: 1
    }, s8.default.createElement(O, {
      dimColor: true
    }, "Press "), s8.default.createElement(O, {
      bold: true
    }, "Escape"), s8.default.createElement(O, {
      dimColor: true
    }, " to cancel")));
  }
  let H = G.length > 8;
  return s8.default.createElement($v, {
    title: "Working Directory Has Changes",
    onCancel: B,
    borderColor: "secondaryBorder"
  }, s8.default.createElement(O, null, "Teleport will switch git branches. The following changes were found:"), s8.default.createElement(k, {
    flexDirection: "column",
    paddingLeft: 2
  }, G.length > 0 ? H ? s8.default.createElement(O, null, G.length, " files changed") : G.map((z, D) => s8.default.createElement(O, {
    key: D
  }, z)) : s8.default.createElement(O, {
    dimColor: true
  }, "No changes detected")), s8.default.createElement(O, null, "Would you like to stash these changes and continue with teleport?"), W ? s8.default.createElement(k, null, s8.default.createElement(c6, null), s8.default.createElement(O, null, " Stashing changes...")) : s8.default.createElement(SA, {
    options: [{
      label: "Stash changes and continue",
      value: "stash"
    }, {
      label: "Exit",
      value: "exit"
    }],
    onChange: K,
    onCancel: () => B()
  }));
}