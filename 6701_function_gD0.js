async function gD0(A) {
  if (bD0(A)) {
    let B = FBB(A);
    if (B) {
      try {
        if ((await P3(B, ["--list-extensions"], {
          env: kk1()
        })).stdout?.includes(o_6)) {
          return true;
        }
      } catch {}
    }
  } else if (lU(A)) {
    return ABB(A);
  }
  return false;
}