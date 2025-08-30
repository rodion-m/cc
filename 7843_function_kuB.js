function kuB() {
  let {
    updateWizardData: A,
    goBack: B,
    goToStep: Q,
    wizardData: Z
  } = i3();
  let [G, Y] = wX.useState(Z.generationPrompt || "");
  let [I, W] = wX.useState(false);
  let [J, X] = wX.useState(null);
  let [F, V] = wX.useState(G.length);
  let K = ZO();
  let H = wX.useRef(null);
  s0((C, w) => {
    if (w.escape) {
      if (I && H.current) {
        H.current.abort();
        H.current = null;
        W(false);
        X("Generation cancelled");
      } else if (!I) {
        A({
          generationPrompt: "",
          agentType: "",
          systemPrompt: "",
          whenToUse: "",
          generatedAgent: undefined,
          wasGenerated: false
        });
        Y("");
        X(null);
        B();
      }
    }
  });
  let z = async () => {
    let C = G.trim();
    if (!C) {
      X("Please describe what the agent should do");
      return;
    }
    X(null);
    W(true);
    A({
      generationPrompt: C,
      isGenerating: true
    });
    let w = E4();
    H.current = w;
    try {
      let L = await yuB(C, K, [], w.signal);
      A({
        agentType: L.identifier,
        whenToUse: L.whenToUse,
        systemPrompt: L.systemPrompt,
        generatedAgent: L,
        isGenerating: false,
        wasGenerated: true
      });
      Q(6);
    } catch (L) {
      if (L instanceof Error && !L.message.includes("No assistant message found")) {
        X(L.message || "Failed to generate agent");
      }
      A({
        isGenerating: false
      });
    } finally {
      W(false);
      H.current = null;
    }
  };
  let D = "Describe what this agent should do and when it should be used (be comprehensive for best results)";
  if (I) {
    return wX.default.createElement(hG, {
      subtitle: D,
      footerText: "Esc to cancel"
    }, wX.default.createElement(k, {
      marginTop: 1,
      flexDirection: "row",
      alignItems: "center"
    }, wX.default.createElement(c6, null), wX.default.createElement(O, {
      color: "suggestion"
    }, " Generating agent from description...")));
  }
  return wX.default.createElement(hG, {
    subtitle: D,
    footerText: "Press Enter to submit · Esc to go back"
  }, wX.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, J && wX.default.createElement(k, {
    marginBottom: 1
  }, wX.default.createElement(O, {
    color: "error"
  }, J)), wX.default.createElement(g6, {
    value: G,
    onChange: Y,
    onSubmit: z,
    placeholder: "e.g., Help me write unit tests for my code...",
    columns: 80,
    cursorOffset: F,
    onChangeCursorOffset: V,
    focus: true,
    showCursor: true
  })));
}