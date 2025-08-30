async *call(A, {
    options: {
      mcpClients: B
    }
  }) {
    let Q = [];
    let {
      server: Z
    } = A;
    let G = Z ? B.filter(Y => Y.name === Z) : B;
    if (Z && G.length === 0) {
      throw new Error(`Server "${Z}" not found. Available servers: ${B.map(Y => Y.name).join(", ")}`);
    }
    for (let Y of G) {
      if (Y.type !== "connected") {
        continue;
      }
      let I = Y;
      try {
        if (!I.capabilities?.resources) {
          continue;
        }
        let W = await I.client.request({
          method: "resources/list"
        }, Bm);
        if (!W.resources) {
          continue;
        }
        let J = W.resources.map(X => ({
          ...X,
          server: Y.name
        }));
        Q.push(...J);
      } catch (W) {
        RG(Y.name, `Failed to fetch resources: ${W instanceof Error ? W.message : String(W)}`);
      }
    }
    yield {
      type: "result",
      data: Q
    };
  }