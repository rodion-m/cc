function U_6() {
  let A = "document" in globalThis ? globalThis.document : undefined;
  if (A && typeof A == "object" && "baseURI" in A && typeof A.baseURI == "string") {
    return A.baseURI;
  } else {
    return undefined;
  }
}