function Eb1({
  onThemeSelect: A,
  showIntroText: B = false,
  helpText: Q = "",
  showHelpTextBelow: Z = false,
  hideEscToCancel: G = false,
  skipExitHandling: Y = false
}) {
  let [I] = pB();
  let {
    setPreviewTheme: W,
    savePreview: J
  } = GW0();
  let X = I2(Y ? () => {} : undefined);
  let V = e9.createElement(k, {
    flexDirection: "column",
    gap: 1,
    paddingLeft: 1
  }, B && e9.createElement(O, null, "Let's get started."), e9.createElement(k, {
    flexDirection: "column"
  }, e9.createElement(O, {
    bold: true
  }, "Choose the text style that looks best with your terminal:"), Q && !Z && e9.createElement(O, {
    dimColor: true
  }, Q)), e9.createElement(SA, {
    options: [{
      label: "Dark mode",
      value: "dark"
    }, {
      label: "Light mode",
      value: "light"
    }, {
      label: "Dark mode (colorblind-friendly)",
      value: "dark-daltonized"
    }, {
      label: "Light mode (colorblind-friendly)",
      value: "light-daltonized"
    }, {
      label: "Dark mode (ANSI colors only)",
      value: "dark-ansi"
    }, {
      label: "Light mode (ANSI colors only)",
      value: "light-ansi"
    }],
    onFocus: K => {
      W(K);
    },
    onChange: K => {
      J();
      A(K);
    },
    onCancel: Y ? () => {
      J();
    } : async () => {
      J();
      await t9(0);
    },
    visibleOptionCount: 6,
    defaultValue: I
  }), e9.createElement(k, {
    flexDirection: "column",
    paddingTop: 1
  }, e9.createElement(O, {
    bold: true
  }, "Preview"), e9.createElement(k, {
    paddingLeft: 1,
    marginRight: 1,
    borderStyle: "round",
    flexDirection: "column"
  }, e9.createElement(YH, {
    patch: {
      oldStart: 1,
      newStart: 1,
      oldLines: 3,
      newLines: 3,
      lines: ["function greet() {", "-  console.log(\"Hello, World!\");", "+  console.log(\"Hello, Claude!\");", "}"]
    },
    dim: false
  }))));
  if (!B) {
    return e9.createElement(e9.Fragment, null, e9.createElement(k, {
      flexDirection: "column",
      borderStyle: "round",
      paddingX: 1,
      marginTop: 1
    }, V), Z && Q && e9.createElement(k, {
      marginLeft: 3,
      marginTop: 1
    }, e9.createElement(O, {
      dimColor: true
    }, Q)), !G && e9.createElement(k, {
      marginLeft: 3
    }, e9.createElement(O, {
      dimColor: true
    }, X.pending ? e9.createElement(e9.Fragment, null, "Press ", X.keyName, " again to exit") : e9.createElement(e9.Fragment, null, "Esc to cancel"))));
  }
  return V;
}