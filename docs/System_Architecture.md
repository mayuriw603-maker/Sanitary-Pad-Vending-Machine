# System Architecture

> Part of the [Sanitary Pad Vending Machine](../README.md) engineering documentation.

## 1. Subsystem Breakdown

| Subsystem | Components | Function |
|---|---|---|
| Structural | Sheet-steel cabinet, hinged door, back panel, internal partition | Houses and protects all components; provides mounting points |
| Dispensing | 3 × spiral coil on formed rail | Stores pads between coil turns and advances them on rotation |
| Drive | 3 × geared vending motor with turn-sensing switch | Rotates a coil by exactly one revolution per vend |
| Payment | Coin acceptor (pulse output), coin-return cup | Validates coins and signals the controller |
| Control | Controller board | Manages credit, motor selection and motor stop |
| Power | SMPS | Converts mains AC to low-voltage DC |
| Delivery | Collection tray, front delivery opening | Receives the dispensed pad for collection |
| User interface | Coin slot, printed front panel, three viewing windows | Shows instructions and remaining stock |

## 2. Functional Block Diagram

The diagram shows signal, power and product flow. It is a **functional** diagram,
not a wiring schematic. Supply voltages and connector pin-outs are TBD.

```mermaid
flowchart LR
    MAINS["Mains AC supply"] -->|power| SMPS["SMPS<br/>AC → DC"]
    SMPS -->|DC power| COIN["Coin acceptor"]
    SMPS -->|DC power| CTRL["Controller board"]
    SMPS -->|DC power| M1
    SMPS -->|DC power| M2
    SMPS -->|DC power| M3
    USER(("User")) -->|inserts coin| COIN
    COIN -->|pulse per valid coin| CTRL
    COIN -.->|invalid coin| RET["Coin-return cup"]
    CTRL -->|drive| M1["Motor + coil 1"]
    CTRL -->|drive| M2["Motor + coil 2"]
    CTRL -->|drive| M3["Motor + coil 3"]
    M1 -.->|turn switch| CTRL
    M2 -.->|turn switch| CTRL
    M3 -.->|turn switch| CTRL
    M1 ==>|pad| TRAY["Collection tray"]
    M2 ==>|pad| TRAY
    M3 ==>|pad| TRAY
    TRAY ==>|collects pad| USER
```

## 3. Physical Layout (front view, door open)

```text
┌──────────────────────────────────────────┬──────────────┐
│  Rail 1  ◄═══ spiral coil 1 ═══╡ Motor 1 │              │
│                                          │   SMPS       │
│  Rail 2  ◄═══ spiral coil 2 ═══╡ Motor 2 │   (power)    │
│                                          │              │
│  Rail 3  ◄═══ spiral coil 3 ═══╡ Motor 3 │   Wiring     │
│                                          │   (spiral    │
│ ┌─────────┐                              │    wrap)     │
│ │ Tray    │  ◄─ pads drop at left end    │              │
│ └─────────┘                              │              │
└──────────────────────────────────────────┴──────────────┘
  Door (inner side): coin acceptor + controller board
  Door (outer side): coin slot, label, 3 viewing windows, delivery opening (bottom-left)
```

> Schematic sketch only, not to scale. Overall dimensions: **TBD (from CAD drawing).**

## 4. Interfaces

| Interface | From → To | Type | Details |
|---|---|---|---|
| I-1 | Mains → SMPS | AC power | Voltage/frequency: **TBD** |
| I-2 | SMPS → loads | DC power | Output voltage/current rating: **TBD** |
| I-3 | Coin acceptor → controller | Digital pulse | Pulses per coin / pulse width: **TBD** |
| I-4 | Controller → motors | Motor drive | Drive method (relay / transistor / driver IC): **TBD** |
| I-5 | Motor switch → controller | Digital feedback | Switch type (NO/NC): **TBD** |
| I-6 | Coil → tray | Mechanical (gravity) | Drop height: **TBD** |
