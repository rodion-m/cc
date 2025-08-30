function tR5({
  checkpointingState: A
}) {
  let B = A?.status === "error" ? "Checkpointing disabled" : A?.status === "initialized" && A?.saveError ? "Checkpointing failed" : undefined;
  let Q = D01(B ? nT0 : 0);
  return null;
}