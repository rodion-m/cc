function eB1(A) {
  for (let B = 0; B < A.length; B += 2000) {
    process.stderr.write(A.substring(B, B + 2000));
  }
}