# SignalPay Review Standards

This repository contains reusable engineering review standards for SignalPay services.

Current standards:

- `payment-idempotency`: retry safety for money-movement paths
- `capture-retry-safety`: capture retry guards, duplicate settlement prevention, and status-transition safety
- `api-compatibility`: consumer-safe API contract changes
- `schema-migration`: staged event and data contract migrations
- `pipeline-contract`: shared workflow and artifact interfaces

These standards are maintained as code so they can be reviewed, versioned, and measured with the same discipline as service changes.
