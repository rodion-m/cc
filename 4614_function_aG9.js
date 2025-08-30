function aG9(A) {
  if (!A || A.trim() === "") {
    return {
      valid: false,
      error: "Permission rule cannot be empty"
    };
  }
  let B = (A.match(/\(/g) || []).length;
  let Q = (A.match(/\)/g) || []).length;
  if (B !== Q) {
    return {
      valid: false,
      error: "Mismatched parentheses",
      suggestion: "Ensure all opening parentheses have matching closing parentheses"
    };
  }
  if (A.includes("()")) {
    let I = A.substring(0, A.indexOf("("));
    if (!I) {
      return {
        valid: false,
        error: "Empty parentheses with no tool name",
        suggestion: "Specify a tool name before the parentheses"
      };
    }
    return {
      valid: false,
      error: "Empty parentheses",
      suggestion: `Either specify a pattern or use just "${I}" without parentheses`,
      examples: [`${I}`, `${I}(some-pattern)`]
    };
  }
  let Z = Xz(A);
  let G = yy(Z.toolName);
  if (G) {
    if (Z.ruleContent !== undefined) {
      return {
        valid: false,
        error: "MCP rules do not support patterns",
        suggestion: `Use "${Z.toolName}" without parentheses`,
        examples: [`mcp__${G.serverName}`, G.toolName ? `mcp__${G.serverName}__${G.toolName}` : undefined].filter(Boolean)
      };
    }
    return {
      valid: true
    };
  }
  if (!Z.toolName || Z.toolName.length === 0) {
    return {
      valid: false,
      error: "Tool name cannot be empty"
    };
  }
  if (Z.toolName[0] !== Z.toolName[0]?.toUpperCase()) {
    return {
      valid: false,
      error: "Tool names must start with uppercase",
      suggestion: `Use "${String(Z.toolName).charAt(0).toUpperCase() + String(Z.toolName).slice(1)}"`
    };
  }
  let Y = uXA(Z.toolName);
  if (Y && Z.ruleContent !== undefined) {
    let I = Y(Z.ruleContent);
    if (!I.valid) {
      return I;
    }
  }
  if (gXA(Z.toolName) && Z.ruleContent !== undefined) {
    let I = Z.ruleContent;
    if (I.includes(":*") && !I.endsWith(":*")) {
      return {
        valid: false,
        error: "The :* pattern must be at the end",
        suggestion: "Move :* to the end for prefix matching",
        examples: ["Bash(npm run:*)", "Bash(git commit:*)"]
      };
    }
    if (I.includes(" * ") && !I.endsWith(":*")) {
      return {
        valid: false,
        error: "Wildcards in the middle of commands are not supported",
        suggestion: "Use prefix matching with \":*\" or specify exact commands",
        examples: ["Bash(npm run:*) - allows any npm run command", "Bash(npm install express) - allows exact command", "Bash - allows all commands"]
      };
    }
    if (I === ":*") {
      return {
        valid: false,
        error: "Prefix cannot be empty before :*",
        suggestion: "Specify a command prefix before :*",
        examples: ["Bash(npm:*)", "Bash(git:*)"]
      };
    }
    let W = ["\"", "'"];
    for (let X of W) {
      if ((I.match(new RegExp(X, "g")) || []).length % 2 !== 0) {
        return {
          valid: false,
          error: `Unmatched ${X} in Bash pattern`,
          suggestion: "Ensure all quotes are properly paired"
        };
      }
    }
    if (I === "*") {
      return {
        valid: false,
        error: "Use \"Bash\" without parentheses to allow all commands",
        suggestion: "Remove the parentheses or specify a command pattern",
        examples: ["Bash", "Bash(npm:*)", "Bash(npm install)"]
      };
    }
    let J = I.indexOf("*");
    if (J !== -1 && !I.includes("/")) {
      if (!I.substring(0, J).endsWith(":")) {
        return {
          valid: false,
          error: "Use \":*\" for prefix matching, not just \"*\"",
          suggestion: `Change to "Bash(${String(I).replace(/\*/g, ":*")})" for prefix matching`,
          examples: ["Bash(npm run:*)", "Bash(git:*)"]
        };
      }
    }
  }
  if (hXA(Z.toolName) && Z.ruleContent !== undefined) {
    let I = Z.ruleContent;
    if (I.includes(":*")) {
      return {
        valid: false,
        error: "The \":*\" syntax is only for Bash prefix rules",
        suggestion: "Use glob patterns like \"*\" or \"**\" for file matching",
        examples: [`${Z.toolName}(*.ts) - matches .ts files`, `${Z.toolName}(src/**) - matches all files in src`, `${Z.toolName}(**/*.test.ts) - matches test files`]
      };
    }
    if (I.includes("*") && !I.match(/^\*|\*$|\*\*|\/\*|\*\.|\*\)/) && !I.includes("**")) {
      return {
        valid: false,
        error: "Wildcard placement might be incorrect",
        suggestion: "Wildcards are typically used at path boundaries",
        examples: [`${Z.toolName}(*.js) - all .js files`, `${Z.toolName}(src/*) - all files directly in src`, `${Z.toolName}(src/**) - all files recursively in src`]
      };
    }
  }
  return {
    valid: true
  };
}