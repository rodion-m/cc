async function s_6(A) {
  if (!RK()) {
    return [() => {}, Te(JBB, "vendor", A)];
  }
  let B = global.Bun;
  let Q = `vendor_${A.replace(/\//g, "_")}`;
  let Z = B?.embeddedFiles?.find(X => X.name === Q);
  if (!Z) {
    throw new Error(`Embedded vendor file not found: ${Q}`);
  }
  let G = hZ1(iB(), ".anthropic", "claude-code", "vendor-temp");
  let Y = M1();
  if (!Y.existsSync(G)) {
    Y.mkdirSync(G);
  }
  let I = hZ1(G, A);
  let W = await Z.arrayBuffer();
  Y.writeFileSync(I, Buffer.from(W).toString("base64"), {
    encoding: "base64",
    flush: false
  });
  return [() => {
    try {
      if (Y.existsSync(I)) {
        Y.unlinkSync(I);
      }
    } catch (X) {
      w1(X instanceof Error ? X : new Error(String(X)));
    }
  }, I];
}