function hgB(A, B) {
  if (B) {
    if (A) {
      return `agent:${A}`;
    } else {
      return "agent:default";
    }
  } else {
    return "agent:custom";
  }
}