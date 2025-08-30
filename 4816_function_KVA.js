async function KVA(A, B) {
  let Q = B || FVA();
  let Z = Y91();
  if (!Z) {
    x1("No session token available for fetching session logs");
    return null;
  }
  try {
    let G = await GB.get(`${Q}/session/${A}`, {
      headers: {
        Authorization: `Bearer ${Z}`
      },
      validateStatus: Y => Y < 500
    });
    if (G.status === 200) {
      let Y = G.data;
      if (!Y || typeof Y !== "object" || !Array.isArray(Y.loglines)) {
        w1(new Error(`Invalid session logs response format: ${JSON.stringify(Y)}`));
        return null;
      }
      let I = Y.loglines;
      if (Array.isArray(I) && I.length > 0) {
        let W = I[I.length - 1];
        if (W && "uuid" in W && W.uuid) {
          Eo1.set(A, W.uuid);
        }
      }
      x1(`Fetched ${I.length} session logs for session ${A}`);
      return I;
    }
    if (G.status === 404) {
      x1(`No existing logs for session ${A}`);
      return [];
    }
    if (G.status === 401) {
      x1("Session token expired or invalid");
      return null;
    }
    x1(`Failed to fetch session logs: ${G.status} ${G.statusText}`);
    return null;
  } catch (G) {
    w1(new Error(`Error fetching session logs: ${G.message}`));
    return null;
  }
}