NOA => {
  Object.defineProperty(NOA, "__esModule", {
    value: true
  });
  NOA.ruleSet = undefined;
  var EOA = "required";
  var wC = "fn";
  var qC = "argv";
  var Nn = "ref";
  var JOA = true;
  var XOA = "isSet";
  var c91 = "booleanEquals";
  var wn = "error";
  var qn = "endpoint";
  var gR = "tree";
  var $10 = "PartitionResult";
  var w10 = "getAttr";
  var FOA = {
    [EOA]: false,
    type: "String"
  };
  var VOA = {
    [EOA]: true,
    default: false,
    type: "Boolean"
  };
  var KOA = {
    [Nn]: "Endpoint"
  };
  var $OA = {
    [wC]: c91,
    [qC]: [{
      [Nn]: "UseFIPS"
    }, true]
  };
  var wOA = {
    [wC]: c91,
    [qC]: [{
      [Nn]: "UseDualStack"
    }, true]
  };
  var $C = {};
  var HOA = {
    [wC]: w10,
    [qC]: [{
      [Nn]: $10
    }, "supportsFIPS"]
  };
  var qOA = {
    [Nn]: $10
  };
  var zOA = {
    [wC]: c91,
    [qC]: [true, {
      [wC]: w10,
      [qC]: [qOA, "supportsDualStack"]
    }]
  };
  var DOA = [$OA];
  var COA = [wOA];
  var UOA = [{
    [Nn]: "Region"
  }];
  var rP9 = {
    version: "1.0",
    parameters: {
      Region: FOA,
      UseDualStack: VOA,
      UseFIPS: VOA,
      Endpoint: FOA
    },
    rules: [{
      conditions: [{
        [wC]: XOA,
        [qC]: [KOA]
      }],
      rules: [{
        conditions: DOA,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: wn
      }, {
        conditions: COA,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        type: wn
      }, {
        endpoint: {
          url: KOA,
          properties: $C,
          headers: $C
        },
        type: qn
      }],
      type: gR
    }, {
      conditions: [{
        [wC]: XOA,
        [qC]: UOA
      }],
      rules: [{
        conditions: [{
          [wC]: "aws.partition",
          [qC]: UOA,
          assign: $10
        }],
        rules: [{
          conditions: [$OA, wOA],
          rules: [{
            conditions: [{
              [wC]: c91,
              [qC]: [JOA, HOA]
            }, zOA],
            rules: [{
              endpoint: {
                url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: $C,
                headers: $C
              },
              type: qn
            }],
            type: gR
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            type: wn
          }],
          type: gR
        }, {
          conditions: DOA,
          rules: [{
            conditions: [{
              [wC]: c91,
              [qC]: [HOA, JOA]
            }],
            rules: [{
              conditions: [{
                [wC]: "stringEquals",
                [qC]: [{
                  [wC]: w10,
                  [qC]: [qOA, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://portal.sso.{Region}.amazonaws.com",
                properties: $C,
                headers: $C
              },
              type: qn
            }, {
              endpoint: {
                url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: $C,
                headers: $C
              },
              type: qn
            }],
            type: gR
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            type: wn
          }],
          type: gR
        }, {
          conditions: COA,
          rules: [{
            conditions: [zOA],
            rules: [{
              endpoint: {
                url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: $C,
                headers: $C
              },
              type: qn
            }],
            type: gR
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            type: wn
          }],
          type: gR
        }, {
          endpoint: {
            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
            properties: $C,
            headers: $C
          },
          type: qn
        }],
        type: gR
      }],
      type: gR
    }, {
      error: "Invalid Configuration: Missing Region",
      type: wn
    }]
  };
  NOA.ruleSet = rP9;
}