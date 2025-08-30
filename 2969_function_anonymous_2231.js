QP5 => {
  var {
    Argument: HlB
  } = yg1();
  var {
    Command: JP0
  } = KlB();
  var {
    CommanderError: AP5,
    InvalidArgumentError: zlB
  } = NW1();
  var {
    Help: BP5
  } = QP0();
  var {
    Option: DlB
  } = ZP0();
  QP5.program = new JP0();
  QP5.createCommand = A => new JP0(A);
  QP5.createOption = (A, B) => new DlB(A, B);
  QP5.createArgument = (A, B) => new HlB(A, B);
  QP5.Command = JP0;
  QP5.Option = DlB;
  QP5.Argument = HlB;
  QP5.Help = BP5;
  QP5.CommanderError = AP5;
  QP5.InvalidArgumentError = zlB;
  QP5.InvalidOptionArgumentError = zlB;
}