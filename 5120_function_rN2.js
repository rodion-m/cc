async function rN2() {
  let A = Ua4();
  let B = Zu();
  let Q = "";
  let Z = A in B ? B[A] : null;
  let G = `alias claude="${Eo}"`;
  try {
    if (Z) {
      let Y = Gu(Z);
      if (Y) {
        if (Y.some(W => W === G)) {
          Q += `✓ Alias already exists in ${Z}

`;
        } else {
          let {
            filtered: W,
            hadAlias: J
          } = Co(Y);
          Uo(Z, [...W, G, ""]);
          if (J) {
            Q += `✓ Replaced old claude alias in ${Z}
`;
          } else {
            Q += `✓ Added alias to ${Z}
`;
          }
          Q += `To use it right away, run: source ${Z}

`;
        }
      } else {
        Q += `To configure claude, add this line to your ${Z}:
`;
        Q += `  ${G}
`;
        Q += `
Then run: source ${Z}

`;
      }
    } else {
      Q += `To configure claude, add this line to your shell config file:
`;
      Q += `  ${G}
`;
      Q += `
Then run: source <your-config-file>

`;
    }
  } catch {
    if (Z) {
      Q += `To add it to your PATH, add this line to your ${Z}:
`;
      Q += `  alias claude="${Eo}"
`;
      Q += `
Then run: source ${Z}

`;
    } else {
      Q += `Could not identify startup file
`;
      Q += `  alias claude="${Eo}"

`;
    }
  }
  if (!Q) {
    Q += `To create an alias, add this line to your shell configuration file:
`;
    Q += `  ${G}

`;
    Q += `or create a symlink:
`;
    Q += `  mkdir -p ~/bin
`;
    Q += `  ln -sf ${Eo} ~/bin/claude
`;
    Q += `  # Make sure ~/bin is in your PATH
`;
  }
  return Q;
}