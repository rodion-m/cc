async () => {
  let {
    enabled: A,
    errors: B
  } = await YS();
  let Q = [];
  if (B.length > 0) {
    x1(`Plugin loading errors: ${B.map(Z => Z.error).join(", ")}`);
  }
  for (let Z of A) {
    if (!Z.agentsPath) {
      continue;
    }
    try {
      let G = mX5(Z.agentsPath, Z.name, Z.repository);
      Q.push(...G);
      if (G.length > 0) {
        x1(`Loaded ${G.length} agents from plugin ${Z.name}`);
      }
    } catch (G) {
      zA(`Failed to load agents from plugin ${Z.name}: ${G}`);
    }
  }
  x1(`Total plugin agents loaded: ${Q.length}`);
  return Q;
}