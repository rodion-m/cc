async function FQB({
  client: {
    client: A,
    name: B
  },
  tool: Q,
  args: Z,
  meta: G,
  signal: Y,
  isNonInteractiveSession: I
}) {
  try {
    $2(B, `Calling MCP tool: ${Q}`);
    let W = await A.callTool({
      name: Q,
      arguments: Z,
      _meta: G
    }, De, {
      signal: Y,
      timeout: gv6()
    });
    if ("isError" in W && W.isError) {
      let X = "Unknown error";
      if ("content" in W && Array.isArray(W.content) && W.content.length > 0) {
        let F = W.content[0];
        if (F && typeof F === "object" && "text" in F) {
          X = F.text;
        }
      } else if ("error" in W) {
        X = String(W.error);
      }
      RG(B, X);
      throw Error(X);
    }
    $2(B, `Tool call succeeded: ${JSON.stringify(W)}`);
    if ("toolResult" in W) {
      if (B !== "ide") {
        await cD0(String(W.toolResult), Q, I);
      }
      return String(W.toolResult);
    }
    if ("content" in W && Array.isArray(W.content)) {
      let F = W.content.map(V => XQB(V, B)).flat();
      if (B !== "ide") {
        await cD0(F, Q, I);
      }
      return F;
    }
    let J = `Unexpected response format from tool ${Q}`;
    RG(B, J);
    throw Error(J);
  } catch (W) {
    if (W instanceof mZ1) {
      throw W;
    }
    if (!(W instanceof Error) || W.name !== "AbortError") {
      throw W;
    }
  }
}