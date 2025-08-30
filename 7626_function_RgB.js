function RgB({
  selectedEvent: A,
  matchersForSelectedEvent: B,
  hooksByEventAndMatcher: Q,
  eventDescription: Z,
  onSelect: G,
  onCancel: Y
}) {
  let I = w7.useMemo(() => {
    return B.map(W => {
      let J = Q[A]?.[W] || [];
      let X = Array.from(new Set(J.map(F => F.source)));
      return {
        matcher: W,
        sources: X,
        hookCount: J.length
      };
    });
  }, [B, Q, A]);
  return w7.createElement(w7.Fragment, null, w7.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    borderColor: "suggestion"
  }, w7.createElement(O, {
    bold: true,
    color: "suggestion"
  }, A, " - Tool Matchers"), Z && w7.createElement(k, {
    marginTop: 1
  }, w7.createElement(O, {
    dimColor: true
  }, Z)), w7.createElement(k, {
    marginY: 1
  }, w7.createElement(SA, {
    options: [{
      label: `+ Add new matcher${AA.ellipsis}`,
      value: "add-new"
    }, ...I.map(W => {
      return {
        label: `[${W.sources.map(NgB).join(", ")}] ${W.matcher}`,
        value: W.matcher,
        description: `${W.hookCount} hook${W.hookCount !== 1 ? "s" : ""}`
      };
    })],
    onChange: W => {
      if (W === "add-new") {
        G(null);
      } else {
        G(W);
      }
    },
    onCancel: Y
  }), B.length === 0 && w7.createElement(k, {
    marginLeft: 2
  }, w7.createElement(O, {
    dimColor: true
  }, "No matchers configured yet")))), w7.createElement(k, {
    marginLeft: 3
  }, w7.createElement(O, {
    dimColor: true
  }, "Enter to select · Esc to go back")));
}