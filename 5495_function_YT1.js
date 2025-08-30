function YT1(A) {
  return (A.match(/\r\n|\r|\n/g) || []).length;
}