function gM5() {
  return {
    promptCategory: "session_memory",
    canUseTool: async (A, B) => {
      if (A.name === "MultiEdit" && typeof B === "object" && B !== null && "file_path" in B) {
        let Q = B.file_path;
        if (typeof Q === "string" && Q.includes("session-memory")) {
          return {
            behavior: "allow",
            updatedInput: B
          };
        }
      }
      return {
        behavior: "deny",
        message: "only MultiEdit is allowed",
        decisionReason: {
          type: "other",
          reason: "only MultiEdit is allowed"
        }
      };
    }
  };
}