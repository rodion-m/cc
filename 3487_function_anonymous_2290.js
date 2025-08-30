A => {
    if (!A) {
      return {
        effective: 30000,
        status: "valid"
      };
    }
    let Z = parseInt(A, 10);
    if (isNaN(Z) || Z <= 0) {
      return {
        effective: 30000,
        status: "invalid",
        message: `Invalid value "${A}" (using default: 30000)`
      };
    }
    if (Z > 50000) {
      return {
        effective: 50000,
        status: "capped",
        message: `Capped from ${Z} to 50000`
      };
    }
    return {
      effective: Z,
      status: "valid"
    };
  }