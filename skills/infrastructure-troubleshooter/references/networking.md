# Network path branch

Use when the evidence is reachability, DNS, TLS, or “it works on other networks.”

Progress toward the application. One next check when evidence is missing.

1. **Interface.** Up/down, errors, off-net.
2. **Addressing.** IP, mask, gateway from supplied `ip`/`ifconfig`.
3. **Routing.** Default route, unexpected table, blackhole.
4. **Neighbor/ARP/NDP.** Local L2 vs routed.
5. **DNS.** Resolution failure vs wrong answer vs client timeout. Distinguish app DNS from OS DNS if evidence allows.
6. **Firewall/security group.** Deny vs no listener. Do not claim a firewall block without a rule or reject counter.
7. **TLS.** Cert name, expiry, trust, protocol — only from supplied handshake errors.
8. **Application.** Listener, HTTP status, upstream.

Do not recommend `disable firewall` as diagnosis.
