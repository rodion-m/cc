function jN2() {
  let A = V0();
  if (!A.firstStartTime) {
    PA({
      ...A,
      firstStartTime: new Date().toISOString()
    });
  }
}