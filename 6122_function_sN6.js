async function sN6(A) {
  if (!A || A.includes("/") || A.includes("\\")) {
    return null;
  }
  if (A.includes("..")) {
    return null;
  }
  if (A.startsWith("-") && A !== "-") {
    return null;
  }
  try {
    let B = await import(`@withfig/autocomplete/build/${A}.js`);
    return B.default || B;
  } catch {
    return null;
  }
}