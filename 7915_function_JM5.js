function JM5({
  args: A,
  onDone: B
}) {
  let [Q, Z] = k9();
  let G = A === "default" ? null : A;
  if (o2() && !OG() && G !== null && G.toLowerCase().includes("opus")) {
    B("Invalid model. Claude Pro users are not currently able to use Opus in Claude Code. The current model is now Sonnet.");
    return null;
  }
  setTimeout(() => {
    Z(Y => ({
      ...Y,
      mainLoopModel: G
    }));
    B(`Set model to ${o1.bold(wg(G))}`);
  }, 0);
  return null;
}