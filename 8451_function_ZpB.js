function ZpB(A) {
  let B = eu(gP5);
  let Q = new Map();
  for (let Z of A) {
    if (Z.type === "assistant" && Array.isArray(Z.message.content)) {
      for (let G of Z.message.content) {
        if (G.type === "tool_use" && G.name === "Read") {
          let Y = G.input;
          if (Y?.file_path && Y?.offset === undefined && Y?.limit === undefined) {
            Q.set(G.id, Y.file_path);
          }
        }
      }
    }
  }
  for (let Z of A) {
    if (Z.type === "user" && Array.isArray(Z.message.content)) {
      for (let G of Z.message.content) {
        if (G.type === "tool_result" && G.tool_use_id) {
          let Y = Q.get(G.tool_use_id);
          if (Y && typeof G.content === "string") {
            let J = G.content.replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, "").split(`
`).map(X => {
              let F = X.match(/^\s*\d+→(.*)$/);
              if (F) {
                return F[1];
              } else {
                return X;
              }
            }).join(`
`).trim();
            if (Z.timestamp) {
              let X = new Date(Z.timestamp).getTime();
              B.set(Y, {
                content: J,
                timestamp: X
              });
            }
          }
        }
      }
    }
  }
  return B;
}