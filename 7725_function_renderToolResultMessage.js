renderToolResultMessage({
    totalDurationMs: A,
    totalToolUseCount: B,
    totalTokens: Q,
    usage: Z,
    content: G
  }, Y, {
    tools: I,
    verbose: W,
    theme: J
  }) {
    let F = `Done (${[B === 1 ? "1 tool use" : `${B} tool uses`, lZ(Q) + " tokens", $h(A)].join(" · ")})`;
    let V = sU({
      content: F,
      usage: Z
    });
    return iQ.createElement(k, {
      flexDirection: "column"
    }, W ? Y.map(K => iQ.createElement(jA, {
      key: K.uuid
    }, iQ.createElement(BA1, {
      message: K.data.message,
      messages: K.data.normalizedMessages,
      addMargin: false,
      tools: I,
      verbose: W,
      erroredToolUseIDs: new Set(),
      inProgressToolUseIDs: new Set(),
      resolvedToolUseIDs: new Set(),
      progressMessagesForMessage: Y,
      shouldAnimate: false,
      shouldShowDot: false
    }))) : null, W && G && G.length > 0 && iQ.createElement(jA, null, iQ.createElement(k, {
      flexDirection: "column"
    }, iQ.createElement(O, {
      color: "success",
      bold: true
    }, "Agent Response:"), G.map((K, H) => iQ.createElement(k, {
      key: H,
      marginTop: H === 0 ? 0 : 1
    }, iQ.createElement(O, null, YX(K.text, J)))))), iQ.createElement(jA, {
      height: 1
    }, iQ.createElement(BA1, {
      message: V,
      messages: zF([V]),
      addMargin: false,
      tools: I,
      verbose: W,
      erroredToolUseIDs: new Set(),
      inProgressToolUseIDs: new Set(),
      resolvedToolUseIDs: new Set(),
      progressMessagesForMessage: [],
      shouldAnimate: false,
      shouldShowDot: false
    })));
  }