function WN6(A) {
  return `(version 1)
;; Allow all operations by default except network
(allow default)

;; Deny all network operations
(deny network*)

;; Allow localhost TCP operations for the HTTP proxy
(allow network-bind (local ip "localhost:${A}"))
(allow network-inbound (local ip "localhost:${A}"))
(allow network-outbound (remote ip "localhost:${A}"))`;
}