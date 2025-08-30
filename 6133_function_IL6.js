function IL6(A) {
  let {
    originalCommand: B,
    baseCommand: Q
  } = A;
  if (Q !== "jq") {
    return {
      behavior: "passthrough",
      message: "Not jq"
    };
  }
  if (/\bsystem\s*\(/.test(B)) {
    return {
      behavior: "ask",
      message: "jq command contains system() function which executes arbitrary commands"
    };
  }
  let Z = B.substring(3).trim();
  if (/(?:^|\s)(?:[^'"\s-][^\s]*\s+)?(?:\/|~|\w+\.\w+)/.test(Z) && !/^\.[^\s]+$/.test(Z)) {
    return {
      behavior: "ask",
      message: "jq command contains file arguments - jq should only read from stdin in read-only mode"
    };
  }
  return {
    behavior: "passthrough",
    message: "jq command is safe"
  };
}