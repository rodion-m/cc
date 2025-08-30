async () => {
  let A = E4();
  setTimeout(() => {
    A.abort();
  }, 1000);
  let B = await j8A(BA(), A.signal, 15);
  let Q = 0;
  for (let Z of B) {
    if (_R(Z) === "CRLF") {
      Q++;
    }
  }
  if (Q > 3) {
    return "CRLF";
  } else {
    return "LF";
  }
}