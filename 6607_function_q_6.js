async function q_6(A) {
  let B = await (await MD0).subtle.digest("SHA-256", new TextEncoder().encode(A));
  return btoa(String.fromCharCode(...new Uint8Array(B))).replace(/\//g, "_").replace(/\+/g, "-").replace(/=/g, "");
}