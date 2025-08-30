function FL6(A) {
  let {
    fullyUnquotedContent: B
  } = A;
  if (!/[\n\r]/.test(B)) {
    return {
      behavior: "passthrough",
      message: "No newlines"
    };
  }
  if (/[\n\r]\s*[a-zA-Z/.~]/.test(B)) {
    return {
      behavior: "ask",
      message: "Command contains newlines that could separate multiple commands"
    };
  }
  return {
    behavior: "passthrough",
    message: "Newlines appear to be within data"
  };
}