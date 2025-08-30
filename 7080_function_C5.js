function C5(A = 0, B = "other") {
  t9(A, B).catch(Q => {
    zA(`Graceful shutdown failed: ${Q}`);
    process.exit(A);
  });
}