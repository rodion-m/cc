function _W0(A = "VSCode", B) {
  let Q = A === "VSCode" ? "Code" : A;
  let Z = m_(xW0(), GT1() === "win32" ? m_("AppData", "Roaming", Q, "User") : GT1() === "darwin" ? m_("Library", "Application Support", Q, "User") : m_(".config", Q, "User"));
  let G = m_(Z, "keybindings.json");
  try {
    let Y = "[]";
    let I = [];
    if (!M1().existsSync(Z)) {
      M1().mkdirSync(Z);
    }
    if (M1().existsSync(G)) {
      Y = M1().readFileSync(G, {
        encoding: "utf-8"
      });
      I = t6A(Y) ?? [];
      let F = Lj2(4).toString("hex");
      let V = `${G}.${F}.bak`;
      try {
        M1().copyFileSync(G, V);
      } catch {
        return `${eB("warning", B)(`Error backing up existing ${A} terminal keybindings. Bailing out.`)}${PG}${o1.dim(`See ${G}`)}${PG}${o1.dim(`Backup path: ${V}`)}${PG}`;
      }
    }
    if (I.find(F => F.key === "shift+enter" && F.command === "workbench.action.terminal.sendSequence" && F.when === "terminalFocus")) {
      return `${eB("warning", B)(`Found existing ${A} terminal Shift+Enter key binding. Remove it to continue.`)}${PG}${o1.dim(`See ${G}`)}${PG}`;
    }
    let X = e6A(Y, {
      key: "shift+enter",
      command: "workbench.action.terminal.sendSequence",
      args: {
        text: `\\\r
`
      },
      when: "terminalFocus"
    });
    M1().writeFileSync(G, X, {
      encoding: "utf-8",
      flush: false
    });
    return `${eB("success", B)(`Installed ${A} terminal Shift+Enter key binding`)}${PG}${o1.dim(`See ${G}`)}${PG}`;
  } catch (Y) {
    w1(Y instanceof Error ? Y : new Error(String(Y)));
    throw new Error(`Failed to install ${A} terminal Shift+Enter key binding`);
  }
}