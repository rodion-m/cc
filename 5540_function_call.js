async call(A, B, Q) {
    let Z = Q.trim();
    let G = U71(Z, B.getToolPermissionContext());
    if (G.resultType !== "success") {
      let Y = E71(G);
      return FP.default.createElement(NQ6, {
        message: Y,
        args: Q,
        onDone: () => A(Y)
      });
    }
    return FP.default.createElement(FT1, {
      directoryPath: G.absolutePath,
      permissionContext: B.getToolPermissionContext(),
      onAddDirectory: (Y, I) => {
        let J = {
          type: "addDirectories",
          directories: [Y],
          destination: I ? "localSettings" : "session"
        };
        let X = iF(B.getToolPermissionContext(), J);
        B.setToolPermissionContext(X);
        let F;
        if (I) {
          try {
            Jh(J);
            F = `Added ${o1.bold(Y)} as a working directory and saved to local settings`;
          } catch (V) {
            F = `Added ${o1.bold(Y)} as a working directory. Failed to save to local settings: ${V instanceof Error ? V.message : "Unknown error"}`;
          }
        } else {
          F = `Added ${o1.bold(Y)} as a working directory for this session`;
        }
        A(F);
      },
      onCancel: () => {
        A(`Did not add ${o1.bold(G.absolutePath)} as a working directory.`);
      }
    });
  }