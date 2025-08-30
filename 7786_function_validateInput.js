async validateInput({
    bash_id: A,
    filter: B
  }) {
    if (B) {
      try {
        new RegExp(B, "i");
      } catch (Z) {
        return {
          result: false,
          message: `Invalid regex pattern "${B}": ${Z instanceof Error ? Z.message : String(Z)}`,
          errorCode: 1
        };
      }
    }
    if (!UZ1(A)) {
      return {
        result: false,
        message: `No shell found with ID: ${A}`,
        errorCode: 2
      };
    }
    return {
      result: true
    };
  }