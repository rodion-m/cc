function KFA(A) {
  if (A.target === "openApi3") {
    return {
      enum: ["null"],
      nullable: true
    };
  } else {
    return {
      type: "null"
    };
  }
}