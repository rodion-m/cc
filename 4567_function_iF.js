function iF(A, B) {
  switch (B.type) {
    case "setMode":
      x1(`Applying permission update: Setting mode to '${B.mode}'`);
      return {
        ...A,
        mode: B.mode
      };
    case "addRules":
      {
        let Q = B.rules.map(G => r6(G));
        x1(`Applying permission update: Adding ${B.rules.length} ${B.behavior} rule(s) to destination '${B.destination}': ${JSON.stringify(Q)}`);
        let Z = B.behavior === "allow" ? "alwaysAllowRules" : B.behavior === "deny" ? "alwaysDenyRules" : "alwaysAskRules";
        return {
          ...A,
          [Z]: {
            ...A[Z],
            [B.destination]: [...(A[Z][B.destination] || []), ...Q]
          }
        };
      }
    case "replaceRules":
      {
        let Q = B.rules.map(G => r6(G));
        x1(`Replacing all ${B.behavior} rules for destination '${B.destination}' with ${B.rules.length} rule(s): ${JSON.stringify(Q)}`);
        let Z = B.behavior === "allow" ? "alwaysAllowRules" : B.behavior === "deny" ? "alwaysDenyRules" : "alwaysAskRules";
        return {
          ...A,
          [Z]: {
            ...A[Z],
            [B.destination]: Q
          }
        };
      }
    case "addDirectories":
      {
        x1(`Applying permission update: Adding ${B.directories.length} director${B.directories.length === 1 ? "y" : "ies"} with destination '${B.destination}': ${JSON.stringify(B.directories)}`);
        let Q = new Map(A.additionalWorkingDirectories);
        for (let Z of B.directories) {
          Q.set(Z, {
            path: Z,
            source: B.destination
          });
        }
        return {
          ...A,
          additionalWorkingDirectories: Q
        };
      }
    case "removeRules":
      {
        let Q = B.rules.map(W => r6(W));
        x1(`Applying permission update: Removing ${B.rules.length} ${B.behavior} rule(s) from source '${B.destination}': ${JSON.stringify(Q)}`);
        let Z = B.behavior === "allow" ? "alwaysAllowRules" : B.behavior === "deny" ? "alwaysDenyRules" : "alwaysAskRules";
        let G = A[Z][B.destination] || [];
        let Y = new Set(Q);
        let I = G.filter(W => !Y.has(W));
        return {
          ...A,
          [Z]: {
            ...A[Z],
            [B.destination]: I
          }
        };
      }
    case "removeDirectories":
      {
        x1(`Applying permission update: Removing ${B.directories.length} director${B.directories.length === 1 ? "y" : "ies"}: ${JSON.stringify(B.directories)}`);
        let Q = new Map(A.additionalWorkingDirectories);
        for (let Z of B.directories) {
          Q.delete(Z);
        }
        return {
          ...A,
          additionalWorkingDirectories: Q
        };
      }
    default:
      return A;
  }
}