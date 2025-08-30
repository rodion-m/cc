function Ef6({
  filePath: A,
  errorDescription: B,
  onExit: Q,
  onReset: Z
}) {
  s0((I, W) => {
    if (W.escape) {
      Q();
    }
  });
  let G = I2();
  return DF.default.createElement(DF.default.Fragment, null, DF.default.createElement(k, {
    flexDirection: "column",
    borderColor: "error",
    borderStyle: "round",
    padding: 1,
    width: 70,
    gap: 1
  }, DF.default.createElement(O, {
    bold: true
  }, "Configuration Error"), DF.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, DF.default.createElement(O, null, "The configuration file at ", DF.default.createElement(O, {
    bold: true
  }, A), " contains invalid JSON."), DF.default.createElement(O, null, B)), DF.default.createElement(k, {
    flexDirection: "column"
  }, DF.default.createElement(O, {
    bold: true
  }, "Choose an option:"), DF.default.createElement(SA, {
    options: [{
      label: "Exit and fix manually",
      value: "exit"
    }, {
      label: "Reset with default configuration",
      value: "reset"
    }],
    onChange: I => {
      if (I === "exit") {
        Q();
      } else {
        Z();
      }
    },
    onCancel: Q
  }))), G.pending ? DF.default.createElement(O, {
    dimColor: true
  }, "Press ", G.keyName, " again to exit") : DF.default.createElement(x3, null));
}