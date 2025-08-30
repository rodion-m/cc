async function QC0(A, B) {
  let Q = false;
  let Z = Object.entries(B ?? qN());
  let G = Z.length;
  let Y = Z.filter(([F, V]) => V.type === "stdio").length;
  let I = Z.filter(([F, V]) => V.type === "sse").length;
  let W = Z.filter(([F, V]) => V.type === "http").length;
  let J = Z.filter(([F, V]) => V.type === "sse-ide").length;
  let X = Z.filter(([F, V]) => V.type === "ws-ide").length;
  await cv6(Z, uv6(), async ([F, V]) => {
    try {
      let H = await ke(F, V, {
        totalServers: G,
        stdioCount: Y,
        sseCount: I,
        httpCount: W,
        sseIdeCount: J,
        wsIdeCount: X
      });
      if (H.type !== "connected") {
        A({
          client: H,
          tools: [],
          commands: []
        });
        return;
      }
      let z = !!H.capabilities?.resources;
      let [D, C, w] = await Promise.all([AC0(H), JQB(H), z ? WQB(H) : Promise.resolve([])]);
      let L = [];
      if (z && !Q) {
        Q = true;
        L.push(Se, je);
      }
      A({
        client: H,
        tools: [...D, ...L],
        commands: C,
        resources: w.length > 0 ? w : undefined
      });
    } catch (K) {
      RG(F, `Error fetching tools/commands/resources: ${K instanceof Error ? K.message : String(K)}`);
      A({
        client: {
          name: F,
          type: "failed",
          config: V
        },
        tools: [],
        commands: []
      });
    }
  });
}