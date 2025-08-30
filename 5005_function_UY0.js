async () => {
  await new dM1.STSClient().send(new dM1.GetCallerIdentityCommand({}));
}