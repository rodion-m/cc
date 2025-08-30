O1A => {
  Object.defineProperty(O1A, "__esModule", {
    value: true
  });
  O1A.animationFrame = O1A.animationFrameScheduler = undefined;
  var ZgQ = L1A();
  var GgQ = M1A();
  O1A.animationFrameScheduler = new GgQ.AnimationFrameScheduler(ZgQ.AnimationFrameAction);
  O1A.animationFrame = O1A.animationFrameScheduler;
}