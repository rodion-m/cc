function Ko() {
  let A = V0();
  if (A.userID) {
    return A.userID;
  }
  let B = sn4(32).toString("hex");
  PA({
    ...A,
    userID: B
  });
  return B;
}