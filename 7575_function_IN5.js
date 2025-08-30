async function IN5(A) {
  try {
    let B = await GB.get(`https://claude.ai/api/web/domain_info?domain=${encodeURIComponent(A)}`);
    if (B.status === 200) {
      if (B.data.can_fetch === true) {
        return {
          status: "allowed"
        };
      } else {
        return {
          status: "blocked"
        };
      }
    }
    return {
      status: "check_failed",
      error: new Error(`Domain check returned status ${B.status}`)
    };
  } catch (B) {
    w1(B);
    return {
      status: "check_failed",
      error: B
    };
  }
}