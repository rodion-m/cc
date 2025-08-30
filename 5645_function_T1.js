async function $T1(A, B, Q) {
  BJ0();
  A = await A;
  B ||= _71(A);
  if (cQ6(A)) {
    if (A instanceof File && B == null && Q == null) {
      return A;
    }
    return Pu([await A.arrayBuffer()], B ?? A.name, {
      type: A.type,
      lastModified: A.lastModified,
      ...Q
    });
  }
  if (lQ6(A)) {
    let G = await A.blob();
    B ||= new URL(A.url).pathname.split(/[\\/]/).pop();
    return Pu(await ZJ0(G), B, Q);
  }
  let Z = await ZJ0(A);
  if (!Q?.type) {
    let G = Z.find(Y => typeof Y === "object" && "type" in Y && Y.type);
    if (typeof G === "string") {
      Q = {
        ...Q,
        type: G
      };
    }
  }
  return Pu(Z, B, Q);
}