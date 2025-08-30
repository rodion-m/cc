mapToolResultToToolResultBlockParam({
    filePath: A,
    content: B,
    type: Q
  }, Z) {
    switch (Q) {
      case "create":
        return {
          tool_use_id: Z,
          type: "tool_result",
          content: `File created successfully at: ${A}`
        };
      case "update":
        return {
          tool_use_id: Z,
          type: "tool_result",
          content: `The file ${A} has been updated. Here's the result of running \`cat -n\` on a snippet of the edited file:
${vy({
            content: B.split(/\r?\n/).length > gPB ? B.split(/\r?\n/).slice(0, gPB).join(`
`) + cF5 : B,
            startLine: 1
          })}`
        };
    }
  }