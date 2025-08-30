async function LM0() {
  try {
    let A = AV();
    if (A.error) {
      return;
    }
    await GB.post(`${t6().BASE_API_URL}/api/oauth/account/grove_notice_viewed`, {}, {
      headers: {
        ...A.headers,
        "User-Agent": lC()
      }
    });
  } catch (A) {
    w1(A);
  }
}