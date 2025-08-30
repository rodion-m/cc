storeAccountInfo(A) {
    let B = {
      accountUuid: A.account.uuid,
      emailAddress: A.account.email_address,
      organizationUuid: A.organization?.uuid
    };
    let Q = V0();
    Q.oauthAccount = B;
    PA(Q);
  }