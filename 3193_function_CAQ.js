A => {
  if (A.charCodeAt(0) === 65279) {
    A = A.slice(1);
  }
  return A;
}