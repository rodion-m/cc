function XVA(A, B) {
  let Q = M1();
  if (!Q.existsSync(A)) {
    return {
      settings: null,
      errors: []
    };
  }
  try {
    let {
      resolvedPath: Z
    } = OK(Q, A);
    let G = sF(Z);
    if (G.trim() === "") {
      return {
        settings: {},
        errors: []
      };
    }
    let Y = S3(G);
    let I = ui.safeParse(Y);
    if (!I.success) {
      wI9(B, I.error);
      return {
        settings: null,
        errors: Zo1(I.error, A)
      };
    }
    return {
      settings: I.data,
      errors: []
    };
  } catch (Z) {
    qI9(Z, A);
    return {
      settings: null,
      errors: []
    };
  }
}