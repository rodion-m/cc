mapToolResultToToolResultBlockParam({
    filePath: A,
    originalFile: B,
    oldString: Q,
    newString: Z,
    userModified: G,
    replaceAll: Y
  }, I) {
    let W = G ? ".  The user modified your proposed changes before accepting them. " : "";
    if (Y) {
      return {
        tool_use_id: I,
        type: "tool_result",
        content: `The file ${A} has been updated${W}. All occurrences of '${Q}' were successfully replaced with '${Z}'.`
      };
    }
    let {
      snippet: J,
      startLine: X
    } = z0B(B || "", Q, Z);
    return {
      tool_use_id: I,
      type: "tool_result",
      content: `The file ${A} has been updated${W}. Here's the result of running \`cat -n\` on a snippet of the edited file:
${vy({
        content: J,
        startLine: X
      })}`
    };
  }