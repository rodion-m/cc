function HI9(A) {
  eQ1.add(A);
  return () => {
    eQ1.delete(A);
  };
}