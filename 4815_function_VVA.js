async function VVA(A, B, Q) {
  let Z = Q || FVA();
  let G = Y91();
  if (!G) {
    x1("No session token available for session persistence");
    return false;
  }
  try {
    let Y = {
      Authorization: `Bearer ${G}`,
      "Content-Type": "application/json"
    };
    let I = Eo1.get(A);
    if (I) {
      Y["Last-Uuid"] = I;
    }
    let W = await GB.put(`${Z}/session/${A}`, B, {
      headers: Y,
      validateStatus: J => J < 500
    });
    if (W.status === 200 || W.status === 201) {
      if ("uuid" in B && B.uuid) {
        Eo1.set(A, B.uuid);
      }
      x1(`Successfully persisted session log entry for session ${A}`);
      return true;
    }
    if (W.status === 409) {
      let X = W.data.error?.message || "Concurrent modification detected";
      w1(new Error(`Session persistence conflict: UUID mismatch for session ${A}. ${X}`));
      return false;
    }
    if (W.status === 401) {
      x1("Session token expired or invalid");
      return false;
    }
    x1(`Failed to persist session log: ${W.status} ${W.statusText}`);
    return false;
  } catch (Y) {
    let I = Y;
    if (I.response?.status === 409) {
      let W = I.response.data;
      w1(new Error(`Session persistence conflict: UUID mismatch for session ${A}. ${W?.error?.message || "Concurrent modification detected"}`));
      return false;
    } else {
      w1(new Error(`Error persisting session log: ${I.message}`));
    }
    return false;
  }
}