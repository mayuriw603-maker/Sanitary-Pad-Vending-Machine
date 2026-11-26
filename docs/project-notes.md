# Project notes — Sanitary Pad Vending Machine (Group 17)

## Control sequence
Idle -> coin pulse -> credit = 1 -> column selected -> motor ON -> turn switch triggers -> motor OFF, credit cleared -> idle.
If a column is empty or the turn switch does not trigger in time, the motor should stop and the credit should be kept or refunded.

## Test plan
| Test | Method | Result |
|---|---|---|
| Coin -> dispense | Insert a valid coin; one pad reaches the tray | Demonstrated (working-demo video) |
| Dispense reliability | Repeated vends from each coil; count misses / double vends | To do |
| Invalid coin rejection | Insert wrong coins; returned, no pad given | To do |
| Time per vend | Coin insertion to pad in tray | To do |
| Capacity | Pads loaded per coil when full | To do |

## Safety and maintenance
- Isolate mains before opening the cabinet or touching wiring.
- Keep the SMPS covered and mains connections insulated; have mains wiring and earthing checked by a qualified person.
- Mount firmly on a solid wall away from water splashes.
- Refill with sealed, individually wrapped pads only; keep tray and coils clean and dry.
- Keep the door locked; only authorised people refill stock and collect coins.

## To be added
- Overall cabinet dimensions from the CAD drawing
- Coin acceptor / controller model numbers and supply voltage
- Team member names and project guide
