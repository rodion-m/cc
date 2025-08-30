function Sq6(A) {
  Pq6();
  jj1.push(A);
  return () => {
    jj1 = jj1.filter(B => B !== A);
  };
}