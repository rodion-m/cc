function Jh(A) {
  if (!hr1(A.destination)) {
    return;
  }
  x1(`Persisting permission update: ${A.type} to source '${A.destination}'`);
  switch (A.type) {
    case "addRules":
      {
        x1(`Persisting ${A.rules.length} ${A.behavior} rule(s) to ${A.destination}`);
        Nz1({
          ruleValues: A.rules,
          ruleBehavior: A.behavior
        }, A.destination);
        break;
      }
    case "addDirectories":
      {
        x1(`Persisting ${A.directories.length} director${A.directories.length === 1 ? "y" : "ies"} to ${A.destination}`);
        let Q = $G(A.destination)?.permissions?.additionalDirectories || [];
        let Z = A.directories.filter(G => !Q.includes(G));
        if (Z.length > 0) {
          let G = [...Q, ...Z];
          y4(A.destination, {
            permissions: {
              additionalDirectories: G
            }
          });
        }
        break;
      }
    case "removeRules":
      {
        x1(`Removing ${A.rules.length} ${A.behavior} rule(s) from ${A.destination}`);
        let Z = ($G(A.destination)?.permissions || {})[A.behavior] || [];
        let G = new Set(A.rules.map(r6));
        let Y = Z.filter(I => !G.has(I));
        y4(A.destination, {
          permissions: {
            [A.behavior]: Y
          }
        });
        break;
      }
    case "removeDirectories":
      {
        x1(`Removing ${A.directories.length} director${A.directories.length === 1 ? "y" : "ies"} from ${A.destination}`);
        let Q = $G(A.destination)?.permissions?.additionalDirectories || [];
        let Z = new Set(A.directories);
        let G = Q.filter(Y => !Z.has(Y));
        y4(A.destination, {
          permissions: {
            additionalDirectories: G
          }
        });
        break;
      }
    case "setMode":
      {
        x1(`Persisting mode '${A.mode}' to ${A.destination}`);
        y4(A.destination, {
          permissions: {
            defaultMode: A.mode
          }
        });
        break;
      }
    case "replaceRules":
      {
        x1(`Replacing all ${A.behavior} rules in ${A.destination} with ${A.rules.length} rule(s)`);
        let B = A.rules.map(r6);
        y4(A.destination, {
          permissions: {
            [A.behavior]: B
          }
        });
        break;
      }
  }
}