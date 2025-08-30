async function SpB(A, B) {
  try {
    let Q = await ke(A, B);
    if (Q.type === "connected") {
      return "✓ Connected";
    } else if (Q.type === "needs-auth") {
      return "⚠ Needs authentication";
    } else {
      return "✗ Failed to connect";
    }
  } catch (Q) {
    return "✗ Connection error";
  }
}