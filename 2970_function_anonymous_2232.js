($D, UlB) => {
  var Jq = ClB();
  $D = UlB.exports = {};
  $D.program = new Jq.Command();
  $D.Argument = Jq.Argument;
  $D.Command = Jq.Command;
  $D.CommanderError = Jq.CommanderError;
  $D.Help = Jq.Help;
  $D.InvalidArgumentError = Jq.InvalidArgumentError;
  $D.InvalidOptionArgumentError = Jq.InvalidArgumentError;
  $D.Option = Jq.Option;
  $D.createCommand = A => new Jq.Command(A);
  $D.createOption = (A, B) => new Jq.Option(A, B);
  $D.createArgument = (A, B) => new Jq.Argument(A, B);
}