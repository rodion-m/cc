function ej2({
  allowedToolsCli: A,
  disallowedToolsCli: B,
  networkSandboxConfig: Q,
  permissionMode: Z,
  addDirs: G
}) {
  let Y = so(A);
  let I = so(B);
  let W = [];
  let J = new Map();
  let X = process.env.PWD;
  if (X && X !== KQ() && OQ6({
    originalCwd: KQ(),
    processPwd: X
  })) {
    J.set(X, {
      path: X,
      source: "session"
    });
  }
  let F = bXA({
    mode: Z,
    additionalWorkingDirectories: J,
    alwaysAllowRules: {
      cliArg: Y
    },
    alwaysDenyRules: {
      cliArg: I
    },
    alwaysAskRules: {},
    isBypassPermissionsModeAvailable: Z === "bypassPermissions",
    ...(Q && {
      networkSandboxConfig: Q
    })
  }, Lz1());
  let K = [...((g2() || {}).permissions?.additionalDirectories || []), ...G];
  for (let H of K) {
    let z = U71(H, F);
    if (z.resultType === "success") {
      F = iF(F, {
        type: "addDirectories",
        directories: [z.absolutePath],
        destination: "cliArg"
      });
    } else if (z.resultType !== "alreadyInWorkingDirectory") {
      W.push(E71(z));
    }
  }
  return {
    toolPermissionContext: F,
    warnings: W
  };
}