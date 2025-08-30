function TuB({
  source: A,
  agents: B,
  onBack: Q,
  onSelect: Z,
  onCreateNew: G,
  changes: Y
}) {
  let [I, W] = oA.useState(null);
  let [J, X] = oA.useState(true);
  let F = L => {
    return {
      isOverridden: !!L.overriddenBy,
      overriddenBy: L.overriddenBy || null
    };
  };
  let V = () => {
    return oA.createElement(k, null, oA.createElement(O, {
      color: J ? "suggestion" : undefined
    }, J ? `${AA.pointer} ` : "  "), oA.createElement(O, {
      color: J ? "suggestion" : undefined
    }, "Create new agent"));
  };
  let K = L => {
    let N = L.source === "built-in";
    let T = !N && !J && I?.agentType === L.agentType && I?.source === L.source;
    let {
      isOverridden: M,
      overriddenBy: P
    } = F(L);
    let _ = N || M;
    let b = !N && T ? "suggestion" : undefined;
    let j = L.model || m40;
    return oA.createElement(k, {
      key: `${L.agentType}-${L.source}`
    }, oA.createElement(O, {
      dimColor: _ && !T,
      color: b
    }, N ? "" : T ? `${AA.pointer} ` : "  "), oA.createElement(O, {
      dimColor: _ && !T,
      color: b
    }, L.agentType), j && oA.createElement(O, {
      dimColor: true,
      color: b
    }, " · ", j === "inherit" ? "inherit" : j), P && oA.createElement(O, {
      dimColor: !T,
      color: T ? "warning" : undefined
    }, " ", AA.warning, " overridden by ", P));
  };
  let H = oA.useMemo(() => {
    let L = B.filter(N => N.source !== "built-in");
    if (A === "all") {
      return [...L.filter(N => N.source === "userSettings"), ...L.filter(N => N.source === "projectSettings"), ...L.filter(N => N.source === "policySettings")];
    }
    return L;
  }, [B, A]);
  oA.useEffect(() => {
    if (!I && !J && H.length > 0) {
      if (G) {
        X(true);
      } else {
        W(H[0] || null);
      }
    }
  }, [H, I, J, G]);
  s0((L, N) => {
    if (N.escape) {
      Q();
      return;
    }
    if (N.return) {
      if (J && G) {
        G();
      } else if (I) {
        Z(I);
      }
      return;
    }
    if (!N.upArrow && !N.downArrow) {
      return;
    }
    let T = !!G;
    let M = H.length + (T ? 1 : 0);
    if (M === 0) {
      return;
    }
    let P = 0;
    if (!J && I) {
      let b = H.findIndex(j => j.agentType === I.agentType && j.source === I.source);
      if (b >= 0) {
        P = T ? b + 1 : b;
      }
    }
    let _ = N.upArrow ? Math.max(0, P - 1) : Math.min(M - 1, P + 1);
    if (T && _ === 0) {
      X(true);
      W(null);
    } else {
      let b = T ? _ - 1 : _;
      let j = H[b];
      if (j) {
        X(false);
        W(j);
      }
    }
  });
  let z = (L = "Built-in (always available):") => {
    let N = B.filter(T => T.source === "built-in");
    return oA.createElement(k, {
      flexDirection: "column",
      marginBottom: 1,
      paddingLeft: 2
    }, oA.createElement(O, {
      bold: true,
      color: "secondaryText"
    }, L), N.map(K));
  };
  let D = (L, N) => {
    if (!N.length) {
      return null;
    }
    let T = N[0]?.baseDir;
    return oA.createElement(k, {
      flexDirection: "column",
      marginBottom: 1
    }, oA.createElement(k, {
      paddingLeft: 2
    }, oA.createElement(O, {
      bold: true,
      color: "secondaryText"
    }, L), T && oA.createElement(O, {
      color: "secondaryText"
    }, " (", T, ")")), N.map(M => K(M)));
  };
  let C = WA1(A);
  if (!B.length || A !== "built-in" && !B.some(L => L.source !== "built-in")) {
    return oA.createElement(rv, {
      title: C,
      subtitle: "No agents found"
    }, G && oA.createElement(k, {
      marginY: 1
    }, V()), oA.createElement(O, {
      dimColor: true
    }, "No agents found. Create specialized subagents that Claude can delegate to."), oA.createElement(O, {
      dimColor: true
    }, "Each subagent has its own context window, custom system prompt, and specific tools."), oA.createElement(O, {
      dimColor: true
    }, "Try creating: Code Reviewer, Code Simplifier, Security Reviewer, Tech Lead, or UX Reviewer."), A !== "built-in" && B.some(L => L.source === "built-in") && oA.createElement(oA.Fragment, null, oA.createElement(k, {
      marginTop: 1
    }, oA.createElement(IA1, null)), z()));
  }
  return oA.createElement(rv, {
    title: C,
    subtitle: `${B.filter(L => !L.overriddenBy).length} agents`
  }, Y && Y.length > 0 && oA.createElement(k, {
    marginTop: 1
  }, oA.createElement(O, {
    dimColor: true
  }, Y[Y.length - 1])), oA.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, G && oA.createElement(k, {
    marginBottom: 1
  }, V()), A === "all" ? oA.createElement(oA.Fragment, null, D("User agents", B.filter(L => L.source === "userSettings")), D("Project agents", B.filter(L => L.source === "projectSettings")), D("Managed agents", B.filter(L => L.source === "policySettings")), D("Plugin agents", B.filter(L => L.source === "plugin")), (() => {
    let L = B.filter(N => N.source === "built-in");
    if (L.length > 0) {
      return oA.createElement(k, {
        flexDirection: "column",
        marginBottom: 1,
        paddingLeft: 2
      }, oA.createElement(O, {
        color: "secondaryText"
      }, oA.createElement(O, {
        bold: true
      }, "Built-in agents"), " (always available)"), L.map(K));
    } else {
      return null;
    }
  })()) : A === "built-in" ? oA.createElement(oA.Fragment, null, oA.createElement(O, {
    dimColor: true,
    italic: true
  }, "Built-in agents are provided by default and cannot be modified."), oA.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, B.map(L => K(L)))) : oA.createElement(oA.Fragment, null, B.filter(L => L.source !== "built-in").map(L => K(L)), B.some(L => L.source === "built-in") && oA.createElement(oA.Fragment, null, oA.createElement(k, {
    marginTop: 1
  }, oA.createElement(IA1, null)), z()))));
}