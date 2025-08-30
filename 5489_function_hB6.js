async function hB6(A) {
  let Q = [];
  let Z = process.env.XDG_CONFIG_HOME;
  if (Z) {
    Q.push(m_(Z, "ghostty", "config"));
  } else {
    Q.push(m_(xW0(), ".config", "ghostty", "config"));
  }
  if (GT1() === "darwin") {
    Q.push(m_(xW0(), "Library", "Application Support", "com.mitchellh.ghostty", "config"));
  }
  let G = null;
  let Y = false;
  for (let I of Q) {
    if (M1().existsSync(I)) {
      G = I;
      Y = true;
      break;
    }
  }
  if (!G) {
    G = Q[0] ?? null;
    Y = false;
  }
  if (!G) {
    throw new Error("No valid config path found for Ghostty");
  }
  try {
    let I = "";
    if (Y) {
      I = M1().readFileSync(G, {
        encoding: "utf-8"
      });
      if (I.includes("shift+enter")) {
        return `${eB("warning", A)}(
          'Found existing Ghostty Shift+Enter key binding. Remove it to continue.',
        )}${PG}${o1.dim(`See ${G}`)}${PG}`;
      }
      let J = Lj2(4).toString("hex");
      let X = `${G}.${J}.bak`;
      try {
        M1().copyFileSync(G, X);
      } catch {
        return `${eB("warning", A)("Error backing up existing Ghostty config. Bailing out.")}${PG}${o1.dim(`See ${G}`)}${PG}${o1.dim(`Backup path: ${X}`)}${PG}`;
      }
    } else {
      let J = bB6(G);
      if (!M1().existsSync(J)) {
        M1().mkdirSync(J);
      }
    }
    let W = I;
    if (I && !I.endsWith(`
`)) {
      W += `
`;
    }
    W += `keybind = shift+enter=text:\\x1b\\r
`;
    M1().writeFileSync(G, W, {
      encoding: "utf-8",
      flush: false
    });
    return `${eB("success", A)("Installed Ghostty Shift+Enter key binding")}${PG}${eB("success", A)("You may need to restart Ghostty for changes to take effect")}${PG}${o1.dim(`See ${G}`)}${PG}`;
  } catch (I) {
    w1(I instanceof Error ? I : new Error(String(I)));
    throw new Error("Failed to install Ghostty Shift+Enter key binding");
  }
}