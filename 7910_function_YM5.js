async function YM5(A) {
  let B = A.options.tools || [];
  let Z = await Jd(GW1.default.createElement(() => GW1.default.createElement(h7, null, GW1.default.createElement(ZW1, {
    messages: A.messages,
    normalizedMessageHistory: [],
    tools: B,
    verbose: false,
    toolJSX: null,
    toolUseConfirmQueue: [],
    inProgressToolUseIDs: new Set(),
    isMessageSelectorVisible: false,
    conversationId: "export",
    screen: "prompt",
    screenToggleId: 0,
    streamingToolUses: [],
    showAllInTranscript: true
  })), null));
  return JF(Z);
}