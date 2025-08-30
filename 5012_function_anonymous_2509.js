() => {
  let B = (g2() || {}).apiKeyHelper;
  if (!B) {
    return null;
  }
  try {
    let Q = a7(B)?.toString().trim();
    if (!Q) {
      throw new Error("apiKeyHelper did not return a valid value");
    }
    return Q;
  } catch (Q) {
    let Z = o1.red("Error getting API key from apiKeyHelper (in settings or ~/.claude.json):");
    if (Q instanceof Error && "stderr" in Q) {
      console.error(Z, String(Q.stderr));
    } else if (Q instanceof Error) {
      console.error(Z, Q.message);
    } else {
      console.error(Z, Q);
    }
    return " ";
  }
}