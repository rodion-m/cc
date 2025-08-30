vHB => {
  Object.defineProperty(vHB, "__esModule", {
    value: true
  });
  vHB.getConflictResolutionRecipe = vHB.getDescriptionResolutionRecipe = vHB.getTypeConflictResolutionRecipe = vHB.getUnitConflictResolutionRecipe = vHB.getValueTypeConflictResolutionRecipe = vHB.getIncompatibilityDetails = undefined;
  function YA5(A, B) {
    let Q = "";
    if (A.unit !== B.unit) {
      Q += `	- Unit '${A.unit}' does not match '${B.unit}'
`;
    }
    if (A.type !== B.type) {
      Q += `	- Type '${A.type}' does not match '${B.type}'
`;
    }
    if (A.valueType !== B.valueType) {
      Q += `	- Value Type '${A.valueType}' does not match '${B.valueType}'
`;
    }
    if (A.description !== B.description) {
      Q += `	- Description '${A.description}' does not match '${B.description}'
`;
    }
    return Q;
  }
  vHB.getIncompatibilityDetails = YA5;
  function yHB(A, B) {
    return `	- use valueType '${A.valueType}' on instrument creation or use an instrument name other than '${B.name}'`;
  }
  vHB.getValueTypeConflictResolutionRecipe = yHB;
  function kHB(A, B) {
    return `	- use unit '${A.unit}' on instrument creation or use an instrument name other than '${B.name}'`;
  }
  vHB.getUnitConflictResolutionRecipe = kHB;
  function _HB(A, B) {
    let Q = {
      name: B.name,
      type: B.type,
      unit: B.unit
    };
    let Z = JSON.stringify(Q);
    return `	- create a new view with a name other than '${A.name}' and InstrumentSelector '${Z}'`;
  }
  vHB.getTypeConflictResolutionRecipe = _HB;
  function xHB(A, B) {
    let Q = {
      name: B.name,
      type: B.type,
      unit: B.unit
    };
    let Z = JSON.stringify(Q);
    return `	- create a new view with a name other than '${A.name}' and InstrumentSelector '${Z}'
    	- OR - create a new view with the name ${A.name} and description '${A.description}' and InstrumentSelector ${Z}
    	- OR - create a new view with the name ${B.name} and description '${A.description}' and InstrumentSelector ${Z}`;
  }
  vHB.getDescriptionResolutionRecipe = xHB;
  function IA5(A, B) {
    if (A.valueType !== B.valueType) {
      return yHB(A, B);
    }
    if (A.unit !== B.unit) {
      return kHB(A, B);
    }
    if (A.type !== B.type) {
      return _HB(A, B);
    }
    if (A.description !== B.description) {
      return xHB(A, B);
    }
    return "";
  }
  vHB.getConflictResolutionRecipe = IA5;
}