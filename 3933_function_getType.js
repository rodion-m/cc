getType() {
    if (this.isUnknown()) {
      return "Unknown";
    } else if (this.isDirectory()) {
      return "Directory";
    } else if (this.isFile()) {
      return "File";
    } else if (this.isSymbolicLink()) {
      return "SymbolicLink";
    } else if (this.isFIFO()) {
      return "FIFO";
    } else if (this.isCharacterDevice()) {
      return "CharacterDevice";
    } else if (this.isBlockDevice()) {
      return "BlockDevice";
    } else if (this.isSocket()) {
      return "Socket";
    } else {
      return "Unknown";
    }
  }