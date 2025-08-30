function Ym(A, B) {
  let Q = JSON.stringify({
    type: B.type,
    url: B.url,
    headers: B.headers || {}
  });
  let Z = kv6("sha256").update(Q).digest("hex").substring(0, 16);
  return `${A}|${Z}`;
}