function dlB() {
  let Q = ((g2() || {}).cleanupPeriodDays ?? CP5) * 24 * 60 * 60 * 1000;
  return new Date(Date.now() - Q);
}