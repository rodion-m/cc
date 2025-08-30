async function f_6(A, {
  metadata: B,
  clientMetadata: Q,
  fetchFn: Z
}) {
  let G;
  if (B) {
    if (!B.registration_endpoint) {
      throw new Error("Incompatible auth server: does not support dynamic client registration");
    }
    G = new URL(B.registration_endpoint);
  } else {
    G = new URL("/register", A);
  }
  let Y = await (Z ?? fetch)(G, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(Q)
  });
  if (!Y.ok) {
    throw await PD0(Y);
  }
  return g2B.parse(await Y.json());
}