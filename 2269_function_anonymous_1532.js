(Xl2, Fl2) => {
  function GH6(A) {
    return typeof A === "object" && A !== null || typeof A === "function";
  }
  var Zl2 = Function.prototype.call.bind(Object.prototype.hasOwnProperty);
  function YH6(A, B) {
    for (let Q of Reflect.ownKeys(B)) {
      let Z = Reflect.getOwnPropertyDescriptor(B, Q);
      if (Z && !Reflect.defineProperty(A, Q, Z)) {
        throw new TypeError(`Cannot redefine property: ${String(Q)}`);
      }
    }
  }
  function IH6(A, B) {
    let Q = Il2(A);
    return Object.defineProperties(Object.create(Q["%Object.prototype%"]), Object.getOwnPropertyDescriptors(B));
  }
  var Gl2 = Symbol("wrapper");
  var Yl2 = Symbol("impl");
  var Tt = Symbol("SameObject caches");
  var mS1 = Symbol.for("[webidl2js] constructor registry");
  var WH6 = Object.getPrototypeOf(Object.getPrototypeOf(async function* () {}).prototype);
  function Il2(A) {
    if (Zl2(A, mS1)) {
      return A[mS1];
    }
    let B = Object.create(null);
    B["%Object.prototype%"] = A.Object.prototype;
    B["%IteratorPrototype%"] = Object.getPrototypeOf(Object.getPrototypeOf(new A.Array()[Symbol.iterator]()));
    try {
      B["%AsyncIteratorPrototype%"] = Object.getPrototypeOf(Object.getPrototypeOf(A.eval("(async function* () {})").prototype));
    } catch {
      B["%AsyncIteratorPrototype%"] = WH6;
    }
    A[mS1] = B;
    return B;
  }
  function JH6(A, B, Q) {
    if (!A[Tt]) {
      A[Tt] = Object.create(null);
    }
    if (B in A[Tt]) {
      return A[Tt][B];
    }
    A[Tt][B] = Q();
    return A[Tt][B];
  }
  function Wl2(A) {
    if (A) {
      return A[Gl2];
    } else {
      return null;
    }
  }
  function Jl2(A) {
    if (A) {
      return A[Yl2];
    } else {
      return null;
    }
  }
  function XH6(A) {
    let B = Wl2(A);
    if (B) {
      return B;
    } else {
      return A;
    }
  }
  function FH6(A) {
    let B = Jl2(A);
    if (B) {
      return B;
    } else {
      return A;
    }
  }
  var VH6 = Symbol("internal");
  function KH6(A) {
    if (typeof A !== "string") {
      return false;
    }
    let B = A >>> 0;
    if (B === 4294967295) {
      return false;
    }
    let Q = `${B}`;
    if (A !== Q) {
      return false;
    }
    return true;
  }
  var HH6 = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get;
  function zH6(A) {
    try {
      HH6.call(A);
      return true;
    } catch (B) {
      return false;
    }
  }
  function DH6([A, B], Q) {
    let Z;
    switch (Q) {
      case "key":
        Z = A;
        break;
      case "value":
        Z = B;
        break;
      case "key+value":
        Z = [A, B];
        break;
    }
    return {
      value: Z,
      done: false
    };
  }
  var CH6 = Symbol("supports property index");
  var UH6 = Symbol("supported property indices");
  var EH6 = Symbol("supports property name");
  var $H6 = Symbol("supported property names");
  var wH6 = Symbol("indexed property get");
  var qH6 = Symbol("indexed property set new");
  var NH6 = Symbol("indexed property set existing");
  var LH6 = Symbol("named property get");
  var MH6 = Symbol("named property set new");
  var OH6 = Symbol("named property set existing");
  var RH6 = Symbol("named property delete");
  var TH6 = Symbol("async iterator get the next iteration result");
  var PH6 = Symbol("async iterator return steps");
  var SH6 = Symbol("async iterator initialization steps");
  var jH6 = Symbol("async iterator end of iteration");
  Fl2.exports = Xl2 = {
    isObject: GH6,
    hasOwn: Zl2,
    define: YH6,
    newObjectInRealm: IH6,
    wrapperSymbol: Gl2,
    implSymbol: Yl2,
    getSameObject: JH6,
    ctorRegistrySymbol: mS1,
    initCtorRegistry: Il2,
    wrapperForImpl: Wl2,
    implForWrapper: Jl2,
    tryWrapperForImpl: XH6,
    tryImplForWrapper: FH6,
    iterInternalSymbol: VH6,
    isArrayBuffer: zH6,
    isArrayIndexPropName: KH6,
    supportsPropertyIndex: CH6,
    supportedPropertyIndices: UH6,
    supportsPropertyName: EH6,
    supportedPropertyNames: $H6,
    indexedGet: wH6,
    indexedSetNew: qH6,
    indexedSetExisting: NH6,
    namedGet: LH6,
    namedSetNew: MH6,
    namedSetExisting: OH6,
    namedDelete: RH6,
    asyncIteratorNext: TH6,
    asyncIteratorReturn: PH6,
    asyncIteratorInit: SH6,
    asyncIteratorEOI: jH6,
    iteratorResult: DH6
  };
}