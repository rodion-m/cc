function lyB({
  onComplete: A
}) {
  let B = I2();
  let Q = _V.useCallback(async G => {
    let Y = G === "yes";
    let I = V0();
    PA({
      ...I,
      autoConnectIde: Y,
      hasIdeAutoConnectDialogBeenShown: true
    });
    A();
  }, [A]);
  s0((G, Y) => {
    if (Y.escape) {
      A();
    }
  });
  return _V.default.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, _V.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "ide",
    paddingX: 2,
    paddingY: 1,
    width: "100%"
  }, _V.default.createElement(k, {
    marginBottom: 1
  }, _V.default.createElement(O, {
    color: "ide"
  }, "Do you wish to enable auto-connect to IDE?")), _V.default.createElement(k, {
    flexDirection: "column",
    paddingX: 1
  }, _V.default.createElement(SA, {
    options: [{
      label: "Yes",
      value: "yes"
    }, {
      label: "No",
      value: "no"
    }],
    onChange: Q,
    defaultValue: "yes",
    onCancel: () => A()
  })), _V.default.createElement(k, {
    marginTop: 1
  }, _V.default.createElement(O, {
    dimColor: true
  }, "You can also configure this in /config or with the --ide flag"))), _V.default.createElement(k, {
    paddingX: 1
  }, _V.default.createElement(O, {
    dimColor: true
  }, B.pending ? _V.default.createElement(_V.default.Fragment, null, "Press ", B.keyName, " again to exit") : "Enter to confirm")));
}