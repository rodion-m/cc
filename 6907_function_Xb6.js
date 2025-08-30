async function Xb6() {
  try {
    if (o2()) {
      return false;
    }
    let A = V0().oauthAccount;
    if (!A) {
      return false;
    }
    let B = vI(false);
    if (!B) {
      return false;
    }
    let Q = A.organizationUuid;
    if (!Q) {
      Q = await Jb6(B);
      if (!Q) {
        return false;
      }
    }
    let Z = await GB.get(`https://api.anthropic.com/api/organizations/${Q}/claude_code_data_sharing`, {
      headers: {
        "Content-Type": "application/json",
        "User-Agent": FL(),
        "x-api-key": B
      }
    });
    if (Z.status === 200) {
      return Z.data.claude_code_data_sharing_enabled;
    }
    J1("tengu_data_sharing_response_err", {
      responseStatus: Z.status
    });
    return false;
  } catch (A) {
    w1(A);
    return false;
  }
}