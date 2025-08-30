async *call(A, {
    options: {
      mcpClients: B
    }
  }) {
    let {
      server: Q,
      uri: Z
    } = A;
    let G = B.find(W => W.name === Q);
    if (!G) {
      throw new Error(`Server "${Q}" not found. Available servers: ${B.map(W => W.name).join(", ")}`);
    }
    if (G.type !== "connected") {
      throw new Error(`Server "${Q}" is not connected`);
    }
    let Y = G;
    if (!Y.capabilities?.resources) {
      throw new Error(`Server "${Q}" does not support resources`);
    }
    yield {
      type: "result",
      data: await Y.client.request({
        method: "resources/read",
        params: {
          uri: Z
        }
      }, RZ1)
    };
  }