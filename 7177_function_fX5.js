function fX5(A, B) {
  let Q = [];
  let Z = M1();
  let Y = g2().enabledPlugins?.[B] || [];
  try {
    let I = Z.readdirSync(A);
    for (let W of I) {
      if (!W.isDirectory()) {
        continue;
      }
      if (W.name.startsWith(".")) {
        continue;
      }
      let J = PY1(A, W.name);
      let X = PY1(J, "plugin.json");
      let F;
      if (Z.existsSync(X)) {
        try {
          let C = Z.readFileSync(X, {
            encoding: "utf-8"
          });
          let w = JSON.parse(C);
          let L = qPB.safeParse(w);
          if (L.success) {
            F = L.data;
          } else {
            let N = L.error.errors.map(T => `${T.path.join(".")}: ${T.message}`).join(", ");
            zA(`Invalid manifest for ${W.name}: ${N}`);
            F = {
              name: W.name,
              description: `Plugin from ${B}`
            };
          }
        } catch (C) {
          zA(`Failed to parse manifest for ${W.name}: ${C}`);
          F = {
            name: W.name,
            description: `Plugin from ${B}`
          };
        }
      } else {
        F = {
          name: W.name,
          description: `Plugin from ${B}`
        };
      }
      let V = Y.includes(F.name);
      let K = {
        name: F.name,
        manifest: F,
        path: J,
        repository: B,
        enabled: V
      };
      let H = PY1(J, "commands");
      if (Z.existsSync(H)) {
        K.commandsPath = H;
      }
      let z = PY1(J, "agents");
      if (Z.existsSync(z)) {
        K.agentsPath = z;
      }
      let D = PY1(J, "hooks", "hooks.json");
      if (Z.existsSync(D)) {
        try {
          let C = Z.readFileSync(D, {
            encoding: "utf-8"
          });
          let w = JSON.parse(C);
          let L = sr1.parse(w);
          K.hooksConfig = hX5(L, J);
        } catch (C) {
          zA(`Failed to parse hooks config for ${W.name}: ${C}`);
        }
      }
      Q.push(K);
      if (V) {
        x1(`Loaded plugin: ${F.name} from ${B}`);
      } else {
        x1(`Found disabled plugin: ${F.name} from ${B}`);
      }
    }
  } catch (I) {
    zA(`Failed to scan repository ${B}: ${I}`);
  }
  return Q;
}