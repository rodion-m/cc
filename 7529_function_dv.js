async function dv() {
  if (V0().installMethod === "native") {
    return true;
  }
  return await _W("tengu_native_installation");
}