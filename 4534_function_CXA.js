function CXA(A, B = {}, Q) {
  if (A) {
    return Qh.create().superRefine((Z, G) => {
      let Y = A(Z);
      if (Y instanceof Promise) {
        return Y.then(I => {
          if (!I) {
            let W = VXA(B, Z);
            let J = W.fatal ?? Q ?? true;
            G.addIssue({
              code: "custom",
              ...W,
              fatal: J
            });
          }
        });
      }
      if (!Y) {
        let I = VXA(B, Z);
        let W = I.fatal ?? Q ?? true;
        G.addIssue({
          code: "custom",
          ...I,
          fatal: W
        });
      }
      return;
    });
  }
  return Qh.create();
}