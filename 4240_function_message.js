get message() {
    return JSON.stringify(this.issues, J6.jsonStringifyReplacer, 2);
  }