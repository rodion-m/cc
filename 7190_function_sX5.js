async function sX5(A, B, Q, Z, G) {
  let Y = E4();
  setTimeout(() => {
    Y.abort();
  }, 1000);
  let I = {
    ...B,
    abortController: Y
  };
  let [W, J, X, F, V, K, H, z, D, C, w, L, N, T, M] = await Promise.all([A ? TV("at_mentioned_files", () => QF5(A, I)) : Promise.resolve([]), A ? TV("mcp_resources", () => GF5(A, I)) : Promise.resolve([]), A ? TV("agent_mentions", () => ZF5(A)) : Promise.resolve([]), TV("changed_files", () => YF5(I)), TV("ide_selection", async () => AF5(Q, B)), TV("ide_opened_file", async () => BF5(Q)), TV("nested_memory", () => IF5(I)), TV("ultra_claude_md", async () => Promise.resolve(eX5())), TV("output_style", async () => Promise.resolve(tX5())), TV("queued_commands", async () => rX5(Z)), TV("diagnostics", async () => VF5()), TV("plan_mode", async () => Promise.resolve(oX5(B))), TV("todo_reminders", async () => HF5(G, B)), TV("background_tasks", async () => zF5()), TV("memory", async () => OPB(B, G))]);
  return [...M, ...W, ...J, ...X, ...F, ...V, ...K, ...H, ...z, ...D, ...C, ...w, ...L, ...N, ...T];
}