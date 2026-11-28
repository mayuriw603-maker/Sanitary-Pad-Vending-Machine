# Control System

> Part of the [Sanitary Pad Vending Machine](../README.md) engineering documentation.

## 1. Control Strategy

The machine uses **event-driven, closed-loop position control at the revolution
level**:

- **Input event:** a coin pulse creates one credit.
- **Actuation:** the selected motor runs.
- **Feedback:** the motor's turn-sensing switch confirms one complete revolution.
- **Termination:** the motor stops and the credit is cleared.

Because the switch confirms each revolution, the coil stops in the same angular
position after every vend, regardless of variations in motor speed or supply voltage.

## 2. State Machine

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Credit : valid coin pulse
    Credit --> Dispensing : column selected / motor ON
    Dispensing --> Idle : turn switch triggered / motor OFF, credit cleared
    Dispensing --> Fault : switch not triggered within timeout
    Fault --> Idle : motor OFF, credit retained or refunded
```

| State | Entry condition | Outputs | Exit condition |
|---|---|---|---|
| Idle | Power-up or vend complete | All motors off | Valid coin pulse |
| Credit | Coin accepted | Credit = 1 | Column selected |
| Dispensing | Column selected | Selected motor ON | Turn switch active, or timeout |
| Fault | Timeout or empty column | Motor OFF | Credit retained/refunded, return to Idle |

## 3. Fault Handling (intended behaviour)

The team's design notes say that if a column is empty or the turn switch does not
trigger in time, the motor should stop and the credit should be kept or refunded.

| Fault | Detection | Intended response | Implemented? |
|---|---|---|---|
| Motor stall / jammed pad | Turn switch not triggered within timeout | Stop motor, keep credit | **Not yet verified** |
| Empty column | None in current revision (no stock sensor) | Not detectable automatically | No |
| Invalid coin | Coin acceptor | Coin returned, no credit | **Not yet tested** |
| Power loss mid-vend | None | Behaviour unknown | **Not yet verified** |

## 4. Controller Implementation

| Item | Value |
|---|---|
| Controller type | Commercial board, silkscreen "EDL Vending Controller V2" |
| Firmware / programming method | Vendor firmware (not project-written); on-board UP/SELECT and DOWN buttons suggest menu configuration (**not verified**) |
| Timeout value | **TBD** |
| Column selection input | **TBD** |
| Price setting (coins per vend) | **TBD** |

See [Software and Firmware](Software_and_Firmware.md).
