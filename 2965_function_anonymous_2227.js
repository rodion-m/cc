vT5 => {
  var {
    humanReadableArgName: xT5
  } = yg1();
  class YlB {
    constructor() {
      this.helpWidth = undefined;
      this.sortSubcommands = false;
      this.sortOptions = false;
      this.showGlobalOptions = false;
    }
    visibleCommands(A) {
      let B = A.commands.filter(Z => !Z._hidden);
      let Q = A._getHelpCommand();
      if (Q && !Q._hidden) {
        B.push(Q);
      }
      if (this.sortSubcommands) {
        B.sort((Z, G) => {
          return Z.name().localeCompare(G.name());
        });
      }
      return B;
    }
    compareOptions(A, B) {
      let Q = Z => {
        if (Z.short) {
          return Z.short.replace(/^-/, "");
        } else {
          return Z.long.replace(/^--/, "");
        }
      };
      return Q(A).localeCompare(Q(B));
    }
    visibleOptions(A) {
      let B = A.options.filter(Z => !Z.hidden);
      let Q = A._getHelpOption();
      if (Q && !Q.hidden) {
        let Z = Q.short && A._findOption(Q.short);
        let G = Q.long && A._findOption(Q.long);
        if (!Z && !G) {
          B.push(Q);
        } else if (Q.long && !G) {
          B.push(A.createOption(Q.long, Q.description));
        } else if (Q.short && !Z) {
          B.push(A.createOption(Q.short, Q.description));
        }
      }
      if (this.sortOptions) {
        B.sort(this.compareOptions);
      }
      return B;
    }
    visibleGlobalOptions(A) {
      if (!this.showGlobalOptions) {
        return [];
      }
      let B = [];
      for (let Q = A.parent; Q; Q = Q.parent) {
        let Z = Q.options.filter(G => !G.hidden);
        B.push(...Z);
      }
      if (this.sortOptions) {
        B.sort(this.compareOptions);
      }
      return B;
    }
    visibleArguments(A) {
      if (A._argsDescription) {
        A.registeredArguments.forEach(B => {
          B.description = B.description || A._argsDescription[B.name()] || "";
        });
      }
      if (A.registeredArguments.find(B => B.description)) {
        return A.registeredArguments;
      }
      return [];
    }
    subcommandTerm(A) {
      let B = A.registeredArguments.map(Q => xT5(Q)).join(" ");
      return A._name + (A._aliases[0] ? "|" + A._aliases[0] : "") + (A.options.length ? " [options]" : "") + (B ? " " + B : "");
    }
    optionTerm(A) {
      return A.flags;
    }
    argumentTerm(A) {
      return A.name();
    }
    longestSubcommandTermLength(A, B) {
      return B.visibleCommands(A).reduce((Q, Z) => {
        return Math.max(Q, B.subcommandTerm(Z).length);
      }, 0);
    }
    longestOptionTermLength(A, B) {
      return B.visibleOptions(A).reduce((Q, Z) => {
        return Math.max(Q, B.optionTerm(Z).length);
      }, 0);
    }
    longestGlobalOptionTermLength(A, B) {
      return B.visibleGlobalOptions(A).reduce((Q, Z) => {
        return Math.max(Q, B.optionTerm(Z).length);
      }, 0);
    }
    longestArgumentTermLength(A, B) {
      return B.visibleArguments(A).reduce((Q, Z) => {
        return Math.max(Q, B.argumentTerm(Z).length);
      }, 0);
    }
    commandUsage(A) {
      let B = A._name;
      if (A._aliases[0]) {
        B = B + "|" + A._aliases[0];
      }
      let Q = "";
      for (let Z = A.parent; Z; Z = Z.parent) {
        Q = Z.name() + " " + Q;
      }
      return Q + B + " " + A.usage();
    }
    commandDescription(A) {
      return A.description();
    }
    subcommandDescription(A) {
      return A.summary() || A.description();
    }
    optionDescription(A) {
      let B = [];
      if (A.argChoices) {
        B.push(`choices: ${A.argChoices.map(Q => JSON.stringify(Q)).join(", ")}`);
      }
      if (A.defaultValue !== undefined) {
        if (A.required || A.optional || A.isBoolean() && typeof A.defaultValue === "boolean") {
          B.push(`default: ${A.defaultValueDescription || JSON.stringify(A.defaultValue)}`);
        }
      }
      if (A.presetArg !== undefined && A.optional) {
        B.push(`preset: ${JSON.stringify(A.presetArg)}`);
      }
      if (A.envVar !== undefined) {
        B.push(`env: ${A.envVar}`);
      }
      if (B.length > 0) {
        return `${A.description} (${B.join(", ")})`;
      }
      return A.description;
    }
    argumentDescription(A) {
      let B = [];
      if (A.argChoices) {
        B.push(`choices: ${A.argChoices.map(Q => JSON.stringify(Q)).join(", ")}`);
      }
      if (A.defaultValue !== undefined) {
        B.push(`default: ${A.defaultValueDescription || JSON.stringify(A.defaultValue)}`);
      }
      if (B.length > 0) {
        let Q = `(${B.join(", ")})`;
        if (A.description) {
          return `${A.description} ${Q}`;
        }
        return Q;
      }
      return A.description;
    }
    formatHelp(A, B) {
      let Q = B.padWidth(A, B);
      let Z = B.helpWidth || 80;
      let G = 2;
      let Y = 2;
      function I(H, z) {
        if (z) {
          let D = `${H.padEnd(Q + 2)}${z}`;
          return B.wrap(D, Z - 2, Q + 2);
        }
        return H;
      }
      function W(H) {
        return H.join(`
`).replace(/^/gm, " ".repeat(2));
      }
      let J = [`Usage: ${B.commandUsage(A)}`, ""];
      let X = B.commandDescription(A);
      if (X.length > 0) {
        J = J.concat([B.wrap(X, Z, 0), ""]);
      }
      let F = B.visibleArguments(A).map(H => {
        return I(B.argumentTerm(H), B.argumentDescription(H));
      });
      if (F.length > 0) {
        J = J.concat(["Arguments:", W(F), ""]);
      }
      let V = B.visibleOptions(A).map(H => {
        return I(B.optionTerm(H), B.optionDescription(H));
      });
      if (V.length > 0) {
        J = J.concat(["Options:", W(V), ""]);
      }
      if (this.showGlobalOptions) {
        let H = B.visibleGlobalOptions(A).map(z => {
          return I(B.optionTerm(z), B.optionDescription(z));
        });
        if (H.length > 0) {
          J = J.concat(["Global Options:", W(H), ""]);
        }
      }
      let K = B.visibleCommands(A).map(H => {
        return I(B.subcommandTerm(H), B.subcommandDescription(H));
      });
      if (K.length > 0) {
        J = J.concat(["Commands:", W(K), ""]);
      }
      return J.join(`
`);
    }
    padWidth(A, B) {
      return Math.max(B.longestOptionTermLength(A, B), B.longestGlobalOptionTermLength(A, B), B.longestSubcommandTermLength(A, B), B.longestArgumentTermLength(A, B));
    }
    wrap(A, B, Q, Z = 40) {
      let Y = new RegExp(`[\\n][${" \\f\\t\\v\xA0\u1680\u2000-\u200A\u202F\u205F\u3000﻿"}]+`);
      if (A.match(Y)) {
        return A;
      }
      let I = B - Q;
      if (I < Z) {
        return A;
      }
      let W = A.slice(0, Q);
      let J = A.slice(Q).replace(`\r
`, `
`);
      let X = " ".repeat(Q);
      let V = `\\s${"​"}`;
      let K = new RegExp(`
|.{1,${I - 1}}([${V}]|$)|[^${V}]+?([${V}]|$)`, "g");
      let H = J.match(K) || [];
      return W + H.map((z, D) => {
        if (z === `
`) {
          return "";
        }
        return (D > 0 ? X : "") + z.trimEnd();
      }).join(`
`);
    }
  }
  vT5.Help = YlB;
}