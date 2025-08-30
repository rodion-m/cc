function Wo1(A) {
  let {
    filePath: B,
    expandVars: Q,
    scope: Z
  } = A;
  let G = M1();
  if (!G.existsSync(B)) {
    return {
      config: null,
      errors: [{
        file: B,
        path: "",
        message: `MCP config file not found: ${B}`,
        suggestion: "Check that the file path is correct",
        mcpErrorMetadata: {
          scope: Z,
          severity: "fatal"
        }
      }]
    };
  }
  let Y;
  try {
    Y = G.readFileSync(B, {
      encoding: "utf8"
    });
  } catch (W) {
    return {
      config: null,
      errors: [{
        file: B,
        path: "",
        message: `Failed to read file: ${W}`,
        suggestion: "Check file permissions and ensure the file exists",
        mcpErrorMetadata: {
          scope: Z,
          severity: "fatal"
        }
      }]
    };
  }
  let I = S3(Y);
  if (!I) {
    return {
      config: null,
      errors: [{
        file: B,
        path: "",
        message: "MCP config is not a valid JSON",
        suggestion: "Fix the JSON syntax errors in the file",
        mcpErrorMetadata: {
          scope: Z,
          severity: "fatal"
        }
      }]
    };
  }
  return rQ1({
    configObject: I,
    expandVars: Q,
    scope: Z,
    filePath: B
  });
}