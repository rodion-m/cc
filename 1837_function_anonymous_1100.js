(o$8, I12) => {
  var {
    webidl: Oz
  } = gJ();
  var nw1 = Symbol("ProgressEvent state");
  class j61 extends Event {
    constructor(A, B = {}) {
      A = Oz.converters.DOMString(A, "ProgressEvent constructor", "type");
      B = Oz.converters.ProgressEventInit(B ?? {});
      super(A, B);
      this[nw1] = {
        lengthComputable: B.lengthComputable,
        loaded: B.loaded,
        total: B.total
      };
    }
    get lengthComputable() {
      Oz.brandCheck(this, j61);
      return this[nw1].lengthComputable;
    }
    get loaded() {
      Oz.brandCheck(this, j61);
      return this[nw1].loaded;
    }
    get total() {
      Oz.brandCheck(this, j61);
      return this[nw1].total;
    }
  }
  Oz.converters.ProgressEventInit = Oz.dictionaryConverter([{
    key: "lengthComputable",
    converter: Oz.converters.boolean,
    defaultValue: () => false
  }, {
    key: "loaded",
    converter: Oz.converters["unsigned long long"],
    defaultValue: () => 0
  }, {
    key: "total",
    converter: Oz.converters["unsigned long long"],
    defaultValue: () => 0
  }, {
    key: "bubbles",
    converter: Oz.converters.boolean,
    defaultValue: () => false
  }, {
    key: "cancelable",
    converter: Oz.converters.boolean,
    defaultValue: () => false
  }, {
    key: "composed",
    converter: Oz.converters.boolean,
    defaultValue: () => false
  }]);
  I12.exports = {
    ProgressEvent: j61
  };
}