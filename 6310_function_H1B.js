function H1B(A) {
  let B = Xp();
  B.add(A);
  return () => {
    B.delete(A);
  };
}