function sA({
  content: A,
  isMeta: B,
  isVisibleInTranscriptOnly: Q,
  isCompactSummary: Z,
  autocheckpoint: G,
  toolUseResult: Y,
  uuid: I
}) {
  return {
    type: "user",
    message: {
      role: "user",
      content: A || XH
    },
    isMeta: B,
    isVisibleInTranscriptOnly: Q,
    isCompactSummary: Z,
    autocheckpoint: G,
    uuid: I ?? ux(),
    timestamp: new Date().toISOString(),
    toolUseResult: Y
  };
}