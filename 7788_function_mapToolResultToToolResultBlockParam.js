mapToolResultToToolResultBlockParam(A, B) {
    let Q = [];
    Q.push(`<status>${A.status}</status>`);
    if (A.exitCode !== null && A.exitCode !== undefined) {
      Q.push(`<exit_code>${A.exitCode}</exit_code>`);
    }
    if (A.stdout.trim()) {
      Q.push(`<stdout>
${A.stdout.trimEnd()}
</stdout>`);
    }
    if (A.stderr.trim()) {
      Q.push(`<stderr>
${A.stderr.trim()}
</stderr>`);
    }
    Q.push(`<timestamp>${A.timestamp}</timestamp>`);
    return {
      tool_use_id: B,
      type: "tool_result",
      content: Q.join(`

`)
    };
  }