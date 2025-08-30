function DF5(A, B, Q, Z, G, Y) {
  let I = f3(JSON.stringify(A));
  Q.total += I;
  switch (A.type) {
    case "text":
      if (B.type === "user" && "text" in A && A.text.includes("local-command-stdout")) {
        Q.localCommandOutputs += I;
      } else {
        Q[B.type === "user" ? "humanMessages" : "assistantMessages"] += I;
      }
      break;
    case "tool_use":
      {
        if ("name" in A && "id" in A) {
          let W = A.name || "unknown";
          jPB(Q.toolRequests, W, I);
          Z.set(A.id, W);
          if (W === "Read" && "input" in A && A.input && typeof A.input === "object" && "file_path" in A.input) {
            let J = String(A.input.file_path);
            G.set(A.id, J);
          }
        }
        break;
      }
    case "tool_result":
      {
        if ("tool_use_id" in A) {
          let W = Z.get(A.tool_use_id) || "unknown";
          jPB(Q.toolResults, W, I);
          if (W === "Read") {
            let J = G.get(A.tool_use_id);
            if (J) {
              let X = Y.get(J) || {
                count: 0,
                totalTokens: 0
              };
              Y.set(J, {
                count: X.count + 1,
                totalTokens: X.totalTokens + I
              });
            }
          }
        }
        break;
      }
    case "image":
    case "server_tool_use":
    case "web_search_tool_result":
    case "search_result":
    case "document":
    case "thinking":
    case "redacted_thinking":
      Q.other += I;
      break;
  }
}