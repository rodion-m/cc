function XL6(A) {
  let {
    unquotedContent: B,
    fullyUnquotedContent: Q
  } = A;
  for (let {
    pattern: Z,
    message: G
  } of oN6) {
    if (Z.test(B)) {
      return {
        behavior: "ask",
        message: `Command contains ${G}`
      };
    }
  }
  if (/</.test(Q)) {
    return {
      behavior: "ask",
      message: "Command contains input redirection (<) which could read sensitive files"
    };
  }
  if (/>/.test(Q)) {
    return {
      behavior: "ask",
      message: "Command contains output redirection (>) which could write to arbitrary files"
    };
  }
  return {
    behavior: "passthrough",
    message: "No dangerous patterns"
  };
}