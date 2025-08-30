function JL6(A) {
  let {
    fullyUnquotedContent: B
  } = A;
  if (/[<>|]\s*\$[A-Za-z_]/.test(B) || /\$[A-Za-z_][A-Za-z0-9_]*\s*[|<>]/.test(B)) {
    return {
      behavior: "ask",
      message: "Command contains variables in dangerous contexts (redirections or pipes)"
    };
  }
  return {
    behavior: "passthrough",
    message: "No dangerous variables"
  };
}