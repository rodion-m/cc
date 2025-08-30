function DN5({
  rule: A,
  onDelete: B,
  onCancel: Q
}) {
  let Z = I2();
  s0((I, W) => {
    if (W.escape) {
      Q();
    }
  });
  let G = FB.createElement(k, {
    flexDirection: "column",
    marginX: 2
  }, FB.createElement(O, {
    bold: true
  }, r6(A.ruleValue)), FB.createElement(sf1, {
    ruleValue: A.ruleValue
  }), FB.createElement(HN5, {
    rule: A
  }));
  let Y = FB.createElement(k, {
    marginLeft: 3
  }, Z.pending ? FB.createElement(O, {
    dimColor: true
  }, "Press ", Z.keyName, " again to exit") : FB.createElement(O, {
    dimColor: true
  }, "Esc to cancel"));
  if (A.source === "policySettings") {
    return FB.createElement(FB.Fragment, null, FB.createElement(k, {
      flexDirection: "column",
      gap: 1,
      borderStyle: "round",
      paddingLeft: 1,
      paddingRight: 1,
      borderColor: "permission"
    }, FB.createElement(O, {
      bold: true,
      color: "permission"
    }, "Rule details"), G, FB.createElement(O, {
      italic: true
    }, "This rule is configured by managed settings and cannot be modified.", `
`, "Contact your system administrator for more information.")), Y);
  }
  return FB.createElement(FB.Fragment, null, FB.createElement(k, {
    flexDirection: "column",
    gap: 1,
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    borderColor: "error"
  }, FB.createElement(O, {
    bold: true,
    color: "error"
  }, "Delete ", zN5(A.ruleBehavior), " tool?"), G, FB.createElement(O, null, "Are you sure you want to delete this permission rule?"), FB.createElement(SA, {
    onChange: I => I === "yes" ? B() : Q(),
    onCancel: Q,
    options: [{
      label: "Yes",
      value: "yes"
    }, {
      label: "No",
      value: "no"
    }]
  })), Y);
}