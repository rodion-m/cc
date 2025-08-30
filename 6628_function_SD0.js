async function SD0(A, B, Q = fetch) {
  try {
    return await Q(A, {
      headers: B
    });
  } catch (Z) {
    if (Z instanceof TypeError) {
      if (B) {
        return SD0(A, undefined, Q);
      } else {
        return;
      }
    }
    throw Z;
  }
}