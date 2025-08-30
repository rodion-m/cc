function nuB({
  tools: A,
  onExit: B,
  initialAgents: Q,
  initialAllAgents: Z
}) {
  let [G, Y] = zD.useState({
    mode: "list-agents",
    source: "all"
  });
  let [I, W] = zD.useState(Q);
  let [J, X] = zD.useState(Z);
  let [F, V] = zD.useState([]);
  let [K, H] = zD.useState(0);
  let z = Q.length > 0 || Z.length > 0;
  let [D] = k9();
  let C = oh1(A, D.mcp.tools);
  I2();
  zD.useEffect(() => {
    if (z && K === 0) {
      return;
    }
    async function T() {
      try {
        let M = await FE();
        W(M.activeAgents);
        X(M.allAgents);
      } catch (M) {
        w1(M instanceof Error ? M : new Error("Failed to load agents"));
      }
    }
    T();
  }, [K, z]);
  let w = zD.useMemo(() => ({
    "built-in": J.filter(T => T.source === "built-in"),
    userSettings: J.filter(T => T.source === "userSettings"),
    projectSettings: J.filter(T => T.source === "projectSettings"),
    policySettings: J.filter(T => T.source === "policySettings"),
    localSettings: J.filter(T => T.source === "localSettings"),
    flagSettings: J.filter(T => T.source === "flagSettings"),
    plugin: J.filter(T => T.source === "plugin"),
    all: J
  }), [J]);
  s0((T, M) => {
    if (!M.escape) {
      return;
    }
    let P = F.length > 0 ? `Agent changes:
${F.join(`
`)}` : undefined;
    switch (G.mode) {
      case "list-agents":
        B(P);
        break;
      case "create-agent":
        return;
      case "view-agent":
        return;
      default:
        if ("previousMode" in G) {
          Y(G.previousMode);
        }
    }
  });
  let L = zD.useCallback(T => {
    V(M => [...M, T]);
    H(M => M + 1);
    Y({
      mode: "list-agents",
      source: "all"
    });
  }, []);
  let N = zD.useCallback(async T => {
    try {
      await RuB(T);
      Yd();
      V(M => [...M, `Deleted agent: ${o1.bold(T.agentType)}`]);
      H(M => M + 1);
      Y({
        mode: "list-agents",
        source: "all"
      });
    } catch (M) {
      w1(M instanceof Error ? M : new Error("Failed to delete agent"));
    }
  }, []);
  switch (G.mode) {
    case "list-agents":
      {
        let T = G.source === "all" ? [...w["built-in"], ...w.userSettings, ...w.projectSettings, ...w.policySettings, ...w.plugin] : w[G.source];
        let M = new Map();
        I.forEach(_ => M.set(_.agentType, _));
        let P = T.map(_ => {
          let b = M.get(_.agentType);
          let j = b && b.source !== _.source ? b.source : undefined;
          return {
            ..._,
            overriddenBy: j
          };
        });
        return UB.createElement(UB.Fragment, null, UB.createElement(TuB, {
          source: G.source,
          agents: P,
          onBack: () => {
            let _ = F.length > 0 ? `Agent changes:
${F.join(`
`)}` : undefined;
            B(_);
          },
          onSelect: _ => Y({
            mode: "agent-menu",
            agent: _,
            previousMode: G
          }),
          onCreateNew: () => Y({
            mode: "create-agent"
          }),
          changes: F
        }), UB.createElement(XA1, null));
      }
    case "create-agent":
      return UB.createElement(cuB, {
        tools: C,
        existingAgents: I,
        onComplete: L,
        onCancel: () => Y({
          mode: "list-agents",
          source: "all"
        })
      });
    case "agent-menu":
      {
        let M = J.find(j => j.agentType === G.agent.agentType && j.source === G.agent.source) || G.agent;
        let P = M.source === "built-in";
        let _ = [{
          label: "View agent",
          value: "view"
        }, ...(!P ? [{
          label: "Edit agent",
          value: "edit"
        }, {
          label: "Delete agent",
          value: "delete"
        }] : []), {
          label: "Back",
          value: "back"
        }];
        let b = j => {
          switch (j) {
            case "view":
              Y({
                mode: "view-agent",
                agent: M,
                previousMode: G.previousMode
              });
              break;
            case "edit":
              Y({
                mode: "edit-agent",
                agent: M,
                previousMode: G
              });
              break;
            case "delete":
              Y({
                mode: "delete-confirm",
                agent: M,
                previousMode: G
              });
              break;
            case "back":
              Y(G.previousMode);
              break;
          }
        };
        return UB.createElement(UB.Fragment, null, UB.createElement(rv, {
          title: G.agent.agentType
        }, UB.createElement(k, {
          flexDirection: "column",
          marginTop: 1
        }, UB.createElement(SA, {
          options: _,
          onChange: b,
          onCancel: () => Y(G.previousMode)
        }), F.length > 0 && UB.createElement(k, {
          marginTop: 1
        }, UB.createElement(O, {
          dimColor: true
        }, F[F.length - 1])))), UB.createElement(XA1, null));
      }
    case "view-agent":
      {
        let M = J.find(P => P.agentType === G.agent.agentType && P.source === G.agent.source) || G.agent;
        return UB.createElement(UB.Fragment, null, UB.createElement(rv, {
          title: M.agentType
        }, UB.createElement(puB, {
          agent: M,
          tools: C,
          allAgents: J,
          onBack: () => Y({
            mode: "agent-menu",
            agent: M,
            previousMode: G.previousMode
          })
        })), UB.createElement(XA1, {
          instructions: "Press Enter or Esc to go back"
        }));
      }
    case "delete-confirm":
      {
        let T = [{
          label: "Yes, delete",
          value: "yes"
        }, {
          label: "No, cancel",
          value: "no"
        }];
        return UB.createElement(UB.Fragment, null, UB.createElement(rv, {
          title: "Delete agent",
          titleColor: "error",
          borderColor: "error"
        }, UB.createElement(O, null, "Are you sure you want to delete the agent", " ", UB.createElement(O, {
          bold: true
        }, G.agent.agentType), "?"), UB.createElement(k, {
          marginTop: 1
        }, UB.createElement(O, {
          dimColor: true
        }, "Source: ", G.agent.source)), UB.createElement(k, {
          marginTop: 1
        }, UB.createElement(SA, {
          options: T,
          onChange: M => {
            if (M === "yes") {
              N(G.agent);
            } else if ("previousMode" in G) {
              Y(G.previousMode);
            }
          },
          onCancel: () => {
            if ("previousMode" in G) {
              Y(G.previousMode);
            }
          }
        }))), UB.createElement(XA1, {
          instructions: "Press ↑↓ to navigate, Enter to select, Esc to cancel"
        }));
      }
    case "edit-agent":
      {
        let M = J.find(P => P.agentType === G.agent.agentType && P.source === G.agent.source) || G.agent;
        return UB.createElement(UB.Fragment, null, UB.createElement(rv, {
          title: `Edit agent: ${M.agentType}`
        }, UB.createElement(luB, {
          agent: M,
          tools: C,
          onSaved: P => {
            L(P);
            Y(G.previousMode);
          },
          onBack: () => Y(G.previousMode)
        })), UB.createElement(XA1, null));
      }
    default:
      return null;
  }
}