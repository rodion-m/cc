async function Sw(A, B) {
  var Q;
  var Z;
  try {
    return await TD0(A, B);
  } catch (G) {
    if (G instanceof Ne || G instanceof Me) {
      await ((Q = A.invalidateCredentials) === null || Q === undefined ? undefined : Q.call(A, "all"));
      return await TD0(A, B);
    } else if (G instanceof Le) {
      await ((Z = A.invalidateCredentials) === null || Z === undefined ? undefined : Z.call(A, "tokens"));
      return await TD0(A, B);
    }
    throw G;
  }
}