function YkB({
  onDone: A
}) {
  let [B, Q] = h9.useState(0);
  let Z = EU();
  let [G, Y] = pB();
  h9.useEffect(() => {
    J1("tengu_began_setup", {
      oauthEnabled: Z
    });
  }, [Z]);
  function I() {
    if (B < H.length - 1) {
      let z = B + 1;
      Q(z);
      J1("tengu_onboarding_step", {
        oauthEnabled: Z,
        stepId: H[z]?.id
      });
    } else {
      A();
    }
  }
  function W(z) {
    Y(z);
    I();
  }
  let J = I2();
  s0(async (z, D) => {
    let C = H[B];
    if (D.return && C && ["security"].includes(C.id)) {
      if (B === H.length - 1) {
        A();
        return;
      } else {
        if (C.id === "security") {
          await G3();
        }
        I();
      }
    } else if (D.escape && C?.id === "terminal-setup") {
      I();
    }
  });
  let X = h9.default.createElement(Eb1, {
    initialTheme: G,
    onThemeSelect: W,
    showIntroText: true,
    helpText: "To change this later, run /theme",
    hideEscToCancel: true,
    skipExitHandling: true
  });
  let F = h9.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    paddingLeft: 1
  }, h9.default.createElement(O, {
    bold: true
  }, "Security notes:"), h9.default.createElement(k, {
    flexDirection: "column",
    width: 70
  }, h9.default.createElement(qu, null, h9.default.createElement(qu.Item, null, h9.default.createElement(O, null, "Claude can make mistakes"), h9.default.createElement(O, {
    color: "secondaryText",
    wrap: "wrap"
  }, "You should always review Claude's responses, especially when", h9.default.createElement(x3, null), "running code.", h9.default.createElement(x3, null))), h9.default.createElement(qu.Item, null, h9.default.createElement(O, null, "Due to prompt injection risks, only use it with code you trust"), h9.default.createElement(O, {
    color: "secondaryText",
    wrap: "wrap"
  }, "For more details see:", h9.default.createElement(x3, null), h9.default.createElement(D5, {
    url: "https://docs.anthropic.com/s/claude-code-security"
  }))))), h9.default.createElement(qv, null));
  let V = h9.default.createElement(ZkB, {
    onSuccess: I
  });
  let K = h9.useMemo(() => {
    if (!process.env.ANTHROPIC_API_KEY) {
      return "";
    }
    let z = mz(process.env.ANTHROPIC_API_KEY);
    if (iM1(z) === "new") {
      return z;
    }
  }, []);
  let H = [];
  if (Z) {
    H.push({
      id: "preflight",
      component: V
    });
  }
  H.push({
    id: "theme",
    component: X
  });
  if (Z) {
    H.push({
      id: "oauth",
      component: h9.default.createElement(vv, {
        onDone: I
      })
    });
  }
  if (K) {
    H.push({
      id: "api-key",
      component: h9.default.createElement(Kf1, {
        customApiKeyTruncated: K,
        onDone: I
      })
    });
  }
  H.push({
    id: "security",
    component: F
  });
  if (D71()) {
    H.push({
      id: "terminal-setup",
      component: h9.default.createElement(k, {
        flexDirection: "column",
        gap: 1,
        paddingLeft: 1
      }, h9.default.createElement(O, {
        bold: true
      }, "Use Claude Code's terminal setup?"), h9.default.createElement(k, {
        flexDirection: "column",
        width: 70,
        gap: 1
      }, h9.default.createElement(O, null, "For the optimal coding experience, enable the recommended settings", h9.default.createElement(x3, null), "for your terminal:", " ", dA.terminal === "Apple_Terminal" ? "Option+Enter for newlines and visual bell" : "Shift+Enter for newlines"), h9.default.createElement(SA, {
        options: [{
          label: "Yes, use recommended settings",
          value: "install"
        }, {
          label: "No, maybe later with /terminal-setup",
          value: "no"
        }],
        onChange: z => {
          if (z === "install") {
            vW0(G).then(() => {
              I();
            });
          } else {
            I();
          }
        },
        onCancel: () => I()
      }), h9.default.createElement(O, {
        dimColor: true
      }, J.pending ? h9.default.createElement(h9.default.Fragment, null, "Press ", J.keyName, " again to exit") : h9.default.createElement(h9.default.Fragment, null, "Enter to confirm · Esc to skip"))))
    });
  }
  return h9.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, H[B]?.id !== "oauth" && h9.default.createElement(PM0, null), h9.default.createElement(k, {
    flexDirection: "column",
    padding: 0,
    gap: 0
  }, H[B]?.component, J.pending && h9.default.createElement(k, {
    padding: 1
  }, h9.default.createElement(O, {
    dimColor: true
  }, "Press ", J.keyName, " again to exit"))));
}