function _N2(A, B) {
  if (B) {
    if (!wY0(A)) {
      console.error(`Error: Cannot delete '${A}'. Only these keys can be modified: ${C81.join(", ")}`);
      process.exit(1);
    }
    let Q = V0();
    delete Q[A];
    PA(Q);
  } else {
    if (!qY0(A)) {
      console.error(`Error: Cannot delete '${A}'. Only these keys can be modified: ${U81.join(", ")}. Did you mean --global?`);
      process.exit(1);
    }
    let Q = D9();
    delete Q[A];
    u8(Q);
  }
}