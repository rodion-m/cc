function aM5(A) {
  let B = A.match(/(\d+) insertions?\(\+\)(?:, (\d+) deletions?\(-\))?/);
  if (!B) {
    let Q = A.match(/(\d+) deletions?\(-\)/);
    if (Q && Q[1]) {
      return {
        insertions: 0,
        deletions: parseInt(Q[1], 10)
      };
    }
    return {
      insertions: 0,
      deletions: 0
    };
  }
  return {
    insertions: parseInt(B[1] ?? "0", 10),
    deletions: B[2] ? parseInt(B[2], 10) : 0
  };
}