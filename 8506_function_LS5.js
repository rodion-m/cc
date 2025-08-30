function LS5() {
  let A = V0();
  PA({
    ...A,
    numStartups: (A.numStartups ?? 0) + 1
  });
  MS5();
  Ft0()?.add(1);
}