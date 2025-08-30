async function j8A(A, B, Q) {
  try {
    return (await Ly(["-l", "."], A, B)).slice(0, Q);
  } catch {
    return [];
  }
}