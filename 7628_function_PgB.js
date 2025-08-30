function PgB({
  selectedEvent: A,
  selectedMatcher: B,
  eventDescription: Q,
  fullDescription: Z,
  supportsMatcher: G,
  command: Y,
  onChangeCommand: I
}) {
  let [W, J] = X2.useState(Y.length);
  let {
    columns: X
  } = CQ();
  let F = Y.trim().split(/\s+/)[0] || "";
  let V = F && !F.startsWith("/") && !F.startsWith("~") && F.includes("/");
  let K = /\bsudo\b/.test(Y);
  return X2.createElement(X2.Fragment, null, X2.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    borderColor: "success",
    gap: 1
  }, X2.createElement(O, {
    bold: true,
    color: "success"
  }, "Add new hook"), X2.createElement(k, {
    borderStyle: "round",
    borderColor: "error",
    paddingLeft: 1,
    paddingRight: 1,
    flexDirection: "column"
  }, X2.createElement(O, {
    bold: true,
    color: "error"
  }, AA.warning, " CRITICAL SECURITY WARNING"), X2.createElement(O, null, "Hooks execute arbitrary shell commands with YOUR full user permissions. By proceeding, you acknowledge:"), X2.createElement(O, null, "• You are SOLELY responsible for any commands you configure"), X2.createElement(O, null, "• Hooks can modify, delete, or access ANY files your user can access"), X2.createElement(O, null, "• Anthropic provides NO WARRANTY and assumes NO LIABILITY for damages"), X2.createElement(O, null, "• USE AT YOUR OWN RISK - Test thoroughly before production use"), X2.createElement(O, null, "• Review", " ", X2.createElement(D5, {
    url: "https://docs.anthropic.com/en/docs/claude-code/hooks"
  }, "the hooks documentation"), " ", "before proceeding")), X2.createElement(O, null, "Event: ", X2.createElement(O, {
    bold: true
  }, A), " - ", Q), Z && X2.createElement(k, null, X2.createElement(O, {
    dimColor: true
  }, Z)), G && X2.createElement(O, null, "Matcher: ", X2.createElement(O, {
    bold: true
  }, B)), X2.createElement(O, null, "Command:"), X2.createElement(k, {
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingLeft: 1,
    paddingRight: 1
  }, X2.createElement(g6, {
    value: Y,
    onChange: I,
    columns: X - 8,
    showCursor: true,
    cursorOffset: W,
    onChangeCursorOffset: J,
    multiline: true
  })), (V || K) && X2.createElement(k, {
    flexDirection: "column",
    gap: 0
  }, V && X2.createElement(O, {
    color: "warning"
  }, AA.warning, " Warning: Using a relative path for the executable may be insecure. Consider using an absolute path instead."), K && X2.createElement(O, {
    color: "warning"
  }, AA.warning, " Warning: Using sudo in hooks can be dangerous and may expose your system to security risks.")), X2.createElement(O, {
    dimColor: true
  }, "Examples:", X2.createElement(x3, null), `• jq -r '.tool_input.file_path | select(endswith(".go"))' | xargs -r gofmt -w`, X2.createElement(x3, null), `• jq -r '"\\(.tool_input.command) - \\(.tool_input.description // "No description")"' >> ~/.claude/bash-command-log.txt`, X2.createElement(x3, null), "• /usr/local/bin/security_check.sh", X2.createElement(x3, null), "• python3 ~/hooks/validate_changes.py"), X2.createElement(k, {
    marginTop: 1,
    flexDirection: "column",
    gap: 0
  }, X2.createElement(O, {
    bold: true,
    color: "warning"
  }, AA.warning, " Security Best Practices:"), X2.createElement(O, {
    dimColor: true
  }, "• Use absolute paths for custom scripts (~/scripts/check.sh not check.sh)", X2.createElement(x3, null), "• Avoid using sudo - hooks run with your user permissions", X2.createElement(x3, null), "• Be cautious with patterns that match sensitive files (.env, .ssh/*, secrets.*)", X2.createElement(x3, null), "• Validate and sanitize input paths (reject ../ paths, check expected formats)", X2.createElement(x3, null), "• Avoid piping untrusted content to shells (curl ... | sh, | bash)", X2.createElement(x3, null), "• Use restrictive file permissions (chmod 644, not 777)", X2.createElement(x3, null), "• Quote all variable expansions to prevent injection: \"$VAR\"", X2.createElement(x3, null), "• Keep error checking enabled in scripts (avoid set +e)"), X2.createElement(O, {
    bold: true,
    color: "warning"
  }, "By adding this hook, you accept all responsibility for its execution and any consequences."))), X2.createElement(k, {
    marginLeft: 3
  }, X2.createElement(O, {
    dimColor: true
  }, "Enter to confirm · Esc to cancel")));
}