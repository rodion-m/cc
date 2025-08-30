function UU5(A, B, Q) {
  let Z = wg(A);
  if (A === null && o2()) {
    let G = $q1();
    if (B) {
      let Y = Q ? ` · Resets at ${DC(Q, true)}` : "";
      Z = `${o1.bold("Default")} ${G} (currently Sonnet${Y})`;
    } else if (OG()) {
      Z = `${o1.bold("Default")} ${G} (currently Opus)`;
    } else {
      Z = `${o1.bold("Sonnet")} ${G}`;
    }
  }
  return Z;
}