function SC0(A) {
  if (A !== "refusal") {
    return;
  }
  J1("tengu_refusal_api_response", {});
  return HI({
    content: `${QX}: Claude Code is unable to respond to this request, which appears to violate our Usage Policy (https://www.anthropic.com/legal/aup). Please double press esc to edit your last message or start a new session for Claude Code to assist with a different task.`
  });
}