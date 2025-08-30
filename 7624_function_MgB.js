function MgB({
  event: A,
  eventSummary: B,
  config: Q,
  matcher: Z,
  onSuccess: G,
  onCancel: Y
}) {
  let [I, W] = cR0.useState(false);
  let [J, X] = cR0.useState(null);
  let F = v01.map(UO0);
  let V = async K => {
    W(true);
    X(null);
    try {
      await EgB(A, Q, Z, K);
      G();
    } catch (H) {
      X(H instanceof Error ? H.message : "Failed to add hook");
      W(false);
    }
  };
  if (I) {
    return u5.createElement(k, {
      flexDirection: "column",
      gap: 1
    }, u5.createElement(k, {
      flexDirection: "row",
      gap: 1
    }, u5.createElement(c6, null), u5.createElement(O, null, "Adding hook configuration...")));
  }
  if (J) {
    return u5.createElement(k, {
      flexDirection: "column",
      gap: 1,
      borderStyle: "round",
      paddingLeft: 1,
      paddingRight: 1,
      borderColor: "error"
    }, u5.createElement(O, {
      bold: true,
      color: "error"
    }, "Failed to add hook"), u5.createElement(O, null, J), u5.createElement(SA, {
      options: [{
        label: "OK",
        value: "ok"
      }],
      onChange: Y,
      onCancel: Y
    }));
  }
  return u5.createElement(k, {
    flexDirection: "column",
    gap: 1,
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    borderColor: "success"
  }, u5.createElement(O, {
    bold: true,
    color: "success"
  }, "Save hook configuration"), u5.createElement(k, {
    flexDirection: "column",
    marginX: 2
  }, u5.createElement(O, null, "Event: ", A, " - ", B), u5.createElement(O, null, "Matcher: ", Z), u5.createElement(O, null, "Command: ", Q.command)), u5.createElement(O, null, "Where should this hook be saved?"), u5.createElement(SA, {
    options: F,
    onChange: K => V(K),
    onCancel: Y,
    visibleOptionCount: 3
  }));
}