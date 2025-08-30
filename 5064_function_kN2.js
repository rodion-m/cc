function kN2(A, B, Q) {
  if (Q) {
    if (!wY0(A)) {
      console.error(`Error: Cannot set '${A}'. Only these keys can be modified: ${C81.join(", ")}`);
      process.exit(1);
    }
    if (on4(A, Q) && typeof B === "string") {
      try {
        let G = JSON.parse(B);
        if (typeof G !== "object" || G === null || Array.isArray(G)) {
          console.error("Error: 'env' must be a valid JSON object");
          process.exit(1);
        }
        let Y = V0();
        PA({
          ...Y,
          [A]: G
        });
        process.exit(0);
      } catch (G) {
        console.error(`Error: Failed to parse JSON for 'env': ${G instanceof Error ? G.message : String(G)}`);
        process.exit(1);
      }
    }
    if (Fo(A, Q) && typeof B === "string") {
      console.warn(o1.yellow(`Warning: '${A}' is an array type. Automatically using 'config add' instead of 'config set'.`));
      let G = B.split(",").map(Y => Y.trim()).filter(Y => Y.length > 0);
      pM1(A, G, Q);
      return;
    }
    let Z = V0();
    PA({
      ...Z,
      [A]: B
    });
  } else {
    if (!qY0(A)) {
      console.error(`Error: Cannot set '${A}'. Only these keys can be modified: ${U81.join(", ")}. Did you mean --global?`);
      process.exit(1);
    }
    if (Fo(A, Q) && typeof B === "string") {
      console.warn(o1.yellow(`Warning: '${A}' is an array type. Automatically using 'config add' instead of 'config set'.`));
      let G = B.split(",").map(Y => Y.trim()).filter(Y => Y.length > 0);
      pM1(A, G, Q);
      return;
    }
    let Z = D9();
    u8({
      ...Z,
      [A]: B
    });
  }
  process.exit(0);
}