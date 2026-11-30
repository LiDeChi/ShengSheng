# Security & Privacy Principles

## Local-First Trust Boundaries

**生生 (ShengSheng)** is engineered around strict personal sovereignty and loopback isolation by default:

- **127.0.0.1 Default Binding**: Local studios bind strictly to loopback addresses unless the operator explicitly opts into remote access behind bearer token auth or a private tailnet / HTTPS reverse proxy.
- **AES-256-GCM Encrypted BYOK Vault**: User-supplied API keys are encrypted at rest with a machine-local master key (`0600` file permissions) and never echoed back in plaintext over API responses.
- **Zero Forced Telemetry**: All conversation memories, sensory reflections, and creative histories stay inside your local data directory.
- **Sandboxed Rule Execution**: Context-selection scripts evaluate in isolated disposable contexts without ambient filesystem or network privileges.

## Responsible Disclosure

If you discover a security concern once source code and binaries are published, please **do not** disclose exploit details in public issues. Use GitHub **Private Vulnerability Reporting** in the repository's Security tab so the maintainers can investigate and patch promptly.
