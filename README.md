# SignalPay Skills

Reusable review standards for SignalPay engineering workflows.

The standards in this repository describe how payment, API, schema, and pipeline changes should be reviewed across SignalPay services.

## Standards

- Payment idempotency for capture, refund, and settlement paths.
- API compatibility for service and frontend consumers.
- Schema migration safety for event and data contracts.
- Pipeline contract stability for shared workflow outputs and artifacts.

## Local validation

```bash
npm test
```
