E1A => {
  Object.defineProperty(E1A, "__esModule", {
    value: true
  });
  E1A.queue = E1A.queueScheduler = undefined;
  var shQ = C1A();
  var rhQ = U1A();
  E1A.queueScheduler = new rhQ.QueueScheduler(shQ.QueueAction);
  E1A.queue = E1A.queueScheduler;
}