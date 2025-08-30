function nG(A) {
  for (let B = 0; B < A.length; B += 2000) {
    process.stdout.write(A.substring(B, B + 2000));
  }
}