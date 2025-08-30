function sk1(A, B, Q) {
  if (!Oo1(A)) {
    return null;
  }
  if (!Go1(B).isValid) {
    return null;
  }
  let G = Q();
  let Y = Go1(G);
  if (!Y.isValid) {
    return {
      result: false,
      message: `Claude Code settings.json validation failed after edit:
${Y.error}

Full schema:
${Y.fullSchema}
IMPORTANT: Do not update the env unless explicitly instructed to do so.`,
      errorCode: 10
    };
  }
  return null;
}