function vD5({
  availableIDEs: A,
  unavailableIDEs: B,
  selectedIDE: Q,
  onClose: Z,
  onSelect: G
}) {
  let Y = I2();
  let [I, W] = $9.useState(Q?.port?.toString() ?? "None");
  let [J, X] = $9.useState(false);
  let F = $9.useCallback(H => {
    if (H !== "None" && pyB()) {
      X(true);
    } else {
      G(A.find(z => z.port === parseInt(H)));
    }
  }, [A, G]);
  let V = A.reduce((H, z) => {
    H[z.name] = (H[z.name] || 0) + 1;
    return H;
  }, {});
  let K = A.map(H => {
    let D = (V[H.name] || 0) > 1 && H.workspaceFolders.length > 0;
    return {
      label: H.name,
      value: H.port.toString(),
      description: D ? iyB(H.workspaceFolders) : undefined
    };
  }).concat([{
    label: "None",
    value: "None",
    description: undefined
  }]);
  s0((H, z) => {
    if (z.escape) {
      Z();
    }
  });
  if (J) {
    return $9.default.createElement(lyB, {
      onComplete: () => F(I)
    });
  } else {
    return $9.default.createElement(k, {
      marginTop: 1,
      flexDirection: "column"
    }, $9.default.createElement(k, {
      flexDirection: "column",
      borderStyle: "round",
      borderColor: "ide",
      paddingX: 2,
      paddingY: 1,
      width: "100%"
    }, $9.default.createElement(k, {
      flexDirection: "column"
    }, $9.default.createElement(O, {
      color: "ide",
      bold: true
    }, "Select IDE"), $9.default.createElement(O, {
      dimColor: true
    }, "Connect to an IDE for integrated development features."), A.length === 0 && $9.default.createElement(k, {
      marginTop: 1
    }, $9.default.createElement(O, {
      dimColor: true
    }, fD0() ? `No available IDEs detected. Please install the plugin and restart your IDE:
https://docs.anthropic.com/s/claude-code-jetbrains` : "No available IDEs detected. Make sure your IDE has the Claude Code extension or plugin installed and is running."))), A.length !== 0 && $9.default.createElement(k, {
      flexDirection: "column",
      paddingX: 1,
      marginTop: 1
    }, $9.default.createElement(SA, {
      defaultValue: I,
      focusValue: I,
      options: K,
      onFocus: H => W(H),
      onChange: H => {
        W(H);
        F(H);
      },
      onCancel: () => Z()
    })), A.length !== 0 && !sI() && $9.default.createElement(k, {
      marginTop: 1
    }, $9.default.createElement(O, {
      dimColor: true
    }, "※ Tip: You can enable auto-connect to IDE in /config or with the --ide flag")), B.length > 0 && $9.default.createElement(k, {
      marginTop: 1,
      flexDirection: "column"
    }, $9.default.createElement(O, {
      dimColor: true
    }, "Found ", B.length, " other running IDE(s). However, their workspace/project directories do not match the current cwd."), $9.default.createElement(k, {
      marginTop: 1,
      flexDirection: "column"
    }, B.map((H, z) => $9.default.createElement(k, {
      key: z,
      paddingLeft: 3
    }, $9.default.createElement(O, {
      dimColor: true
    }, "• ", H.name, ": ", iyB(H.workspaceFolders))))))), $9.default.createElement(k, {
      paddingX: 1
    }, $9.default.createElement(O, {
      dimColor: true
    }, Y.pending ? $9.default.createElement($9.default.Fragment, null, "Press ", Y.keyName, " again to exit") : $9.default.createElement($9.default.Fragment, null, A.length !== 0 && "Enter to confirm · ", "Esc to exit"))));
  }
}