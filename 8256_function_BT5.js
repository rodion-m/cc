function BT5({
  apiKeyStatus: A,
  debug: B,
  exitMessage: Q,
  vimMode: Z,
  mode: G,
  autoUpdaterResult: Y,
  isAutoUpdating: I,
  verbose: W,
  tokenUsage: J,
  onAutoUpdaterResult: X,
  onChangeIsUpdating: F,
  suggestions: V,
  selectedSuggestion: K,
  notification: H,
  toolPermissionContext: z,
  helpOpen: D,
  suppressHint: C,
  shellsSelected: w = false,
  ideSelection: L,
  mcpClients: N,
  ideInstallationStatus: T,
  checkpointingState: M,
  isPasting: P = false,
  isInputWrapped: _ = false,
  messages: b
}) {
  let j = C || aT0();
  if (V.length) {
    return HB.createElement(k, {
      paddingX: 2,
      paddingY: 0
    }, HB.createElement(sT0, {
      suggestions: V,
      selectedSuggestion: K
    }));
  }
  if (D) {
    return HB.createElement(k, {
      paddingX: 2,
      paddingY: 0,
      flexDirection: "row"
    }, HB.createElement(k, {
      flexDirection: "column",
      width: 22
    }, HB.createElement(k, null, HB.createElement(O, {
      dimColor: true
    }, "! for bash mode")), HB.createElement(k, null, HB.createElement(O, {
      dimColor: true
    }, "/ for commands")), HB.createElement(k, null, HB.createElement(O, {
      dimColor: true
    }, "@ for file paths")), HB.createElement(k, null, HB.createElement(O, {
      dimColor: true
    }, "# to memorize"))), HB.createElement(k, {
      flexDirection: "column",
      width: 35
    }, HB.createElement(k, null, HB.createElement(O, {
      dimColor: true
    }, "double tap esc to clear input")), HB.createElement(k, null, HB.createElement(O, {
      dimColor: true
    }, WV.displayText.replace("+", " + "), " to auto-accept edits")), HB.createElement(k, null, HB.createElement(O, {
      dimColor: true
    }, "ctrl + r for verbose output")), HB.createElement(k, null, HB.createElement(O, {
      dimColor: true
    }, BcB()))), HB.createElement(k, {
      flexDirection: "column"
    }, HB.createElement(k, null, HB.createElement(O, {
      dimColor: true
    }, "ctrl + _ to undo")), T8A && HB.createElement(k, null, HB.createElement(O, {
      dimColor: true
    }, "ctrl + z to suspend")), HB.createElement(k, null, HB.createElement(O, {
      dimColor: true
    }, Nu.displayText.replace("+", " + "), " to paste images"))));
  }
  return HB.createElement(k, {
    flexDirection: "column"
  }, HB.createElement(k, {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingX: 2,
    paddingY: 0
  }, HB.createElement(k, {
    flexDirection: "column"
  }, aT0() && G === "prompt" && !Q.show && !P && (!H.show || !H.content) && HB.createElement(LcB, {
    messages: b
  }), HB.createElement(GcB, {
    exitMessage: Q,
    vimMode: Z,
    mode: G,
    notification: H,
    toolPermissionContext: z,
    suppressHint: j,
    shellsSelected: w,
    isPasting: P
  })), HB.createElement(NcB, {
    apiKeyStatus: A,
    autoUpdaterResult: Y,
    debug: B,
    isAutoUpdating: I,
    verbose: W,
    tokenUsage: J,
    onAutoUpdaterResult: X,
    onChangeIsUpdating: F,
    ideSelection: L,
    mcpClients: N,
    ideInstallationStatus: T,
    checkpointingState: M,
    isInputWrapped: _
  })));
}