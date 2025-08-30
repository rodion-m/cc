function RmB({
  onDone: A
}) {
  s0((B, Q) => {
    if (Q.ctrl && (B === "c" || B === "d") || Q.escape) {
      A();
    }
  });
  return tv.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    padding: 1,
    borderColor: "secondaryBorder"
  }, tv.default.createElement(k, {
    marginBottom: 1,
    flexDirection: "column"
  }, tv.default.createElement(O, {
    bold: true
  }, "You've spent $5 on the Anthropic API this session."), tv.default.createElement(O, null, "Learn more about how to monitor your spending:"), tv.default.createElement(D5, {
    url: "https://docs.anthropic.com/s/claude-code-cost"
  })), tv.default.createElement(k, null, tv.default.createElement(SA, {
    options: [{
      value: "ok",
      label: "Got it, thanks!"
    }],
    onChange: A,
    onCancel: A
  })));
}