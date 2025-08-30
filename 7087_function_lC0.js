async function lC0() {
  try {
    let A = await Xf6();
    if (!A) {
      return {
        hasPermissions: false,
        npmPrefix: null
      };
    }
    let B = false;
    try {
      M1().accessSync(A, Yf6.W_OK);
      B = true;
    } catch {
      B = false;
    }
    if (B) {
      return {
        hasPermissions: true,
        npmPrefix: A
      };
    }
    w1(new Error("Insufficient permissions for global npm install."));
    return {
      hasPermissions: false,
      npmPrefix: A
    };
  } catch (A) {
    w1(A);
    return {
      hasPermissions: false,
      npmPrefix: null
    };
  }
}