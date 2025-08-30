async function zgB() {
  let [A, B] = await Promise.all([H01(), xv()]);
  if (KgB(A, B, false)) {
    J1("tengu_grove_print_viewed", {
      dismissable: B?.notice_is_grace_period
    });
    if (B === null || B.notice_is_grace_period) {
      eB1(`
An update to our Consumer Terms and Privacy Policy will take effect on September 28, 2025. Run \`claude\` to review the updated terms.

`);
      await LM0();
    } else {
      eB1(`
[ACTION REQUIRED] An update to our Consumer Terms and Privacy Policy has taken effect on September 28, 2025. You must run \`claude\` to review the updated terms.

`);
      await t9(1);
    }
  }
}