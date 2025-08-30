function Ug(A, B) {
  return A.find(Q => Q.includes(B)) ?? null;
}