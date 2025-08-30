UHB => {
  Object.defineProperty(UHB, "__esModule", {
    value: true
  });
  UHB.MetricStorage = undefined;
  var a05 = TG1();
  class CHB {
    _instrumentDescriptor;
    constructor(A) {
      this._instrumentDescriptor = A;
    }
    getInstrumentDescriptor() {
      return this._instrumentDescriptor;
    }
    updateDescription(A) {
      this._instrumentDescriptor = a05.createInstrumentDescriptor(this._instrumentDescriptor.name, this._instrumentDescriptor.type, {
        description: A,
        valueType: this._instrumentDescriptor.valueType,
        unit: this._instrumentDescriptor.unit,
        advice: this._instrumentDescriptor.advice
      });
    }
  }
  UHB.MetricStorage = CHB;
}