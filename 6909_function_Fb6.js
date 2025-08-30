function Fb6() {
  Q_1 = true;
  let A = V0();
  if (A.initialDataSharingMessageSeen) {
    return;
  }
  PA({
    ...A,
    initialDataSharingMessageSeen: true
  });
}