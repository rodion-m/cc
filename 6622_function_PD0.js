async function PD0(A) {
  let B = A instanceof Response ? A.status : undefined;
  let Q = A instanceof Response ? await A.text() : A;
  try {
    let Z = Hk1.parse(JSON.parse(Q));
    let {
      error: G,
      error_description: Y,
      error_uri: I
    } = Z;
    return new (d2B[G] || bx)(Y || "", I);
  } catch (Z) {
    let G = `${B ? `HTTP ${B}: ` : ""}Invalid OAuth error response: ${Z}. Raw body: ${Q}`;
    return new bx(G);
  }
}