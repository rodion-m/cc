function D_(A, B, Q) {
  if (!$Y0) {
    throw new Error("Config accessed before allowed.");
  }
  let Z = M1();
  if (!Z.existsSync(A)) {
    let G = `${A}.backup`;
    if (Z.existsSync(G)) {
      process.stdout.write(`
Claude configuration file not found at: ${A}
A backup file exists at: ${G}
You can manually restore it by running: cp "${G}" "${A}"

`);
    }
    return oA1(B);
  }
  try {
    let G = Z.readFileSync(A, {
      encoding: "utf-8"
    });
    try {
      let Y = JSON.parse(G);
      return {
        ...oA1(B),
        ...Y
      };
    } catch (Y) {
      let I = Y instanceof Error ? Y.message : String(Y);
      throw new cf(I, A, B);
    }
  } catch (G) {
    if (G instanceof cf && Q) {
      throw G;
    }
    if (G instanceof cf) {
      zA(`Config file corrupted, resetting to defaults: ${G.message}`);
      w1(G);
      process.stdout.write(`
Claude configuration file at ${A} is corrupted: ${G.message}
`);
      let Y = `${A}.corrupted.${Date.now()}`;
      try {
        Z.copyFileSync(A, Y);
        zA(`Corrupted config backed up to: ${Y}`);
      } catch {}
      let I = `${A}.backup`;
      process.stdout.write(`
Claude configuration file at ${A} is corrupted
The corrupted file has been backed up to: ${Y}
`);
      if (Z.existsSync(I)) {
        process.stdout.write(`A backup file exists at: ${I}
You can manually restore it by running: cp "${I}" "${A}"

`);
      } else {
        process.stdout.write(`
`);
      }
    }
    return oA1(B);
  }
}