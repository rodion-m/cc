function DpB(A) {
  let [B, Q] = id.useState(false);
  let [Z, G] = id.useState(null);
  let [Y, I] = id.useState(null);
  let W = id.useCallback(async X => {
    Q(true);
    G(null);
    I(X);
    J1("tengu_teleport_resume_session", {
      source: A,
      session_id: X.id
    });
    try {
      let F = await wP0(X.id, async V => {
        let K = {
          message: V instanceof nY ? V.message : `Failed to resume session: ${V.message}`,
          formattedMessage: V instanceof nY ? V.formattedMessage : undefined,
          isOperationError: V instanceof nY
        };
        G(K);
        Q(false);
      });
      Q(false);
      return F;
    } catch (F) {
      let V = {
        message: F instanceof nY ? F.message : F instanceof Error ? F.message : String(F),
        formattedMessage: F instanceof nY ? F.formattedMessage : undefined,
        isOperationError: F instanceof nY
      };
      G(V);
      Q(false);
      return null;
    }
  }, [A]);
  let J = id.useCallback(() => {
    G(null);
  }, []);
  return {
    resumeSession: W,
    isResuming: B,
    error: Z,
    selectedSession: Y,
    clearError: J
  };
}