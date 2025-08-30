A => {
  return A.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function B(Q, Z, G) {
    return Z.toUpperCase() + G;
  });
}