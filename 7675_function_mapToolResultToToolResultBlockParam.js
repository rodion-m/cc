mapToolResultToToolResultBlockParam(A, B) {
    if (A.filenames.length === 0) {
      return {
        tool_use_id: B,
        type: "tool_result",
        content: "No files found"
      };
    }
    return {
      tool_use_id: B,
      type: "tool_result",
      content: [...A.filenames, ...(A.truncated ? ["(Results are truncated. Consider using a more specific path or pattern.)"] : [])].join(`
`)
    };
  }