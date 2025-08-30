function LcB({
  messages: A
}) {
  let B = fS.useRef();
  let [{
    toolPermissionContext: Q,
    statusLineText: Z
  }, G] = k9();
  let Y = fS.useRef({
    messageId: null,
    exceeds200kTokens: false,
    permissionMode: Q.mode
  });
  let I = fS.useCallback(async F => {
    B.current?.abort();
    let V = new AbortController();
    B.current = V;
    try {
      let K = Y.current.exceeds200kTokens;
      if (F !== undefined) {
        let D = F.filter(L => L.type === "assistant");
        let C = D[D.length - 1];
        let w = C?.uuid || C?.message?.id || null;
        if (w !== Y.current.messageId) {
          K = tk1(F);
          Y.current.messageId = w;
          Y.current.exceeds200kTokens = K;
        }
      }
      let H = eR5(Y.current.permissionMode, K);
      let z = await O9B(H, V.signal);
      if (!V.signal.aborted) {
        G(D => ({
          ...D,
          statusLineText: z
        }));
      }
    } catch {}
  }, [G]);
  let W = ao(() => I(A), 300);
  fS.useEffect(() => {
    let F = A.filter(H => H.type === "assistant");
    let V = F[F.length - 1];
    let K = V?.uuid || V?.message?.id || null;
    if (K !== Y.current.messageId || Q.mode !== Y.current.permissionMode) {
      Y.current.messageId = K;
      Y.current.permissionMode = Q.mode;
      W();
    }
  }, [A, Q.mode, W]);
  fS.useEffect(() => {
    let V = g2()?.statusLine;
    if (V) {
      J1("tengu_status_line_mount", {
        command_length: V.command.length,
        padding: V.padding
      });
    }
  }, []);
  fS.useEffect(() => {
    I();
    return () => {
      B.current?.abort();
    };
  }, []);
  if (!Z) {
    return null;
  }
  let X = g2()?.statusLine?.padding ?? 0;
  return zW1.createElement(k, {
    paddingX: X
  }, zW1.createElement(O, {
    dimColor: true
  }, Z));
}