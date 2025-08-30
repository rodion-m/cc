A => {
  let B = uZ.basename(wy);
  return {
    data: uZ.join(Qi.XDG_DATA_HOME || uZ.join(wy, ".local", "share"), A),
    config: uZ.join(Qi.XDG_CONFIG_HOME || uZ.join(wy, ".config"), A),
    cache: uZ.join(Qi.XDG_CACHE_HOME || uZ.join(wy, ".cache"), A),
    log: uZ.join(Qi.XDG_STATE_HOME || uZ.join(wy, ".local", "state"), A),
    temp: uZ.join(ys1, B, A)
  };
}