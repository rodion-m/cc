static async load(B) {
    let Q;
    if (B instanceof Uint8Array) {
      Q = Promise.resolve(B);
    } else if (globalThis.process?.versions.node) {
      Q = (await import("fs/promises")).readFile(B);
    } else {
      Q = fetch(B).then(W => W.arrayBuffer().then(J => {
        if (W.ok) {
          return new Uint8Array(J);
        } else {
          let X = new TextDecoder("utf-8").decode(J);
          throw new Error(`Language.load failed with status ${W.status}.

${X}`);
        }
      }));
    }
    let Z = await t1.loadWebAssemblyModule(await Q, {
      loadAsync: true
    });
    let G = Object.keys(Z);
    let Y = G.find(W => gN6.test(W) && !W.includes("external_scanner_"));
    if (!Y) {
      console.log(`Couldn't find language function in WASM file. Symbols:
${JSON.stringify(G, null, 2)}`);
      throw new Error("Language.load failed: no language function found in WASM file");
    }
    let I = Z[Y]();
    return new A($x, I);
  }