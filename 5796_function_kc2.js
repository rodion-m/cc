(A, B) => {
  return B.eventStreamMarshaller.deserialize(A, async Q => {
    if (Q.chunk != null) {
      return {
        chunk: await UK6(Q.chunk, B)
      };
    }
    if (Q.internalServerException != null) {
      return {
        internalServerException: await DK6(Q.internalServerException, B)
      };
    }
    if (Q.modelStreamErrorException != null) {
      return {
        modelStreamErrorException: await CK6(Q.modelStreamErrorException, B)
      };
    }
    if (Q.validationException != null) {
      return {
        validationException: await $K6(Q.validationException, B)
      };
    }
    if (Q.throttlingException != null) {
      return {
        throttlingException: await EK6(Q.throttlingException, B)
      };
    }
    return {
      $unknown: A
    };
  });
}