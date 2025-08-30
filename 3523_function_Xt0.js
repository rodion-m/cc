function Xt0(A, B) {
  C2.meter = A;
  C2.sessionCounter = B("claude_code.session.count", {
    description: "Count of CLI sessions started"
  });
  C2.locCounter = B("claude_code.lines_of_code.count", {
    description: "Count of lines of code modified, with the 'type' attribute indicating whether lines were added or removed"
  });
  C2.prCounter = B("claude_code.pull_request.count", {
    description: "Number of pull requests created"
  });
  C2.commitCounter = B("claude_code.commit.count", {
    description: "Number of git commits created"
  });
  C2.costCounter = B("claude_code.cost.usage", {
    description: "Cost of the Claude Code session",
    unit: "USD"
  });
  C2.tokenCounter = B("claude_code.token.usage", {
    description: "Number of tokens used",
    unit: "tokens"
  });
  C2.codeEditToolDecisionCounter = B("claude_code.code_edit_tool.decision", {
    description: "Count of code editing tool permission decisions (accept/reject) for Edit, MultiEdit, Write, and NotebookEdit tools"
  });
  C2.activeTimeCounter = B("claude_code.active_time.total", {
    description: "Total active time in seconds",
    unit: "s"
  });
}