annotation(A, B = {}) {
    let Q = `${k81}1337;`;
    let Z = B.x !== undefined;
    let G = B.y !== undefined;
    if ((Z || G) && (!Z || !G || B.length === undefined)) {
      throw new Error("`x`, `y` and `length` must be defined when `x` or `y` is defined");
    }
    A = A.replaceAll("|", "");
    Q += B.isHidden ? "AddHiddenAnnotation=" : "AddAnnotation=";
    if (B.length > 0) {
      Q += (Z ? [A, B.length, B.x, B.y] : [B.length, A]).join("|");
    } else {
      Q += A;
    }
    return Q + No;
  }