# Build and Installation Guide

> Part of the [Sanitary Pad Vending Machine](../README.md) engineering documentation.

> This guide gives the build sequence at the level of detail currently documented.
> Dimensions, part numbers and wiring are **TBD** until the CAD files, BOM and wiring
> diagram are added.

## 1. Prerequisites

- Fabricated, powder-coated cabinet, door, rails and tray (see [`mechanical/`](../mechanical/))
- Components listed in [`hardware/component_list/BOM.md`](../hardware/component_list/BOM.md)
- Hand tools, a drill, and wall anchors suitable for the installation wall
- A qualified person for mains connection and earthing

## 2. Assembly Sequence

| Step | Task | Notes |
|---|---|---|
| 1 | Fix the three formed rails to the back panel | Rail spacing: TBD |
| 2 | Mount a geared motor on the bracket at the right-hand end of each rail | Check the turn-switch board is fitted |
| 3 | Attach a spiral coil to each motor output | Check free rotation |
| 4 | Fit the collection tray at the bottom-left, under the coil outlets | |
| 5 | Mount the SMPS on the right side of the cabinet | Keep mains terminals covered |
| 6 | Mount the coin acceptor and controller board on the inside of the door | |
| 7 | Route the motor and switch wiring in spiral wrap along the cabinet side, with a service loop at the hinge | |
| 8 | Connect the harness according to the wiring diagram | **Wiring diagram: TBD** |
| 9 | Bond the cabinet and door to protective earth | Qualified person |
| 10 | Power up and do a test vend from each column | Record in `test_results/` |

## 3. Installation

1. Choose a location on a solid wall, away from water splashes, near a protected mains outlet.
2. Mark and drill the fixing holes (pattern: TBD) and fit rated anchors.
3. Hang and secure the cabinet. Check it is level.
4. Connect mains power (qualified person).
5. Load stock (see [User Operation](User_Operation.md)) and do a test vend.

## 4. Firmware

Not applicable or unknown until the controller type is documented. See
[Software and Firmware](Software_and_Firmware.md).
