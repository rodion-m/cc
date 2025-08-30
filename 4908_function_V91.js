async function V91(A) {
  let B = `${t6().BASE_API_URL}/api/oauth/profile`;
  try {
    return (await GB.get(B, {
      headers: {
        Authorization: `Bearer ${A}`,
        "Content-Type": "application/json"
      }
    })).data;
  } catch (Q) {
    w1(Q);
  }
}