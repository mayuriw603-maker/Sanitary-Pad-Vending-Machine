# Working Principle

> Part of the [Sanitary Pad Vending Machine](../README.md) engineering documentation.

## 1. Principle of Operation

The machine uses the **spiral (helical) coil vending principle**. Each pad stands
upright in the gap between two adjacent turns of a horizontal wire coil. When the
coil rotates by one full revolution, every pad in that column moves forward by one
coil pitch. The pad at the open end of the coil loses support and falls under
gravity into the collection tray.

The vend quantity is therefore set **mechanically**: one revolution moves one coil
pitch, which releases one pad. The controller only has to ensure that the motor
stops after exactly one revolution. A turn-sensing switch on each motor provides
that feedback.

## 2. Operating Sequence

| Step | User action | Machine response |
|---|---|---|
| 1. Select | User picks a product column; the viewing windows show the stock | Column selection registered (selection input method: **TBD**) |
| 2. Pay | User inserts a coin | Coin acceptor validates it. Valid coin: pulse to controller. Invalid coin: returned to the cup |
| 3. Dispense | (none) | Controller energises the selected motor; the coil turns; the turn switch signals one revolution; motor stops |
| 4. Collect | User collects the pad from the delivery opening | Pad stays in the tray until removed |

## 3. Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant Coin as Coin acceptor
    participant Ctrl as Controller
    participant Motor as Motor + coil
    participant Tray as Collection tray
    User->>Coin: Insert coin
    alt Valid coin
        Coin->>Ctrl: Pulse signal
        Ctrl->>Ctrl: Credit = 1
        Ctrl->>Motor: Motor ON (selected column)
        Motor->>Motor: Coil rotates one revolution
        Motor-->>Ctrl: Turn switch triggered
        Ctrl->>Motor: Motor OFF, credit cleared
        Motor->>Tray: Front pad falls by gravity
        User->>Tray: Collect pad
    else Invalid coin
        Coin-->>User: Coin returned to cup
    end
```

## 4. Key Mechanical Relationships

| Parameter | Relationship | Value |
|---|---|---|
| Pads per revolution | 1 (one pad per coil pitch) | By design |
| Column capacity | ≈ number of usable coil turns | **TBD (count when loaded)** |
| Machine capacity | 3 × column capacity | **TBD** |
| Vend time | Motor speed (rpm) and control latency | **TBD (measure)** |

> The coil pitch must be larger than the thickness of a wrapped pad, with some clearance.
> If it is too tight, pads jam. If it is too loose, pads can tilt and cause double vends.
> Coil pitch and pad dimensions are **not yet recorded**.
