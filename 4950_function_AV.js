function AV(A = false) {
  if (o2()) {
    let Q = ZZ();
    if (!Q?.accessToken) {
      return {
        headers: {},
        error: "No OAuth token available"
      };
    }
    return {
      headers: {
        Authorization: `Bearer ${Q.accessToken}`,
        "anthropic-beta": oi
      }
    };
  }
  let B = vI(A);
  if (!B) {
    return {
      headers: {},
      error: "No API key available"
    };
  }
  return {
    headers: {
      "x-api-key": B
    }
  };
}