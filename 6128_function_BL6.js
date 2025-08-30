function BL6(A) {
  let {
    originalCommand: B
  } = A;
  let Q = B.trim();
  if (/^\s*\t/.test(B)) {
    return {
      behavior: "ask",
      message: "Command appears to be an incomplete fragment (starts with tab)"
    };
  }
  if (Q.startsWith("-")) {
    return {
      behavior: "ask",
      message: "Command appears to be an incomplete fragment (starts with flags)"
    };
  }
  if (/^\s*(&&|\|\||;|>>?|<)/.test(B)) {
    return {
      behavior: "ask",
      message: "Command appears to be a continuation line (starts with operator)"
    };
  }
  return {
    behavior: "passthrough",
    message: "Command appears complete"
  };
}