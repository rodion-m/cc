async function lVA(A) {
  try {
    let B = await GB.post(t6().API_KEY_URL, null, {
      headers: {
        Authorization: `Bearer ${A}`
      }
    });
    let Q = B.data?.raw_key;
    if (Q) {
      pVA(Q);
      J1("tengu_oauth_api_key", {
        status: "success",
        statusCode: B.status
      });
      return Q;
    }
    return null;
  } catch (B) {
    J1("tengu_oauth_api_key", {
      status: "failure",
      error: B instanceof Error ? B.message : String(B)
    });
    throw B;
  }
}