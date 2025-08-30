mapToolResultToToolResultBlockParam({
    interrupted: A,
    stdout: B,
    stderr: Q,
    summary: Z,
    isImage: G,
    backgroundTaskId: Y
  }, I) {
    if (G) {
      let F = B.trim().match(/^data:([^;]+);base64,(.+)$/);
      if (F) {
        let V = F[1];
        let K = F[2];
        return {
          tool_use_id: I,
          type: "tool_result",
          content: [{
            type: "image",
            source: {
              type: "base64",
              media_type: V || "image/jpeg",
              data: K || ""
            }
          }]
        };
      }
    }
    if (Z) {
      return {
        tool_use_id: I,
        type: "tool_result",
        content: Z,
        is_error: A
      };
    }
    let W = B;
    if (B) {
      W = B.replace(/^(\s*\n)+/, "");
      W = W.trimEnd();
    }
    let J = Q.trim();
    if (A) {
      if (Q) {
        J += Ny1;
      }
      J += "<error>Command was aborted before completion</error>";
    }
    let X = Y ? `Command running in background with ID: ${Y}` : "";
    return {
      tool_use_id: I,
      type: "tool_result",
      content: [W, J, X].filter(Boolean).join(`
`),
      is_error: A
    };
  }