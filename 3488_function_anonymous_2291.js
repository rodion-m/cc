A => {
    if (!A) {
      return {
        effective: 32000,
        status: "valid"
      };
    }
    let B = parseInt(A, 10);
    if (isNaN(B) || B <= 0) {
      return {
        effective: 32000,
        status: "invalid",
        message: `Invalid value "${A}" (using default: 32000)`
      };
    }
    if (B > 32000) {
      return {
        effective: 32000,
        status: "capped",
        message: `Capped from ${B} to 32000`
      };
    }
    return {
      effective: B,
      status: "valid"
    };
  }