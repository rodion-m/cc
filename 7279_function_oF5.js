async function oF5(A) {
  try {
    let B = AV();
    if (B.error) {
      return {
        success: false
      };
    }
    let Q = {
      "Content-Type": "application/json",
      "User-Agent": FL(),
      ...B.headers
    };
    let Z = await GB.post("https://api.anthropic.com/api/claude_cli_feedback", {
      content: JSON.stringify(A)
    }, {
      headers: Q
    });
    if (Z.status === 200) {
      let G = Z.data;
      if (G?.feedback_id) {
        return {
          success: true,
          feedbackId: G.feedback_id
        };
      }
      Ub1(new Error("Failed to submit feedback: request did not return feedback_id"));
      return {
        success: false
      };
    }
    Ub1(new Error("Failed to submit feedback:" + Z.status));
    return {
      success: false
    };
  } catch (B) {
    if (GB.isAxiosError(B) && B.response?.status === 403) {
      let Q = B.response.data;
      if (Q?.error?.type === "permission_error" && Q?.error?.message?.includes("Custom data retention settings")) {
        Ub1(new Error("Cannot submit feedback because custom data retention settings are enabled"));
        return {
          success: false,
          isZdrOrg: true
        };
      }
    }
    Ub1(B);
    return {
      success: false
    };
  }
}