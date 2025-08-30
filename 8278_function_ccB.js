async function ccB(A, B) {
  try {
    let Q = await GB.get(A, {
      headers: B,
      timeout: 30000
    });
    if (!Q.data || !Array.isArray(Q.data.log)) {
      throw new Error("Invalid response format: missing or invalid log array");
    }
    return Q.data;
  } catch (Q) {
    if (GB.isAxiosError(Q)) {
      let Z = Q.response ? `HTTP ${Q.response.status}: ${Q.response.statusText}` : Q.message;
      throw new Error(`Failed to fetch conversation from remote: ${Z}`);
    }
    throw Q;
  }
}