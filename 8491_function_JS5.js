function JS5(A) {
  let B = async (Q, Z, G, Y, I) => {
    let W = await O$(Q, Z, G, Y, I);
    if (W.behavior === "allow" || W.behavior === "deny") {
      return W;
    }
    for await (let J of A.call({
      tool_name: Q.name,
      input: Z,
      tool_use_id: I
    }, G, B, Y)) {
      if (J.type !== "result") {
        continue;
      }
      if (G.abortController.signal.aborted) {
        return {
          behavior: "deny",
          message: "Permission prompt was aborted.",
          decisionReason: {
            type: "permissionPromptTool",
            permissionPromptToolName: Q.name,
            toolResult: J
          }
        };
      }
      let X = A.mapToolResultToToolResultBlockParam(J.data, "1");
      if (!X.content || !Array.isArray(X.content) || !X.content[0] || X.content[0].type !== "text" || typeof X.content[0].text !== "string") {
        throw new Error("Permission prompt tool returned an invalid result. Expected a single text block param with type=\"text\" and a string text value.");
      }
      return TW1(bg1.parse(S3(X.content[0].text)), A, Z, G);
    }
    return W;
  };
  return B;
}