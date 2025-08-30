function CpB({
  onComplete: A,
  onCancel: B,
  onError: Q,
  isEmbedded: Z = false,
  source: G
}) {
  let {
    resumeSession: Y,
    isResuming: I,
    error: W,
    selectedSession: J
  } = DpB(G);
  let X = async V => {
    let K = await Y(V);
    if (K) {
      A(K);
    } else if (W) {
      if (Q) {
        Q(W.message, W.formattedMessage);
      }
    }
  };
  let F = () => {
    J1("tengu_teleport_cancelled", {});
    B();
  };
  if (I && J) {
    return ND.default.createElement(k, {
      flexDirection: "column",
      padding: 1
    }, ND.default.createElement(k, {
      flexDirection: "row"
    }, ND.default.createElement(c6, null), ND.default.createElement(O, {
      bold: true
    }, "Resuming session…")), ND.default.createElement(O, {
      dimColor: true
    }, "Loading \"", J.title, "\"…"));
  }
  if (W && !Q) {
    return ND.default.createElement(k, {
      flexDirection: "column",
      padding: 1
    }, ND.default.createElement(O, {
      bold: true,
      color: "error"
    }, "Failed to resume session"), ND.default.createElement(O, {
      dimColor: true
    }, W.message), ND.default.createElement(k, {
      marginTop: 1
    }, ND.default.createElement(O, {
      dimColor: true
    }, "Press ", ND.default.createElement(O, {
      bold: true
    }, "Esc"), " to cancel")));
  }
  return ND.default.createElement(HpB, {
    onSelect: X,
    onCancel: F,
    isEmbedded: Z
  });
}