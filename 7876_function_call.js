async call(A) {
    A();
    await t9(0, "prompt_input_exit");
    return null;
  }