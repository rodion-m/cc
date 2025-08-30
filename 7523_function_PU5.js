function PU5(A, B) {
  let Q = M1();
  let Z = MH(A, "node_modules", "@anthropic-ai");
  let Y = Q.readdirStringSync(Z).find(W => W.startsWith("claude-cli-native-"));
  if (!Y) {
    throw new Error("Could not find platform-specific native package");
  }
  let I = MH(Z, Y, "cli");
  if (!Q.existsSync(I)) {
    throw new Error(`Native binary not found at ${I}`);
  }
  qvB(I, B);
  Q.rmSync(A, {
    recursive: true,
    force: true
  });
}