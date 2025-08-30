async function UA2() {
  try {
    let A = V0();
    if (A.claudeCodeFirstTokenDate !== undefined) {
      return;
    }
    let B = AV();
    if (B.error) {
      w1(new Error(`Failed to get auth headers: ${B.error}`));
      return;
    }
    let Z = `${t6().BASE_API_URL}/api/organization/claude_code_first_token_date`;
    let Y = (await GB.get(Z, {
      headers: {
        ...B.headers,
        "User-Agent": lC()
      }
    })).data?.first_token_date ?? null;
    if (Y !== null) {
      let I = new Date(Y).getTime();
      if (isNaN(I)) {
        w1(new Error(`Received invalid first_token_date from API: ${Y}`));
        return;
      }
    }
    PA({
      ...A,
      claudeCodeFirstTokenDate: Y
    });
  } catch (A) {
    w1(A instanceof Error ? A : new Error(String(A)));
  }
}