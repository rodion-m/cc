function VL6(A) {
  let {
    originalCommand: B
  } = A;
  if (/\$IFS|\$\{IFS\}/.test(B)) {
    return {
      behavior: "ask",
      message: "Command contains IFS variable usage which could bypass security validation"
    };
  }
  return {
    behavior: "passthrough",
    message: "No IFS injection detected"
  };
}