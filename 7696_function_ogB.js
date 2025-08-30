function ogB({
  param: {
    text: A
  },
  addMargin: B,
  shouldShowDot: Q
}) {
  let {
    columns: Z
  } = CQ();
  let [G] = pB();
  if (w_1(A)) {
    return null;
  }
  if (MA2(A)) {
    let Y = GI();
    let W = Y === "team" || Y === "enterprise" ? null : B6.default.createElement(O, {
      dimColor: true
    }, "/upgrade to increase your usage limit.");
    let J = uk() || o2();
    return B6.default.createElement(jA, null, B6.default.createElement(k, {
      flexDirection: "column"
    }, B6.default.createElement(O, {
      color: "error"
    }, A), J && W));
  }
  if (A.startsWith(_C0)) {
    let Y = Number(A.split("|")[1] ?? 0);
    let I = DC(Y);
    let W = B6.default.createElement(O, {
      dimColor: true
    }, "/upgrade to increase your usage limit.");
    let J = uk() || o2();
    return B6.default.createElement(jA, null, B6.default.createElement(k, {
      flexDirection: "column"
    }, B6.default.createElement(O, {
      color: "error"
    }, "Claude usage limit reached.", Y ? ` Your limit will reset at ${I}.` : ""), J && W));
  }
  switch (A) {
    case AG1:
      return null;
    case sZ1:
      return B6.default.createElement(jA, {
        height: 1
      }, B6.default.createElement(O, {
        color: "error"
      }, "Context low · Run /compact to compact & continue"));
    case kC0:
      return B6.default.createElement(jA, {
        height: 1
      }, B6.default.createElement(O, {
        color: "error"
      }, "Credit balance too low · Add funds: https://console.anthropic.com/settings/billing"));
    case F_1:
      return B6.default.createElement(jA, {
        height: 1
      }, B6.default.createElement(O, {
        color: "error"
      }, F_1));
    case V_1:
      return B6.default.createElement(jA, {
        height: 1
      }, B6.default.createElement(O, {
        color: "error"
      }, V_1));
    case K_1:
      return B6.default.createElement(jA, {
        height: 1
      }, B6.default.createElement(O, {
        color: "error"
      }, K_1));
    case H_1:
      return B6.default.createElement(jA, {
        height: 1
      }, B6.default.createElement(O, {
        color: "error"
      }, H_1, process.env.API_TIMEOUT_MS && B6.default.createElement(B6.default.Fragment, null, " ", "(API_TIMEOUT_MS=", process.env.API_TIMEOUT_MS, "ms, try increasing it)")));
    case xC0:
    case fe:
      return B6.default.createElement(jA, null, B6.default.createElement(k, {
        flexDirection: "column",
        gap: 1
      }, B6.default.createElement(O, {
        color: "error"
      }, "We are experiencing high demand for Opus 4."), B6.default.createElement(O, null, "To continue immediately, use /model to switch to", " ", zT(gk()), " and continue coding.")));
    case yY1:
      return B6.default.createElement(jA, {
        height: 1
      }, B6.default.createElement(t01, null));
    default:
      if (A.startsWith(QX)) {
        return B6.default.createElement(jA, null, B6.default.createElement(O, {
          color: "error"
        }, A === QX ? `${QX}: Please wait a moment and try again.` : A));
      }
      return B6.default.createElement(k, {
        alignItems: "flex-start",
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: B ? 1 : 0,
        width: "100%"
      }, B6.default.createElement(k, {
        flexDirection: "row"
      }, Q && B6.default.createElement(k, {
        minWidth: 2
      }, B6.default.createElement(O, {
        color: "text"
      }, qM)), B6.default.createElement(k, {
        flexDirection: "column",
        width: Z - 6
      }, B6.default.createElement(O, null, YX(A, G)))));
  }
}