UCB => {
  var VH = UCB;
  VH.build = "minimal";
  VH.Writer = Lx1();
  VH.BufferWriter = QCB();
  VH.Reader = Ox1();
  VH.BufferReader = VCB();
  VH.util = SM();
  VH.rpc = D$0();
  VH.roots = C$0();
  VH.configure = CCB;
  function CCB() {
    VH.util._configure();
    VH.Writer._configure(VH.BufferWriter);
    VH.Reader._configure(VH.BufferReader);
  }
  CCB();
}