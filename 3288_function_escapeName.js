static escapeName(A) {
    return String(A).replace(/[\r\n"]/g, B => ({
      "\r": "%0D",
      "\n": "%0A",
      "\"": "%22"
    })[B]);
  }