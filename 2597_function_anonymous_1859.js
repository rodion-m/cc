BHB => {
  Object.defineProperty(BHB, "__esModule", {
    value: true
  });
  BHB.isValidName = BHB.isDescriptorCompatibleWith = BHB.createInstrumentDescriptorWithView = BHB.createInstrumentDescriptor = undefined;
  var eKB = F9();
  var S05 = vw();
  function j05(A, B, Q) {
    if (!AHB(A)) {
      eKB.diag.warn(`Invalid metric name: "${A}". The metric name should be a ASCII string with a length no greater than 255 characters.`);
    }
    return {
      name: A,
      type: B,
      description: Q?.description ?? "",
      unit: Q?.unit ?? "",
      valueType: Q?.valueType ?? eKB.ValueType.DOUBLE,
      advice: Q?.advice ?? {}
    };
  }
  BHB.createInstrumentDescriptor = j05;
  function y05(A, B) {
    return {
      name: A.name ?? B.name,
      description: A.description ?? B.description,
      type: B.type,
      unit: B.unit,
      valueType: B.valueType,
      advice: B.advice
    };
  }
  BHB.createInstrumentDescriptorWithView = y05;
  function k05(A, B) {
    return S05.equalsCaseInsensitive(A.name, B.name) && A.unit === B.unit && A.type === B.type && A.valueType === B.valueType;
  }
  BHB.isDescriptorCompatibleWith = k05;
  var _05 = /^[a-z][a-z0-9_.\-/]{0,254}$/i;
  function AHB(A) {
    return A.match(_05) != null;
  }
  BHB.isValidName = AHB;
}