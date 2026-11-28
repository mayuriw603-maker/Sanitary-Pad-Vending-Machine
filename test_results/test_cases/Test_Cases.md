# Test Cases

> Templates for the planned tests. **Results fields are intentionally blank** until
> each test is actually performed. Copy a block into a new dated file when recording.

---

## TC-01 Functional vend

| Field | Value |
|---|---|
| Objective | Verify that one valid coin dispenses exactly one pad |
| Setup | Machine powered, all columns loaded |
| Procedure | Insert one valid coin, select a column, observe the tray |
| Acceptance | Exactly one pad in the tray; motor stops |
| Status | **Demonstrated** qualitatively ([`working-demo.mp4`](../../media/videos/working-demo.mp4)); no logged data |
| Date / tester | TBD |

## TC-02 Dispense reliability

| Field | Value |
|---|---|
| Objective | Measure miss and double-vend rate per coil |
| Procedure | ≥ 30 consecutive vends per coil; record each outcome |
| Acceptance (proposed) | 0 double vends; miss rate to be agreed |
| Status | Not yet tested |

| Coil | Vends attempted | Successful | Missed | Double | Notes |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |

## TC-03 Invalid-coin rejection

| Coin type | Trials | Returned | Accepted (fail) | Motor ran (fail) |
|---|---|---|---|---|
| Wrong denomination | | | | |
| Foreign coin | | | | |
| Washer / slug | | | | |

Status: Not yet tested

## TC-04 Vend time

| Trial | Coil | Coin-in → pad-in-tray (s) |
|---|---|---|
| 1 | | |
| … | | |
| Mean / max | | |

Status: Not yet tested

## TC-05 Capacity

| Coil | Pads loaded when full |
|---|---|
| 1 | |
| 2 | |
| 3 | |
| **Total** | |

Status: Not yet tested

## TC-06 Stall / jam response

Procedure: block the coil with power on; observe whether the motor stops and whether
the credit is kept. Status: Not yet tested

## TC-07 Delivery integrity

Procedure: vend from each row; inspect the pad and wrapper for damage; check the pad
stays in the tray. Status: Not yet tested

## TC-08 Electrical safety

Procedure: earth-continuity and insulation checks by a qualified person.
Status: Not yet tested
