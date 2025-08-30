function BmB({
  agentDefinitions: A
} = {}) {
  let B = V0();
  let Q = B.oauthAccount?.organizationUuid;
  let G = r61() === hk.value;
  let Y = Q && B.hasShownS1MWelcome?.[Q];
  let I = G && !Y;
  let J = Q && B.hasShownOpusPlanWelcome?.[Q] ? "" : s61();
  let X = {
    config: B,
    showSonnet1MNotice: I,
    opusPlanExpDefaultForDisplay: J,
    agentDefinitions: A
  };
  let F = AmB(X);
  HO.useEffect(() => {
    if (!Q) {
      return;
    }
    let V = F.some(H => H.id === "sonnet-1m-welcome");
    let K = F.some(H => H.id === "opusplan-welcome");
    if (V) {
      J1("tengu_sonnet_1m_notice_shown", {});
    }
    if (K) {
      J1("tengu_opusplan_notice_shown", {});
    }
    if (V || K) {
      PA({
        ...B,
        ...(V && {
          hasShownS1MWelcome: {
            ...B.hasShownS1MWelcome,
            [Q]: true
          }
        }),
        ...(K && {
          hasShownOpusPlanWelcome: {
            ...B.hasShownOpusPlanWelcome,
            [Q]: true
          }
        })
      });
    }
  }, [F, B, Q]);
  HO.useEffect(() => {
    if (F.some(K => K.id === "release-notes")) {
      PA({
        ...B,
        lastReleaseNotesSeen: {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://docs.anthropic.com/s/claude-code",
          VERSION: "1.0.98"
        }.VERSION
      });
    }
  }, [B, F]);
  if (F.length === 0) {
    return null;
  }
  return HO.createElement(k, {
    flexDirection: "column",
    paddingLeft: 1
  }, F.map(V => HO.createElement(HO.Fragment, {
    key: V.id
  }, V.render(X))));
}