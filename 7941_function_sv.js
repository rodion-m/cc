function sv(A, B) {
  let Q = B.find(Z => Z.userFacingName() === A || Z.aliases?.includes(A));
  if (!Q) {
    throw ReferenceError(`Command ${A} not found. Available commands: ${B.map(Z => {
      let G = Z.userFacingName();
      if (Z.aliases) {
        return `${G} (aliases: ${Z.aliases.join(", ")})`;
      } else {
        return G;
      }
    }).sort((Z, G) => Z.localeCompare(G)).join(", ")}`);
  }
  return Q;
}