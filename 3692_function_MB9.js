A => {
  let B = uZ.join(wy, "Library");
  return {
    data: uZ.join(B, "Application Support", A),
    config: uZ.join(B, "Preferences", A),
    cache: uZ.join(B, "Caches", A),
    log: uZ.join(B, "Logs", A),
    temp: uZ.join(ys1, A)
  };
}