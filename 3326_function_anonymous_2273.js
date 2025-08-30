() => {
  let A = false;
  let B = new Request(i5.origin, {
    body: new ReadableStream(),
    method: "POST",
    get duplex() {
      A = true;
      return "half";
    }
  }).headers.has("Content-Type");
  return A && !B;
}