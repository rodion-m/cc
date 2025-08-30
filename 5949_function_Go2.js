async function Go2(A, B, Q, Z = []) {
  let G = [A, B].filter(Boolean).join(`
`);
  let {
    isImage: Y
  } = KM(yP(A));
  if (Y) {
    return {
      shouldSummarize: false,
      reason: "image_data"
    };
  }
  if (G.length < NN6) {
    return {
      shouldSummarize: false,
      reason: "below_threshold"
    };
  }
  try {
    let I = PN6(Z);
    let W = Bo2();
    let J = Qo2(Q, I, G);
    let X = Date.now();
    let F = await mW({
      systemPrompt: [W],
      userPrompt: J,
      enablePromptCaching: true,
      isNonInteractiveSession: false,
      promptCategory: "bash_output_summarization"
    });
    let V = Date.now() - X;
    let K = F.message.content.filter(w => w.type === "text").map(w => w.text).join("");
    let H = T4(K, "should_summarize");
    let z = T4(K, "reason");
    let D = T4(K, "summary")?.trim() || "";
    if (!H) {
      return {
        shouldSummarize: false,
        reason: "parse_error",
        queryDurationMs: V
      };
    }
    if (H === "true" && D) {
      let w = TN6(A, B, Q);
      return {
        shouldSummarize: true,
        summary: SN6(D, w),
        rawOutputPath: w,
        queryDurationMs: V,
        ...(z ? {
          modelReason: z
        } : {})
      };
    }
    return {
      shouldSummarize: false,
      reason: "model_decided_user_needs_full_output",
      queryDurationMs: V,
      ...(z ? {
        modelReason: z
      } : {})
    };
  } catch (I) {
    w1(I instanceof Error ? I : new Error(String(I)));
    return {
      shouldSummarize: false,
      reason: "summarization_error"
    };
  }
}