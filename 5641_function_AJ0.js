async (A, B, Q) => {
  if (Q === undefined) {
    return;
  }
  if (Q == null) {
    throw new TypeError(`Received null for "${B}"; to pass null in FormData, you must use the string 'null'`);
  }
  if (typeof Q === "string" || typeof Q === "number" || typeof Q === "boolean") {
    A.append(B, String(Q));
  } else if (Q instanceof Response) {
    let Z = {};
    let G = Q.headers.get("Content-Type");
    if (G) {
      Z = {
        type: G
      };
    }
    A.append(B, Pu([await Q.blob()], _71(Q), Z));
  } else if (QJ0(Q)) {
    A.append(B, Pu([await new Response(HT1(Q)).blob()], _71(Q)));
  } else if (dQ6(Q)) {
    A.append(B, Pu([Q], _71(Q), {
      type: Q.type
    }));
  } else if (Array.isArray(Q)) {
    await Promise.all(Q.map(Z => AJ0(A, B + "[]", Z)));
  } else if (typeof Q === "object") {
    await Promise.all(Object.entries(Q).map(([Z, G]) => AJ0(A, `${B}[${Z}]`, G)));
  } else {
    throw new TypeError(`Invalid value given to form, expected a string, number, boolean, object, Array, File or Blob but got ${Q} instead`);
  }
}