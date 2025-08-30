function A(B, Q, Z) {
  function G(Y, I) {
    return "[Axios v" + Yf + "] Transitional option '" + Y + "'" + I + (Z ? ". " + Z : "");
  }
  return (Y, I, W) => {
    if (B === false) {
      throw new c2(G(I, " has been removed" + (Q ? " in " + Q : "")), c2.ERR_DEPRECATED);
    }
    if (Q && !Dv0[I]) {
      Dv0[I] = true;
      console.warn(G(I, " has been deprecated since v" + Q + " and will be removed in the near future"));
    }
    if (B) {
      return B(Y, I, W);
    } else {
      return true;
    }
  };
}