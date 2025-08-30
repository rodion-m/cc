function EN2() {
  if (process.platform === "darwin") {
    try {
      let A = F91();
      a7(`security delete-generic-password -a $USER -s "${A}"`);
    } catch (A) {
      w1(A);
    }
  }
}