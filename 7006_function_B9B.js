function B9B({
  toolUseID: A,
  parentToolUseID: B,
  data: Q
}) {
  return {
    type: "progress",
    data: Q,
    toolUseID: A,
    parentToolUseID: B,
    uuid: ux(),
    timestamp: new Date().toISOString()
  };
}