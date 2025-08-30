async function ar2(A) {
  if (ir2) {
    await ir2;
  }
  if (!pr2) {
    throw new Error("HTTP proxy server not initialized. Call initializeNetworkProxy first.");
  }
  let B = JQ();
  switch (B) {
    case "macos":
      return cr2(A, pr2);
    case "linux":
      if (!nr2) {
        throw new Error("Linux sandbox not initialized. Call initializeNetworkProxy first.");
      }
      return lr2(A, nr2);
    default:
      throw new Error(`Network sandboxing is not supported on ${B}`);
  }
}