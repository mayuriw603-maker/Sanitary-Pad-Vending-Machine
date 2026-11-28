# Testing and Validation

> Part of the [Sanitary Pad Vending Machine](../README.md) engineering documentation.

## 1. Summary

| Category | Status |
|---|---|
| Functional demonstration (coin → dispense → collect) | **Demonstrated** ([`working-demo.mp4`](../media/videos/working-demo.mp4)) |
| Coin-acceptor / controller set-up | Recorded ([video](../media/videos/coin-acceptor-controller-setup.mp4)); this is a set-up record, not a logged test |
| Quantitative reliability testing | **Not yet performed** |
| Invalid-coin rejection testing | **Not yet performed** |
| Timing and capacity measurement | **Not yet performed** |
| Electrical safety inspection | **Not yet performed** |

> No numerical test data has been recorded. This repository does **not** claim any
> reliability figure, vend time or capacity until the tests below are done and the
> raw data is committed to [`test_results/`](../test_results/).

## 2. Test Plan

| Test ID | Test | Method | Acceptance criterion (proposed) | Result |
|---|---|---|---|---|
| TC-01 | Functional vend | Insert one valid coin; check one pad reaches the tray | Exactly one pad delivered | **Demonstrated** (single qualitative demo) |
| TC-02 | Dispense reliability | ≥ 30 consecutive vends per coil; record misses and double vends | 0 double vends; miss rate to be agreed | Not yet tested |
| TC-03 | Invalid-coin rejection | Insert wrong-denomination and foreign coins | All returned; no motor run | Not yet tested |
| TC-04 | Vend time | Stopwatch from coin insertion to pad in tray (n ≥ 10) | To be agreed | Not yet tested |
| TC-05 | Capacity | Count pads loaded per coil when full | Recorded value | Not yet tested |
| TC-06 | Stall / jam response | Block the coil; observe motor and credit behaviour | Motor stops; credit retained | Not yet tested |
| TC-07 | Delivery integrity | Vend from each row; inspect pad and wrapper | No damage; pad stays in tray | Not yet tested |
| TC-08 | Electrical safety | Earth continuity and insulation check by a qualified person | Pass | Not yet tested |

Detailed test-case templates are in [`test_results/test_cases/`](../test_results/test_cases/).

## 3. Recording Results

For each test, commit:

1. The completed test-case sheet (date, tester, setup, raw counts)
2. Photos or video evidence in `media/images/testing/` or `media/videos/`
3. Observations in [`test_results/observations/`](../test_results/observations/)
