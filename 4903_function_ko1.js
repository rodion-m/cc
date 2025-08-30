function ko1() {
  let A = iB();
  let B = ".credentials.json";
  let Q = uI9(A, ".credentials.json");
  return {
    name: "plaintext",
    read() {
      if (M1().existsSync(Q)) {
        try {
          let Z = M1().readFileSync(Q, {
            encoding: "utf8"
          });
          return JSON.parse(Z);
        } catch (Z) {
          return null;
        }
      }
      return null;
    },
    update(Z) {
      try {
        if (!M1().existsSync(A)) {
          M1().mkdirSync(A);
        }
        M1().writeFileSync(Q, JSON.stringify(Z), {
          encoding: "utf8",
          flush: false
        });
        M1().chmodSync(Q, 384);
        return {
          success: true,
          warning: "Warning: Storing credentials in plaintext."
        };
      } catch (G) {
        return {
          success: false
        };
      }
    },
    delete() {
      if (M1().existsSync(Q)) {
        try {
          M1().unlinkSync(Q);
          return true;
        } catch (Z) {
          return false;
        }
      }
      return true;
    }
  };
}