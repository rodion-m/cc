function mq6(A) {
  let B = /'(?:[^'\\]|\\.)*\n(?:[^'\\]|\\.)*'/;
  let Q = /"(?:[^"\\]|\\.)*\n(?:[^"\\]|\\.)*"/;
  return B.test(A) || Q.test(A);
}