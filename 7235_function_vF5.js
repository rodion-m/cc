function vF5(A) {
  zb1.push(A);
  return () => {
    zb1 = zb1.filter(B => B !== A);
  };
}