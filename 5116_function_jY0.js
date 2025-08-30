async function jY0() {
  try {
    if (!M1().existsSync(C_)) {
      M1().mkdirSync(C_);
    }
    if (!M1().existsSync(sN2)) {
      let B = {
        name: "claude-local",
        version: "0.0.1",
        private: true
      };
      M1().writeFileSync(sN2, JSON.stringify(B, null, 2), {
        encoding: "utf8",
        flush: false
      });
    }
    let A = w81(C_, "claude");
    if (!M1().existsSync(A)) {
      let B = `#!/bin/bash
exec "${C_}/node_modules/.bin/claude" "$@"`;
      M1().writeFileSync(A, B, {
        encoding: "utf8",
        flush: false
      });
      await Q2("chmod", ["+x", A]);
    }
    return true;
  } catch (A) {
    w1(A instanceof Error ? A : new Error(String(A)));
    return false;
  }
}