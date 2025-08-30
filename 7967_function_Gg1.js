function Gg1(A, B) {
  A.setInProgressToolUseIDs(Q => new Set([...Q].filter(Z => Z !== B)));
}