async function GF5(A, B) {
  let Q = JF5(A);
  if (Q.length === 0) {
    return [];
  }
  let Z = B.options.mcpClients || [];
  return (await Promise.all(Q.map(async Y => {
    try {
      let [I, ...W] = Y.split(":");
      let J = W.join(":");
      if (!I || !J) {
        J1("tengu_at_mention_mcp_resource_error", {});
        return null;
      }
      let X = Z.find(K => K.name === I);
      if (!X || X.type !== "connected") {
        J1("tengu_at_mention_mcp_resource_error", {});
        return null;
      }
      let V = (B.options.mcpResources?.[I] || []).find(K => K.uri === J);
      if (!V) {
        J1("tengu_at_mention_mcp_resource_error", {});
        return null;
      }
      try {
        let K = await X.client.readResource({
          uri: J
        });
        J1("tengu_at_mention_mcp_resource_success", {});
        return {
          type: "mcp_resource",
          server: I,
          uri: J,
          name: V.name || J,
          description: V.description,
          content: K
        };
      } catch (K) {
        J1("tengu_at_mention_mcp_resource_error", {});
        w1(K);
        return null;
      }
    } catch {
      J1("tengu_at_mention_mcp_resource_error", {});
      return null;
    }
  }))).filter(Y => Y !== null);
}