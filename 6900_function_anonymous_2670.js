(A, B = {}) => {
    let Q = "]1337;";
    let Z = typeof B.x !== "undefined";
    let G = typeof B.y !== "undefined";
    if ((Z || G) && (!Z || !G || typeof B.length === "undefined")) {
      throw new Error("`x`, `y` and `length` must be defined when `x` or `y` is defined");
    }
    A = A.replace(/\|/g, "");
    Q += B.isHidden ? "AddHiddenAnnotation=" : "AddAnnotation=";
    if (B.length > 0) {
      Q += (Z ? [A, B.length, B.x, B.y] : [B.length, A]).join("|");
    } else {
      Q += A;
    }
    return Q + "";
  }