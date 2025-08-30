function H9B(A, B) {
  try {
    let Z = Bf6()?.[A] ?? [];
    let G = undefined;
    switch (B.hook_event_name) {
      case "PreToolUse":
      case "PostToolUse":
        G = B.tool_name;
        break;
      case "SessionStart":
        G = B.source;
        break;
      case "PreCompact":
        G = B.trigger;
        break;
      default:
        break;
    }
    x1(`Getting matching hook commands for ${A} with query: ${G}`);
    x1(`Found ${Z.length} hook matchers in settings`);
    let Y;
    if (!G) {
      Y = Z.flatMap(X => X.hooks);
    } else {
      Y = Z.filter(X => !X.matcher || Af6(G, X.matcher)).flatMap(X => X.hooks);
    }
    let I = Array.from(new Map(Y.filter(X => X.type === "command").map(X => [X.command, X])).values());
    let W = Y.filter(X => X.type === "callback");
    let J = [...I, ...W];
    x1(`Matched ${J.length} unique hooks for query "${G || "no match query"}" (${Y.length} before deduplication)`);
    return J;
  } catch {
    return [];
  }
}