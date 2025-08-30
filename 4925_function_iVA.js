function iVA(A) {
  let B = A.toLowerCase();
  if (B.includes("claude-sonnet-4") && B.includes("[1m]")) {
    return "Sonnet 4 (with 1M token context)";
  }
  if (B.includes("claude-sonnet-4")) {
    return "Sonnet 4";
  }
  if (B.includes("claude-opus-4-1")) {
    return "Opus 4.1";
  }
  if (B.includes("claude-opus-4")) {
    return "Opus 4";
  }
  if (B.includes("claude-3-7-sonnet")) {
    return "Claude 3.7 Sonnet";
  }
  if (B.includes("claude-3-5-sonnet")) {
    return "Claude 3.5 Sonnet";
  }
  if (B.includes("claude-3-5-haiku")) {
    return "Claude 3.5 Haiku";
  }
  return;
}