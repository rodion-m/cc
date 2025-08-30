function qT5(A) {
  return A.filter(B => {
    return AP0(B.id) >= B.cooldownSessions;
  });
}