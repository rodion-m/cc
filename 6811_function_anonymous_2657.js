async A => {
  if (A.type !== "connected") {
    return [];
  }
  try {
    if (!A.capabilities?.resources) {
      return [];
    }
    let B = await A.client.request({
      method: "resources/list"
    }, Bm);
    if (!B.resources) {
      return [];
    }
    return B.resources.map(Q => ({
      ...Q,
      server: A.name
    }));
  } catch (B) {
    RG(A.name, `Failed to fetch resources: ${B instanceof Error ? B.message : String(B)}`);
    return [];
  }
}