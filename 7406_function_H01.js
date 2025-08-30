async function H01() {
  try {
    let A = AV();
    if (A.error) {
      x1(`Failed to get auth headers: ${A.error}`);
      return null;
    }
    return (await GB.get(`${t6().BASE_API_URL}/api/oauth/account/settings`, {
      headers: {
        ...A.headers,
        "User-Agent": lC()
      }
    })).data;
  } catch (A) {
    w1(A);
    return null;
  }
}