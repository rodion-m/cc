function rI1(A, B) {
  return B.some(Q => Q.userFacingName() === A || Q.aliases?.includes(A));
}