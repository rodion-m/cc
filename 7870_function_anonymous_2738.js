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
    if (!Z.commandsPath) {
      continue;
    }
    try {
      let G = await NL5(Z.commandsPath, Z.name, Z.repository, Z.manifest);
      Q.push(...G);
      if (G.length > 0) {
        x1(`Loaded ${G.length} commands from plugin ${Z.name}`);
      }
    } catch (G) {
      zA(`Failed to load commands from plugin ${Z.name}: ${G}`);
    }
  }
  x1(`Total plugin commands loaded: ${Q.length}`);
  return Q;
}