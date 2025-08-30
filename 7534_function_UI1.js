function UI1() {
  let A = M1();
  let B = y01();
  try {
    if (A.existsSync(B.executable)) {
      A.unlinkSync(B.executable);
      x1(`Removed claude symlink at ${B.executable}`);
    }
  } catch (Q) {
    w1(new Error(`Failed to remove claude symlink: ${Q}`));
  }
}