A => {
  let B = Qi.APPDATA || uZ.join(wy, "AppData", "Roaming");
  let Q = Qi.LOCALAPPDATA || uZ.join(wy, "AppData", "Local");
  return {
    data: uZ.join(Q, A, "Data"),
    config: uZ.join(B, A, "Config"),
    cache: uZ.join(Q, A, "Cache"),
    log: uZ.join(Q, A, "Log"),
    temp: uZ.join(ys1, A)
  };
}