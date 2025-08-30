(A, B, Q) => {
  switch (B) {
    case eA.ZodString:
      return vz1(A, Q);
    case eA.ZodNumber:
      return CFA(A, Q);
    case eA.ZodObject:
      return UFA(A, Q);
    case eA.ZodBigInt:
      return AFA(A, Q);
    case eA.ZodBoolean:
      return BFA();
    case eA.ZodDate:
      return er1(A, Q);
    case eA.ZodUndefined:
      return LFA();
    case eA.ZodNull:
      return KFA(Q);
    case eA.ZodArray:
      return eXA(A, Q);
    case eA.ZodUnion:
    case eA.ZodDiscriminatedUnion:
      return zFA(A, Q);
    case eA.ZodIntersection:
      return IFA(A, Q);
    case eA.ZodTuple:
      return NFA(A, Q);
    case eA.ZodRecord:
      return bz1(A, Q);
    case eA.ZodLiteral:
      return WFA(A, Q);
    case eA.ZodEnum:
      return YFA(A);
    case eA.ZodNativeEnum:
      return FFA(A);
    case eA.ZodNullable:
      return DFA(A, Q);
    case eA.ZodOptional:
      return EFA(A, Q);
    case eA.ZodMap:
      return XFA(A, Q);
    case eA.ZodSet:
      return qFA(A, Q);
    case eA.ZodLazy:
      return () => A.getter()._def;
    case eA.ZodPromise:
      return wFA(A, Q);
    case eA.ZodNaN:
    case eA.ZodNever:
      return VFA();
    case eA.ZodEffects:
      return GFA(A, Q);
    case eA.ZodAny:
      return tXA();
    case eA.ZodUnknown:
      return MFA();
    case eA.ZodDefault:
      return ZFA(A, Q);
    case eA.ZodBranded:
      return xz1(A, Q);
    case eA.ZodReadonly:
      return OFA(A, Q);
    case eA.ZodCatch:
      return QFA(A, Q);
    case eA.ZodPipeline:
      return $FA(A, Q);
    case eA.ZodFunction:
    case eA.ZodVoid:
    case eA.ZodSymbol:
      return;
    default:
      return (Z => {
        return;
      })(B);
  }
}