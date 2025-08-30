function luB({
  agent: A,
  tools: B,
  onSaved: Q,
  onBack: Z
}) {
  let [G, Y] = TE.useState("menu");
  let [I, W] = TE.useState(0);
  let [J, X] = TE.useState(null);
  let [F, V] = TE.useState(A.color);
  let K = TE.useCallback(async () => {
    try {
      let L = lh1(A);
      await K01(L);
      Q(`Opened ${A.agentType} in editor. If you made edits, restart to load the latest version.`);
    } catch (L) {
      X(L instanceof Error ? L.message : "Failed to open editor");
    }
  }, [A, Q]);
  let H = TE.useCallback(async (L = {}) => {
    let {
      tools: N,
      color: T,
      model: M
    } = L;
    let P = T ?? F;
    let _ = N !== undefined;
    let b = M !== undefined;
    let j = P !== A.color;
    if (!_ && !b && !j) {
      return false;
    }
    try {
      await OuB(A, A.whenToUse, N ?? A.tools, A.systemPrompt, P, M ?? A.model);
      if (j && P) {
        d11(A.agentType, P);
      }
      Yd();
      Q(`Updated agent: ${o1.bold(A.agentType)}`);
      return true;
    } catch (l) {
      X(l instanceof Error ? l.message : "Failed to save agent");
      return false;
    }
  }, [A, F, Q]);
  let z = TE.useMemo(() => [{
    label: "Open in editor",
    action: K
  }, {
    label: "Edit tools",
    action: () => Y("edit-tools")
  }, {
    label: "Edit model",
    action: () => Y("edit-model")
  }, {
    label: "Edit color",
    action: () => Y("edit-color")
  }], [K]);
  let D = TE.useCallback(() => {
    X(null);
    if (G === "menu") {
      Z();
    } else {
      Y("menu");
    }
  }, [G, Z]);
  let C = TE.useCallback(L => {
    if (L.upArrow) {
      W(N => Math.max(0, N - 1));
    } else if (L.downArrow) {
      W(N => Math.min(z.length - 1, N + 1));
    } else if (L.return) {
      let N = z[I];
      if (N) {
        N.action();
      }
    }
  }, [z, I]);
  s0((L, N) => {
    if (N.escape) {
      D();
      return;
    }
    if (G === "menu") {
      C(N);
    }
  });
  let w = () => BW.createElement(k, {
    flexDirection: "column"
  }, BW.createElement(O, {
    dimColor: true
  }, "Source: ", WA1(A.source)), BW.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, z.map((L, N) => BW.createElement(O, {
    key: L.label,
    color: N === I ? "suggestion" : undefined
  }, N === I ? `${AA.pointer} ` : "  ", L.label))), J && BW.createElement(k, {
    marginTop: 1
  }, BW.createElement(O, {
    color: "error"
  }, J)));
  switch (G) {
    case "menu":
      return w();
    case "edit-tools":
      return BW.createElement(nh1, {
        tools: B,
        initialTools: A.tools,
        onComplete: async L => {
          Y("menu");
          await H({
            tools: L
          });
        }
      });
    case "edit-color":
      return BW.createElement(sh1, {
        agentName: A.agentType,
        currentColor: F || A.color || "automatic",
        onConfirm: async L => {
          V(L);
          Y("menu");
          await H({
            color: L
          });
        }
      });
    case "edit-model":
      return BW.createElement(ah1, {
        initialModel: A.model,
        onComplete: async L => {
          Y("menu");
          await H({
            model: L
          });
        }
      });
    default:
      return null;
  }
}