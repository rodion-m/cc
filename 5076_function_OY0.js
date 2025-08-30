function OY0(A) {
  if (!M1().existsSync(A)) {
    return [];
  }
  try {
    return JSON.parse(M1().readFileSync(A, {
      encoding: "utf8"
    }));
  } catch {
    return [];
  }
}