function Kf1({
  customApiKeyTruncated: A,
  onDone: B
}) {
  function Q(G) {
    let Y = V0();
    switch (G) {
      case "yes":
        {
          PA({
            ...Y,
            customApiKeyResponses: {
              ...Y.customApiKeyResponses,
              approved: [...(Y.customApiKeyResponses?.approved ?? []), A]
            }
          });
          B();
          break;
        }
      case "no":
        {
          PA({
            ...Y,
            customApiKeyResponses: {
              ...Y.customApiKeyResponses,
              rejected: [...(Y.customApiKeyResponses?.rejected ?? []), A]
            }
          });
          B();
          break;
        }
    }
  }
  let Z = I2();
  return $F.default.createElement($F.default.Fragment, null, $F.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    padding: 1,
    borderStyle: "round",
    borderColor: "warning"
  }, $F.default.createElement(O, {
    bold: true,
    color: "warning"
  }, "Detected a custom API key in your environment"), $F.default.createElement(O, null, $F.default.createElement(O, {
    bold: true
  }, "ANTHROPIC_API_KEY"), $F.default.createElement(O, null, ": sk-ant-...", A)), $F.default.createElement(O, null, "Do you want to use this API key?"), $F.default.createElement(SA, {
    defaultValue: "no",
    focusValue: "no",
    options: [{
      label: "Yes",
      value: "yes"
    }, {
      label: `No (${o1.bold("recommended")})`,
      value: "no"
    }],
    onChange: G => Q(G),
    onCancel: () => Q("no")
  })), $F.default.createElement(k, {
    marginLeft: 3
  }, $F.default.createElement(O, {
    dimColor: true
  }, Z.pending ? $F.default.createElement($F.default.Fragment, null, "Press ", Z.keyName, " again to exit") : $F.default.createElement($F.default.Fragment, null, "Enter to confirm ", AA.dot, " Esc to cancel"))));
}