# Hyundai QC Automation

This workspace now includes a Hyundai smoke flow:

- Test file: `tests/hyundai.qc.spec.ts`
- Goal: validate login, model configurator navigation, and payment step availability
- Scope: non-destructive (does not submit final payment proof)

## Run

1. Set env vars (sample in `.env.hyundai.example`).
2. Run:

```bash
npm run test:hyundai:qc
```

For visible browser mode:

```bash
npm run test:hyundai:qc:headed
```
