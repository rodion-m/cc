A => {
      if (A.includes("://") || A.startsWith("http")) {
        return {
          valid: false,
          error: "WebFetch permissions use domain format, not URLs",
          suggestion: "Use \"domain:hostname\" format",
          examples: ["WebFetch(domain:example.com)", "WebFetch(domain:github.com)"]
        };
      }
      if (!A.startsWith("domain:")) {
        return {
          valid: false,
          error: "WebFetch permissions must use \"domain:\" prefix",
          suggestion: "Use \"domain:hostname\" format",
          examples: ["WebFetch(domain:example.com)", "WebFetch(domain:*.google.com)"]
        };
      }
      return {
        valid: true
      };
    }