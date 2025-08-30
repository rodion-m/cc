() => {
  let A = process.argv.find(Q => Q.startsWith("--debug="));
  if (!A) {
    return null;
  }
  let B = A.substring(8);
  return b6A(B);
}