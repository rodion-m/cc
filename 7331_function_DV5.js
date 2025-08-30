async function DV5() {
  let A = Zd();
  if (A.length === 0) {
    return null;
  }
  let B = A.sort((Z, G) => G.content.length - Z.content.length).map(Z => `${Z.path}: ${Z.content.length.toLocaleString()} chars`);
  return {
    type: "claudemd_files",
    severity: "warning",
    message: A.length === 1 ? `Large CLAUDE.md file detected (${A[0].content.length.toLocaleString()} chars > ${GS.toLocaleString()})` : `${A.length} large CLAUDE.md files detected (each > ${GS.toLocaleString()} chars)`,
    details: B,
    currentValue: A.length,
    threshold: GS
  };
}