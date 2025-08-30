function wSB({
  mode: A,
  spinnerTip: B,
  currentResponseLength: Q,
  overrideColor: Z,
  overrideShimmerColor: G,
  overrideMessage: Y,
  verbose: I,
  todos: W
}) {
  let J = MV5();
  let [X, F] = UH.useState(0);
  let [V, K] = UH.useState(0);
  let [H, z] = UH.useState(0);
  let [D, C] = k9();
  let {
    isConnected: w
  } = BL0();
  let L = W?.find(S => S.status === "in_progress");
  let N = W?.find(S => S.status === "pending");
  let T = UH.useMemo(() => ab(J), [J]);
  let M = (Y ?? L?.activeForm ?? T) + "…";
  let P = XL0(A, M, w);
  let _ = FL0(A);
  let b = UH.useRef(Date.now());
  let j = UH.useRef(Q);
  s0((S, a) => {
    if (a.ctrl && S === "t" && W && W.length > 0) {
      J1("tengu_toggle_todos", {
        is_expanded: D.showExpandedTodos
      });
      C(W1 => ({
        ...W1,
        showExpandedTodos: !W1.showExpandedTodos
      }));
    }
  });
  UH.useEffect(() => {
    let S = "spinner-" + A;
    fY1.startCLIActivity(S);
    return () => {
      fY1.endCLIActivity(S);
    };
  }, [A]);
  UH.useEffect(() => {
    j.current = Q;
  }, [Q]);
  XF(() => {
    if (!w) {
      F(4);
      return;
    }
    F(S => S + 1);
  }, 120);
  XF(() => {
    z(S => {
      let a = j.current - S;
      if (a <= 0) {
        return S;
      }
      let W1;
      if (a < 70) {
        W1 = 1;
      } else if (a < 200) {
        W1 = Math.max(2, Math.ceil(a * 0.08));
      } else {
        W1 = 18;
      }
      return Math.min(S + W1, j.current);
    });
  }, 10);
  XF(() => {
    K(Math.floor((Date.now() - b.current) / 1000));
  }, 10);
  let l = [M2.createElement(k, {
    key: "esc"
  }, M2.createElement(O, {
    dimColor: true,
    bold: true
  }, "esc", " "), M2.createElement(O, {
    dimColor: true
  }, "to interrupt")), ...(W && W.length > 0 ? [M2.createElement(O, {
    dimColor: true,
    key: "todo"
  }, M2.createElement(O, {
    dimColor: true,
    bold: true
  }, "ctrl+t"), " ", "to ", D.showExpandedTodos ? "hide" : "show", " todos")] : []), ...(I ? [M2.createElement(O, {
    dimColor: true,
    key: "elapsedTime"
  }, V, "s"), M2.createElement(k, {
    flexDirection: "row",
    key: "tokens"
  }, M2.createElement(NV5, {
    mode: A,
    key: "spinnerMode"
  }), M2.createElement(O, {
    dimColor: true
  }, lZ(Math.round(H / 4)), " tokens"))] : [])];
  if (w === false) {
    l.push(M2.createElement(k, {
      key: "offline"
    }, M2.createElement(O, {
      color: "error",
      bold: true
    }, "offline")));
  }
  let u = Z ?? (w === false ? "secondaryText" : "claude");
  let o = G ?? "claudeShimmer";
  let m = l.length > 0 ? M2.createElement(M2.Fragment, null, M2.createElement(O, {
    dimColor: true
  }, "("), GH(l, S => M2.createElement(O, {
    dimColor: true,
    key: `separator-${S}`
  }, " ", "·", " ")), M2.createElement(O, {
    dimColor: true
  }, ")")) : null;
  return M2.createElement(k, {
    flexDirection: "column",
    width: "100%",
    alignItems: "flex-start"
  }, M2.createElement(k, {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 1,
    width: "100%"
  }, M2.createElement(JL0, {
    frame: X,
    messageColor: u,
    glimmerIndex: P
  }), M2.createElement(WL0, {
    message: M,
    mode: A,
    isConnected: w,
    messageColor: u,
    glimmerIndex: P,
    flashOpacity: _,
    shimmerColor: o
  }), m), D.showExpandedTodos && W && W.length > 0 ? M2.createElement(k, {
    width: "100%",
    flexDirection: "column"
  }, M2.createElement(jA, null, M2.createElement(Pb1, {
    todos: W
  }))) : N || B ? M2.createElement(k, {
    width: "100%"
  }, M2.createElement(jA, null, M2.createElement(O, {
    dimColor: true
  }, N ? `Next: ${N.content}` : `Tip: ${B}`))) : null);
}