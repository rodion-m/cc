async validateInput({
    shell_id: A
  }) {
    if (!UZ1(A)) {
      return {
        result: false,
        message: `No shell found with ID: ${A}`,
        errorCode: 1
      };
    }
    return {
      result: true
    };
  }