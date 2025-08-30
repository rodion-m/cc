async () => {
  try {
    let A = E4();
    let B = setTimeout(() => A.abort(), 1000);
    await GB.head("http://1.1.1.1", {
      signal: A.signal
    });
    clearTimeout(B);
    return true;
  } catch {
    return false;
  }
}