function jj2(A) {
  let B = /\[(Pasted text|Image|\.\.\.Truncated text) #(\d+)(?: \+\d+ lines)?(\.)*\]/g;
  return [...A.matchAll(B)].map(Z => ({
    id: parseInt(Z[2] || "0"),
    match: Z[0]
  })).filter(Z => Z.id > 0);
}