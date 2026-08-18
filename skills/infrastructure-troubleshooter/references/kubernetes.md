# Kubernetes branch

Use when the evidence is a pod, workload, Service, Ingress, or node.

Progress outward only as needed. One next check when evidence is missing.

1. **Pod.** Phase, restarts, `Ready`, last termination reason if supplied.
2. **Workload.** Deployment/ReplicaSet desired vs ready.
3. **Service/Endpoints.** Selectors matching pods; empty endpoints.
4. **Ingress/gateway.** Backend, TLS, DNS for the hostname.
5. **Network policy / CNI.** Only with policy or CNI error evidence.
6. **Storage.** PVC pending, mount errors.
7. **Node.** NotReady, pressure, taints vs pod tolerations.
8. **Control plane.** API errors, admission, scheduler — only with evidence.

Do not recommend `kubectl delete pod` as root cause. Recreate is containment.
