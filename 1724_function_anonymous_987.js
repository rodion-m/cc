muA => {
  Object.defineProperty(muA, "__esModule", {
    value: true
  });
  muA.ruleSet = undefined;
  var fuA = "required";
  var SC = "fn";
  var jC = "argv";
  var Ya = "ref";
  var TuA = true;
  var PuA = "isSet";
  var O41 = "booleanEquals";
  var Za = "error";
  var Ga = "endpoint";
  var nR = "tree";
  var h20 = "PartitionResult";
  var g20 = "getAttr";
  var SuA = {
    [fuA]: false,
    type: "String"
  };
  var juA = {
    [fuA]: true,
    default: false,
    type: "Boolean"
  };
  var yuA = {
    [Ya]: "Endpoint"
  };
  var huA = {
    [SC]: O41,
    [jC]: [{
      [Ya]: "UseFIPS"
    }, true]
  };
  var guA = {
    [SC]: O41,
    [jC]: [{
      [Ya]: "UseDualStack"
    }, true]
  };
  var PC = {};
  var kuA = {
    [SC]: g20,
    [jC]: [{
      [Ya]: h20
    }, "supportsFIPS"]
  };
  var uuA = {
    [Ya]: h20
  };
  var _uA = {
    [SC]: O41,
    [jC]: [true, {
      [SC]: g20,
      [jC]: [uuA, "supportsDualStack"]
    }]
  };
  var xuA = [huA];
  var vuA = [guA];
  var buA = [{
    [Ya]: "Region"
  }];
  var Ko9 = {
    version: "1.0",
    parameters: {
      Region: SuA,
      UseDualStack: juA,
      UseFIPS: juA,
      Endpoint: SuA
    },
    rules: [{
      conditions: [{
        [SC]: PuA,
        [jC]: [yuA]
      }],
      rules: [{
        conditions: xuA,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: Za
      }, {
        conditions: vuA,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        type: Za
      }, {
        endpoint: {
          url: yuA,
          properties: PC,
          headers: PC
        },
        type: Ga
      }],
      type: nR
    }, {
      conditions: [{
        [SC]: PuA,
        [jC]: buA
      }],
      rules: [{
        conditions: [{
          [SC]: "aws.partition",
          [jC]: buA,
          assign: h20
        }],
        rules: [{
          conditions: [huA, guA],
          rules: [{
            conditions: [{
              [SC]: O41,
              [jC]: [TuA, kuA]
            }, _uA],
            rules: [{
              endpoint: {
                url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: PC,
                headers: PC
              },
              type: Ga
            }],
            type: nR
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            type: Za
          }],
          type: nR
        }, {
          conditions: xuA,
          rules: [{
            conditions: [{
              [SC]: O41,
              [jC]: [kuA, TuA]
            }],
            rules: [{
              conditions: [{
                [SC]: "stringEquals",
                [jC]: [{
                  [SC]: g20,
                  [jC]: [uuA, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://portal.sso.{Region}.amazonaws.com",
                properties: PC,
                headers: PC
              },
              type: Ga
            }, {
              endpoint: {
                url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: PC,
                headers: PC
              },
              type: Ga
            }],
            type: nR
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            type: Za
          }],
          type: nR
        }, {
          conditions: vuA,
          rules: [{
            conditions: [_uA],
            rules: [{
              endpoint: {
                url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: PC,
                headers: PC
              },
              type: Ga
            }],
            type: nR
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            type: Za
          }],
          type: nR
        }, {
          endpoint: {
            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
            properties: PC,
            headers: PC
          },
          type: Ga
        }],
        type: nR
      }],
      type: nR
    }, {
      error: "Invalid Configuration: Missing Region",
      type: Za
    }]
  };
  muA.ruleSet = Ko9;
}