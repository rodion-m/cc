function kQB(A) {
  if (process.env.CLAUDE_CODE_USE_BEDROCK || process.env.CLAUDE_CODE_USE_VERTEX) {
    return false;
  }
  return [Nh.firstParty, Lh.firstParty, y$.firstParty, wh.firstParty, qh.firstParty].includes(A);
}