function VN2(A) {
  if (!A || typeof A !== "object") {
    return false;
  }
  let B = A;
  if (!B.Credentials || typeof B.Credentials !== "object") {
    return false;
  }
  let Q = B.Credentials;
  return typeof Q.AccessKeyId === "string" && typeof Q.SecretAccessKey === "string" && typeof Q.SessionToken === "string" && Q.AccessKeyId.length > 0 && Q.SecretAccessKey.length > 0 && Q.SessionToken.length > 0;
}