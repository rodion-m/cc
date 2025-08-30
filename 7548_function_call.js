async call(A, B) {
    return ew.createElement(pU5, {
      onClose: A,
      ideInstallationStatus: B.options.ideInstallationStatus,
      context: B
    });
  }