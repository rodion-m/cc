A => {
      if (A.includes("*") || A.includes("?")) {
        return {
          valid: false,
          error: "WebSearch does not support wildcards",
          suggestion: "Use exact search terms without * or ?",
          examples: ["WebSearch(claude ai)", "WebSearch(typescript tutorial)"]
        };
      }
      return {
        valid: true
      };
    }