() => ({
  type: "local-jsx",
  name: "login",
  description: vI(false) ? "Switch Anthropic accounts" : "Sign in with your Anthropic account",
  isEnabled: () => !process.env.DISABLE_LOGIN_COMMAND,
  isHidden: false,
  async call(A, B) {
    await G3();
    return QJ.createElement(AO0, {
      onDone: async (Q, Z) => {
        kY1(QJ.createElement(R01, {
          model: Z
        }));
        B.onChangeAPIKey();
        A(Q ? "Login successful" : "Login interrupted");
      }
    });
  },
  userFacingName() {
    return "login";
  }
})