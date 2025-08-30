async () => {
  try {
    let A = AV();
    if (A.error) {
      x1(`Failed to get auth headers: ${A.error}`);
      return null;
    }
    let B = await GB.get(`${t6().BASE_API_URL}/api/claude_code_grove`, {
      headers: {
        ...A.headers,
        "User-Agent": FL()
      }
    });
    let {
      grove_enabled: Q,
      domain_excluded: Z,
      notice_is_grace_period: G,
      notice_reminder_frequency: Y
    } = B.data;
    return {
      grove_enabled: Q,
      domain_excluded: Z ?? false,
      notice_is_grace_period: G ?? true,
      notice_reminder_frequency: Y
    };
  } catch (A) {
    x1(`Failed to fetch Grove notice config: ${A}`);
    return null;
  }
}