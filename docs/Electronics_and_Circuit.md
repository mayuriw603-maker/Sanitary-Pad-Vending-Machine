# Electronics and Circuit Design

> Part of the [Sanitary Pad Vending Machine](../README.md) engineering documentation.

## 1. Overview

The electrical system has four functional blocks: **power supply (SMPS)**,
**coin acceptor**, **controller board** and **three vending motors with turn
switches**. The components below were identified from the build photographs.
Manufacturer part numbers and ratings are not recorded yet.

## 2. Component Summary

| # | Component | Qty | Function | Location | Part no. / rating |
|---|---|---|---|---|---|
| 1 | Coin acceptor (pulse output, 2-digit 7-segment display, two buttons, 6-way DIP switch) | 1 | Validates coins, returns invalid ones, outputs a pulse per accepted coin | Inside of door | Model **TBD** |
| 2 | Vending controller board, silkscreen **"EDL Vending Controller V2", "Made in India"**, UP/SELECT and DOWN buttons | 1 | Counts credit, drives the selected motor, stops it on the turn-switch signal | Inside of door, next to the coin acceptor | Ratings **TBD** |
| 3 | Geared vending motor with a turn-sensing switch PCB and 5-way connector at the rear | 3 | Rotates its coil one revolution per vend | Right-hand end of each rail | **TBD** (label not legible) |
| 4 | SMPS, perforated metal enclosure; mains cable enters the cabinet through a grommet | 1 | Mains AC to low-voltage DC | Right side of cabinet | **TBD** (label not legible) |
| 5 | Wiring harness, connectors, spiral wrap | lot | Interconnects | Along the cabinet side | **TBD** |

### Photo evidence

| Photo | Shows |
|---|---|
| [`motors-smps-wiring-interior.jpg`](../media/images/internal_components/motors-smps-wiring-interior.jpg) | Two geared motors with switch PCBs, enclosed SMPS, mains cable grommet, harness in spiral wrap |
| [`coin-acceptor-and-vending-controller.jpg`](../media/images/internal_components/coin-acceptor-and-vending-controller.jpg) | Coin acceptor and EDL Vending Controller V2 on the door; the controller is connected with multi-way connectors |
| [`vending-motor-switch-board.jpg`](../media/images/internal_components/vending-motor-switch-board.jpg) | Rear of a vending motor: switch PCB, 5-way connector, coil coupling |

**Build observations (from the photos):**
- The coin acceptor, controller board and some motor-board connectors are held with
  **hot-melt adhesive**. This works for a prototype, but mechanical fasteners and
  strain relief are recommended for field use.
- The controller silkscreen shows terminals labelled **"+BAT −"** and **"SIG"**. Their
  use in this machine is **not yet verified**.

The full bill of materials is in [`hardware/component_list/BOM.md`](../hardware/component_list/BOM.md).

## 3. Power Distribution

```mermaid
flowchart LR
    AC["Mains AC<br/>(TBD V, TBD Hz)"] --> FUSE["Protection<br/>(fuse / MCB: TBD)"]
    FUSE --> SMPS["SMPS<br/>(output TBD V / TBD A)"]
    SMPS --> CA["Coin acceptor"]
    SMPS --> CB["Controller board"]
    CB --> MOT["Motors 1–3"]
```

> **Not yet verified:** supply voltage, SMPS rating, whether there is an input fuse or
> mains switch, and earthing of the steel cabinet. All of these must be confirmed and
> documented before public installation.

## 4. Signal Interfaces

| Signal | Source | Destination | Type | Status |
|---|---|---|---|---|
| Coin pulse | Coin acceptor | Controller | Digital pulse | Pulse count/width **TBD** |
| Motor drive (×3) | Controller | Motors | DC drive | Drive method **TBD** |
| Turn switch (×3) | Motor switch board | Controller | Digital contact | NO/NC **TBD** |
| Column selection | User input | Controller | **TBD** | Input method **TBD** |

## 5. Power Budget (to be completed)

| Load | Qty | Voltage | Current (each) | Total current |
|---|---|---|---|---|
| Coin acceptor | 1 | TBD | TBD | TBD |
| Controller board | 1 | TBD | TBD | TBD |
| Vending motor (running) | 1 at a time* | TBD | TBD | TBD |
| Vending motor (stall) | n/a | TBD | TBD | TBD |
| **Total / SMPS margin** | | | | **TBD** |

\* Assumes only one motor runs per vend, which matches the described control
sequence. Not yet verified.

## 6. Circuit Diagrams and PCB

- **Wiring / circuit diagram:** not available. Draw it from the actual harness and add
  it to [`hardware/circuit_diagrams/`](../hardware/circuit_diagrams/).
- **PCB:** no custom PCB was designed. The controller is a commercial board
  (silkscreen "EDL Vending Controller V2"). See
  [`hardware/pcb_design/`](../hardware/pcb_design/).
