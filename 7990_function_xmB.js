async function xmB(A, B, Q, Z, G) {
  if (Z.status !== "initialized" || !Z.shadowRepoPath) {
    throw new Error("Checkpointing not initialized");
  }
  return vmB(A, B, Q, false, Z, G);
}