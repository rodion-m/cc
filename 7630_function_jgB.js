function jgB({
  selectedEvent: A,
  selectedMatcher: B,
  hooksForSelectedMatcher: Q,
  hookEventMetadata: Z,
  onSelect: G,
  onCancel: Y
}) {
  return K3.createElement(K3.Fragment, null, K3.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    borderColor: "success"
  }, K3.createElement(O, {
    bold: true,
    color: "success"
  }, A, Z.matcherMetadata !== undefined ? ` - Matcher: ${B}` : ""), Z.description && K3.createElement(k, {
    marginTop: 1
  }, K3.createElement(O, {
    dimColor: true
  }, Z.description)), K3.createElement(k, {
    marginY: 1
  }, K3.createElement(SA, {
    options: [{
      label: `+ Add new hook${AA.ellipsis}`,
      value: "add-new"
    }, ...Q.map((I, W) => ({
      label: I.config.command,
      value: W.toString(),
      description: qgB(I.source)
    }))],
    onChange: I => {
      if (I === "add-new") {
        G(null);
      } else {
        let W = parseInt(I, 10);
        let J = Q[W];
        if (J) {
          G(J);
        }
      }
    },
    onCancel: Y
  }), Q.length === 0 && K3.createElement(k, {
    marginLeft: 2
  }, K3.createElement(O, {
    dimColor: true
  }, "No hooks configured yet")))), K3.createElement(k, {
    marginLeft: 3
  }, K3.createElement(O, {
    dimColor: true
  }, "Enter to select · Esc to go back")));
}