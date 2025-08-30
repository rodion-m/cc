function uBQ(A) {
  return A.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (B, Q, Z) => {
    return Q.toUpperCase() + Z;
  });
}