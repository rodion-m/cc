renderToolUseProgressMessage(A, {
    tools: B,
    verbose: Q,
    terminalSize: Z,
    inProgressToolCallCount: G
  }) {
    if (!A.length) {
      return iQ.createElement(jA, {
        height: 1
      }, iQ.createElement(O, {
        color: "secondaryText"
      }, "Initializing…"));
    }
    let Y = (G ?? 1) * lN5 + pN5;
    let I = !Q && Z && Z.rows && Z.rows < Y;
    let W = () => {
      let K = A.filter(D => {
        return D.data.message.message.content.some(w => w.type === "tool_use");
      }).length;
      let H = [...A].reverse().find(D => D.data.message.type === "assistant");
      let z = null;
      if (H?.data.message.type === "assistant") {
        let D = H.data.message.message.usage;
        z = (D.cache_creation_input_tokens ?? 0) + (D.cache_read_input_tokens ?? 0) + D.input_tokens + D.output_tokens;
      }
      return {
        toolUseCount: K,
        tokens: z
      };
    };
    if (I) {
      let {
        toolUseCount: K,
        tokens: H
      } = W();
      return iQ.createElement(jA, {
        height: 1
      }, iQ.createElement(O, {
        color: "secondaryText"
      }, "In progress… · ", iQ.createElement(O, {
        bold: true
      }, K), " tool", " ", K === 1 ? "use" : "uses", H && ` · ${lZ(H)} tokens`, " · (ctrl-r to expand)"));
    }
    let J = A.filter(K => {
      return K.data.message.message.content.some(z => z.type === "tool_use");
    }).length;
    let X = Q ? A : A.slice(-eR0);
    let F = X.filter(K => {
      return K.data.message.message.content.some(z => z.type === "tool_use");
    }).length;
    let V = J - F;
    if (!Q && A.length > eR0) {
      X = A.slice(-eR0 + 1);
    }
    return iQ.createElement(jA, null, iQ.createElement(k, {
      flexDirection: "column"
    }, X.map(K => iQ.createElement(BA1, {
      key: K.uuid,
      message: K.data.message,
      messages: K.data.normalizedMessages,
      addMargin: false,
      tools: B,
      verbose: Q,
      erroredToolUseIDs: new Set(),
      inProgressToolUseIDs: new Set(),
      resolvedToolUseIDs: fC0(A),
      progressMessagesForMessage: A,
      shouldAnimate: false,
      shouldShowDot: false,
      style: "condensed"
    })), V > 0 && iQ.createElement(O, {
      color: "secondaryText"
    }, "+", V, " more tool ", V === 1 ? "use" : "uses")));
  }