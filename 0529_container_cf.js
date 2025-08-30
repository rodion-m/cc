class cf extends Error {
  filePath;
  defaultConfig;
  constructor(A, B, Q) {
    super(A);
    this.name = "ConfigParseError";
    this.filePath = B;
    this.defaultConfig = Q;
  }
}