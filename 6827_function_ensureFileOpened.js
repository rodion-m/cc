async ensureFileOpened(A) {
    if (!this.initialized || !this.mcpClient || this.mcpClient.type !== "connected") {
      return;
    }
    try {
      await mP("openFile", {
        filePath: A,
        preview: false,
        startText: "",
        endText: "",
        selectToEndOfLine: false,
        makeFrontmost: false
      }, this.mcpClient, false);
    } catch (B) {
      w1(B);
    }
  }