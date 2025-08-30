async function Vf1(A) {
  try {
    let B = AV();
    if (B.error) {
      x1(`Failed to get auth headers: ${B.error}`);
      return;
    }
    await GB.patch(`${t6().BASE_API_URL}/api/oauth/account/settings`, {
      grove_enabled: A
    }, {
      headers: {
        ...B.headers,
        "User-Agent": lC()
      }
    });
  } catch (B) {
    w1(B);
  }
}