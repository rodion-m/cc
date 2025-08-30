async function LU5(A, B, Q, Z = {}) {
  let G = M1();
  let Y = await GB.get(A, {
    timeout: 300000,
    responseType: "arraybuffer",
    ...Z
  });
  let I = qU5("sha256");
  I.update(Y.data);
  let W = I.digest("hex");
  if (W !== B) {
    throw new Error(`Checksum mismatch: expected ${B}, got ${W}`);
  }
  (await import("fs")).writeFileSync(Q, Buffer.from(Y.data));
  G.chmodSync(Q, 493);
}