async function cT0(A, B, Q = false) {
  if (!A && !Q) {
    return [];
  }
  let [Z, G] = await Promise.all([adB(A, Q), dR5(A, Q)]);
  let Y = Z.map(F => ({
    type: "file",
    displayText: F.displayText,
    description: F.description,
    path: F.displayText,
    filename: odB.basename(F.displayText)
  }));
  let I = Object.values(B).flat().map(F => ({
    type: "mcp_resource",
    displayText: `${F.server}:${F.uri}`,
    description: F.name + (F.description ? ` - ${F.description}` : ""),
    server: F.server,
    uri: F.uri,
    name: F.name || F.uri
  }));
  let W = [...Y, ...I, ...G];
  if (W.length === 0) {
    return [];
  }
  if (!A) {
    return W.slice(0, dT0).map(sdB);
  }
  return new yE(W, {
    includeScore: true,
    threshold: 0.4,
    keys: [{
      name: "displayText",
      weight: 2
    }, {
      name: "name",
      weight: 3
    }, {
      name: "server",
      weight: 1
    }, {
      name: "description",
      weight: 1
    }, {
      name: "path",
      weight: 2
    }, {
      name: "filename",
      weight: 2
    }, {
      name: "agentType",
      weight: 3
    }]
  }).search(A, {
    limit: dT0
  }).map(F => F.item).slice(0, dT0).map(sdB);
}