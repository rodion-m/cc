async function mD5() {
  try {
    let A = ["https://api.anthropic.com/api/hello", "https://console.anthropic.com/v1/oauth/hello"];
    let B = async G => {
      try {
        let Y = await GB.get(G, {
          headers: {
            "User-Agent": FL()
          }
        });
        if (Y.status !== 200) {
          return {
            success: false,
            error: `Failed to connect to ${new URL(G).hostname}: Status ${Y.status}`
          };
        }
        return {
          success: true
        };
      } catch (Y) {
        return {
          success: false,
          error: `Failed to connect to ${new URL(G).hostname}: ${Y instanceof Error ? Y.code || Y.message : String(Y)}`
        };
      }
    };
    let Z = (await Promise.all(A.map(B))).find(G => !G.success);
    if (Z) {
      J1("tengu_preflight_check_failed", {
        isConnectivityError: false,
        hasErrorMessage: !!Z.error
      });
    }
    return Z || {
      success: true
    };
  } catch (A) {
    w1(A);
    J1("tengu_preflight_check_failed", {
      isConnectivityError: true
    });
    return {
      success: false,
      error: `Connectivity check error: ${A instanceof Error ? A.code || A.message : String(A)}`
    };
  }
}