function pcB({
  autoConnectIdeFlag: A,
  ideToInstallExtension: B,
  setDynamicMcpConfig: Q,
  setShowIdeOnboarding: Z,
  setIDEInstallationState: G
}) {
  lcB.useEffect(() => {
    function Y(I) {
      if (!I) {
        return;
      }
      if (!V0().autoConnectIde && !A && !sI() && !B && !I9(process.env.CLAUDE_CODE_AUTO_CONNECT_IDE) || !!FH1(process.env.CLAUDE_CODE_AUTO_CONNECT_IDE)) {
        return;
      }
      Q(X => {
        if (X?.ide) {
          return X;
        }
        return {
          ...X,
          ide: {
            type: I.url.startsWith("ws:") ? "ws-ide" : "sse-ide",
            url: I.url,
            ideName: I.name,
            authToken: I.authToken,
            ideRunningInWindows: I.ideRunningInWindows,
            scope: "dynamic"
          }
        };
      });
    }
    DBB(Y, B, () => Z(true), I => G(I));
  }, [A, B, Q, Z, G]);
}