class sLB {
    pick(A) {
      return {
        pickResultType: Rq0.PickResultType.DROP,
        status: {
          code: Fv.Status.UNAVAILABLE,
          details: "Channel closed before call started",
          metadata: new RG5.Metadata()
        },
        subchannel: null,
        onCallStarted: null,
        onCallEnded: null
      };
    }
  }