function iP5(A) {
  let B = A.toLowerCase();
  if (B.includes("fetch") || B.includes("network") || B.includes("timeout")) {
    return "network";
  }
  if (B.includes("auth") || B.includes("token") || B.includes("permission") || B.includes("oauth") || B.includes("not authenticated") || B.includes("/login") || B.includes("console account") || B.includes("403")) {
    return "auth";
  }
  if (B.includes("api") || B.includes("rate limit") || B.includes("500") || B.includes("529")) {
    return "api";
  }
  return "other";
}