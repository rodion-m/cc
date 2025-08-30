(A, B = 2) => {
  return A.replace(/^\t+/gm, Q => " ".repeat(Q.length * B));
}