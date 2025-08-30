mapToolResultToToolResultBlockParam({
    filePath: A,
    edits: B,
    userModified: Q
  }, Z) {
    let G = Q ? ".  The user modified your proposed changes before accepting them." : "";
    return {
      tool_use_id: Z,
      type: "tool_result",
      content: `Applied ${B.length} edit${B.length === 1 ? "" : "s"} to ${A}${G}:
${B.map((Y, I) => `${I + 1}. Replaced "${Y.old_string.substring(0, 50)}${Y.old_string.length > 50 ? "..." : ""}" with "${Y.new_string.substring(0, 50)}${Y.new_string.length > 50 ? "..." : ""}"`).join(`
`)}`
    };
  }