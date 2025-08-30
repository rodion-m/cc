function acB(A, B) {
  let Q = A.filter(M => M.type === "user");
  let [Z, G] = ZW.useState("closed");
  let [Y, I] = ZW.useState(null);
  let W = oM1("tengu_feedback_survey_config", zT5);
  let J = ZW.useRef(ncB());
  let X = ZW.useRef(Date.now());
  let F = ZW.useRef(Q.length);
  let V = ZW.useRef(null);
  let K = ZW.useMemo(() => {
    return V0()?.feedbackSurveyState;
  }, []);
  let H = ZW.useMemo(() => {
    return A.filter(P => P.type === "assistant").slice(-1)[0]?.message?.id || "unknown";
  }, [A]);
  let z = ZW.useCallback(M => {
    I(M);
    let P = V0();
    PA({
      ...P,
      feedbackSurveyState: {
        lastShownTime: M
      }
    });
  }, []);
  let D = ZW.useCallback(() => {
    if (Z !== "closed") {
      return;
    }
    G("open");
    z(Date.now());
    V.current = Q.length;
    J.current = ncB();
    J1("tengu_feedback_survey_event", {
      event_type: "appeared",
      appearance_id: J.current,
      last_assistant_message_id: H
    });
  }, [Z, H, Q.length, z]);
  let C = ZW.useCallback(() => {
    G("thanks");
    setTimeout(() => G("closed"), W.hideThanksAfterMs);
  }, [W.hideThanksAfterMs]);
  let w = GY();
  let L = ZW.useMemo(() => {
    if (!W.onForModels || W.onForModels.length === 0) {
      return false;
    }
    if (W.onForModels.includes("*")) {
      return true;
    }
    return W.onForModels.includes(w);
  }, [W.onForModels, w]);
  let N = Z === "closed" && !B && L && (process.env.CLAUDE_FORCE_DISPLAY_SURVEY || (() => {
    if (K?.lastShownTime) {
      if (Date.now() - K.lastShownTime < W.minTimeBetweenGlobalFeedbackMs) {
        return false;
      }
    }
    if (Y) {
      if (Date.now() - Y < W.minTimeBetweenFeedbackMs) {
        return false;
      }
      if (V.current && Q.length < V.current + W.minUserTurnsBetweenFeedback) {
        return false;
      }
    } else {
      if (Date.now() - X.current < W.minTimeBeforeFeedbackMs) {
        return false;
      }
      if (Q.length < F.current + W.minUserTurnsBeforeFeedback) {
        return false;
      }
    }
    let M = W.probability ?? 1;
    if (Math.random() > M) {
      return false;
    }
    return true;
  })());
  ZW.useEffect(() => {
    if (N) {
      D();
    }
  }, [N, D]);
  let T = ZW.useCallback(M => {
    z(Date.now());
    C();
    J1("tengu_feedback_survey_event", {
      event_type: "responded",
      appearance_id: J.current,
      response: M,
      last_assistant_message_id: H
    });
  }, [H, C, z]);
  return {
    state: Z,
    handleSelect: T
  };
}