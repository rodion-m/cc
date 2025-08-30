function aN5() {
  let A = V0();
  let B = (A.memoryUsageCount || 0) + 1;
  PA({
    ...A,
    memoryUsageCount: B
  });
}