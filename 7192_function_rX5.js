function rX5(A) {
  if (!A) {
    return [];
  }
  return A.filter(B => B.mode === "prompt").map(B => ({
    type: "queued_command",
    prompt: B.value,
    source_uuid: B.uuid
  }));
}