<h1 align="center">Sanitary Pad Vending Machine</h1>

<p align="center">
  <b>A wall-mounted, coin-operated dispenser for private, hygienic, round-the-clock access to sanitary pads</b><br/>
  Mechanical design · Electronics · Control system · Prototype · Documentation
</p>

<p align="center">
  <img alt="CAD: SolidWorks" src="https://img.shields.io/badge/CAD-SolidWorks-red">
  <img alt="Prototype: demonstrated" src="https://img.shields.io/badge/prototype-functional%20demo-brightgreen">
  <img alt="Testing: pending" src="https://img.shields.io/badge/quantitative%20testing-pending-orange">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue">
</p>

<p align="center">
  🌐 <b><a href="https://mayuriw603-maker.github.io/Sanitary-Pad-Vending-Machine/">View the live project website</a></b>
</p>

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Problem Statement](#2-problem-statement)
3. [Objectives](#3-objectives)
4. [Features](#4-features)
5. [System Architecture](#5-system-architecture)
6. [Working Principle](#6-working-principle)
7. [Hardware Components](#7-hardware-components)
8. [Software Technologies](#8-software-technologies)
9. [Mechanical Design](#9-mechanical-design)
10. [Project Photographs and Videos](#10-project-photographs-and-videos)
11. [Circuit Diagrams](#11-circuit-diagrams)
12. [Testing and Results](#12-testing-and-results)
13. [Safety and Limitations](#13-safety-and-limitations)
14. [Future Scope](#14-future-scope)
15. [Repository Structure](#15-repository-structure)
16. [Build and Setup](#16-build-and-setup)
17. [Contributors and Acknowledgements](#17-contributors-and-acknowledgements)
18. [License](#18-license)

---

## 1. Introduction

The **Sanitary Pad Vending Machine** is an engineering prototype that dispenses one
individually wrapped sanitary pad for each valid coin inserted. It is intended for
schools, colleges, offices and public washrooms. It runs unattended, so users do not
have to ask anyone or depend on shop hours.

The project covers the full development cycle: problem definition, 3D modelling in
**SolidWorks**, fabrication of a **powder-coated sheet-steel cabinet**, integration of
a **coin acceptor, controller, SMPS and three spiral-coil dispensers**, and a
**functional demonstration** of the complete coin-to-pad cycle.

> Developed as a Makerspace project (Group 31).

🌐 **Interactive documentation website** (includes a dispense simulator):
**<https://mayuriw603-maker.github.io/Sanitary-Pad-Vending-Machine/>**. The source is
[`index.html`](index.html) with styles and scripts in [`assets/`](assets/).

<p align="center">
  <img src="media/images/project-poster.jpg" width="640" alt="Sanitary Pad Vending Machine project poster">
</p>

📄 Detailed overview: [`docs/Project_Overview.md`](docs/Project_Overview.md)

## 2. Problem Statement

Periods often start unexpectedly. Without a nearby, discreet source of sanitary pads,
students and employees may miss classes or work, or have to ask staff for help, which
many find uncomfortable. Shops have limited hours and staff-held stock depends on
someone being present.

> **Need:** a compact, reliable, unattended device that dispenses exactly one pad per
> valid payment, privately and hygienically, at any hour.

📄 [`docs/Problem_Statement.md`](docs/Problem_Statement.md)

## 3. Objectives

| # | Objective |
|---|---|
| 1 | Improve access to menstrual hygiene products in institutions and public spaces |
| 2 | Provide quick, self-explanatory operation: insert a coin, collect a pad |
| 3 | Achieve a compact, wall-mounted, low-maintenance design |
| 4 | Keep users' privacy with round-the-clock, staff-free availability |
| 5 | Design in CAD, fabricate and demonstrate a working prototype |

📄 [`docs/Objectives.md`](docs/Objectives.md)

## 4. Features

| Feature | Description |
|---|---|
| 🪙 Coin-operated | Coin acceptor validates coins and returns invalid ones |
| 🌀 Spiral-coil dispensing | Three independent columns; one coil revolution releases one pad |
| 🔁 Revolution feedback | A turn-sensing switch on each motor stops the coil after one revolution |
| 👁️ Stock visibility | Viewing window in front of each coil |
| ⬇️ Gravity delivery | Pad drops into a collection tray behind the delivery opening |
| 🔒 Secure enclosure | Powder-coated steel cabinet with a hinged, lockable door |
| 🧱 Wall-mounted | Saves floor space in washrooms and corridors |

## 5. System Architecture

```mermaid
flowchart LR
    MAINS["Mains AC"] --> SMPS["SMPS<br/>AC → DC"]
    SMPS --> COIN["Coin acceptor"]
    SMPS --> CTRL["Controller"]
    USER(("User")) -->|coin| COIN
    COIN -->|pulse| CTRL
    CTRL --> M1["Motor + coil 1"]
    CTRL --> M2["Motor + coil 2"]
    CTRL --> M3["Motor + coil 3"]
    M1 & M2 & M3 -.->|turn switch| CTRL
    M1 & M2 & M3 ==>|pad| TRAY["Collection tray"]
    TRAY ==> USER
```

*Functional block diagram. Supply voltages and wiring details are TBD.*
📄 [`docs/System_Architecture.md`](docs/System_Architecture.md)

## 6. Working Principle

| Step | Action | What happens inside |
|---|---|---|
| 1. **Select** | User picks a column | Viewing windows show the stock (selection input: TBD) |
| 2. **Pay** | User inserts a coin | Acceptor validates it and sends a pulse to the controller; invalid coins are returned |
| 3. **Dispense** | (automatic) | Controller runs the selected motor; the coil turns one revolution, confirmed by the turn switch |
| 4. **Collect** | User takes the pad | The front pad falls off the coil end into the tray |

**Control sequence:** `Idle → coin pulse → credit = 1 → column selected → motor ON → turn switch → motor OFF, credit cleared → Idle`

📄 [`docs/Working_Principle.md`](docs/Working_Principle.md) · [`docs/Control_System.md`](docs/Control_System.md)

## 7. Hardware Components

| Component | Qty | Function | Part no. / rating |
|---|---|---|---|
| Coin acceptor (pulse output, 2-digit display, programming buttons, DIP switch) | 1 | Coin validation and credit pulse | Model TBD |
| Vending controller board, marked **"EDL Vending Controller V2"** | 1 | Credit counting, motor control | Ratings TBD |
| Geared vending motor with turn switch | 3 | One-revolution coil indexing | TBD |
| Spiral coil + formed rail | 3 | Product storage and advance | TBD |
| SMPS | 1 | Mains AC → low-voltage DC | TBD |
| Sheet-steel cabinet with hinged door | 1 | Enclosure, powder-coated | 82 × 62 × 16 cm (W × H × D)* |
| Collection tray | 1 | Gravity delivery | TBD |
| Wiring, connectors, spiral wrap | lot | Interconnects | n/a |

\* *From a product reference image; not independently measured.*

📄 Full BOM: [`hardware/component_list/BOM.md`](hardware/component_list/BOM.md) · Electronics: [`docs/Electronics_and_Circuit.md`](docs/Electronics_and_Circuit.md)

## 8. Software Technologies

| Tool | Purpose | Status |
|---|---|---|
| SolidWorks | 3D CAD, assembly and animations | Used |
| Controller firmware | Vend logic | Commercial board (EDL Vending Controller V2). No project-written firmware found |
| Laser cutter (Tinkerers' Lab) | Cutting/engraving of sheet parts | Used (see fabrication video) |
| HTML5 / CSS3 / JavaScript | Interactive documentation website and dispense simulator ([`index.html`](index.html), [`assets/`](assets/)) | Used |
| Markdown + Mermaid | Engineering documentation and diagrams | Used |

📄 [`docs/Software_and_Firmware.md`](docs/Software_and_Firmware.md)

## 9. Mechanical Design

| Item | Design choice |
|---|---|
| Enclosure | Wall-mounted, powder-coated sheet-steel cabinet; full-height hinged lockable door |
| Dispensers | 3 horizontal spiral coils on formed rails fixed to the back panel |
| Drive | One geared motor per coil at the right-hand end of each rail |
| Delivery | Collection tray at the bottom-left, under the coil outlets |
| Door | Coin acceptor and controller mounted inside; three viewing windows |
| Overall dimensions | **82 × 62 × 16 cm (W × H × D)**, from a product reference image; not independently measured |

📄 [`docs/Mechanical_Design.md`](docs/Mechanical_Design.md) · CAD files: [`mechanical/cad/`](mechanical/cad/)

## 10. Project Photographs and Videos

### Photographs

| Cabinet interior (door open) | Spiral motors and coils | Front panel coin slot |
|:---:|:---:|:---:|
| <img src="media/images/cabinet-interior.jpg" width="260" alt="Cabinet interior with three spiral coils on rails, motors at right, tray at bottom-left"> | <img src="media/images/spiral-motors.jpg" width="200" alt="Geared spiral motors at the rail ends"> | <img src="media/images/coin-acceptor.jpg" width="200" alt="Coin acceptor on the front panel"> |
| Three spiral coils on formed rails, motors at right, collection tray bottom-left | Geared motors at the ends of the rails, wiring in spiral wrap | "Insert Coin" slot and coin acceptor on the front panel |

| Motors, SMPS and wiring | Coin acceptor and vending controller | Motor turn-switch board |
|:---:|:---:|:---:|
| <img src="media/images/internal_components/motors-smps-wiring-interior.jpg" width="260" alt="Geared motors at the rail ends, SMPS and spiral-wrapped harness"> | <img src="media/images/internal_components/coin-acceptor-and-vending-controller.jpg" width="260" alt="Coin acceptor and EDL Vending Controller V2 mounted inside the door"> | <img src="media/images/internal_components/vending-motor-switch-board.jpg" width="260" alt="Switch PCB on the rear of a geared vending motor"> |
| Geared motors at the rail ends, enclosed SMPS, harness in spiral wrap | Coin acceptor (2-digit display) and **EDL Vending Controller V2** on the door | Switch PCB and 5-way connector at the rear of a vending motor |

| Overall dimensions (reference) | Laser-cutter parameter chart |
|:---:|:---:|
| <img src="media/images/prototype/machine-overall-dimensions-reference.jpg" width="260" alt="Product reference image with overall dimensions 82 x 62 x 16 cm"> | <img src="mechanical/fabrication/tinkerers-lab-laser-cutting-parameters.jpg" width="200" alt="Tinkerers' Lab laser cutting parameter chart"> |
| Product reference image: 82 × 62 × 16 cm (W × H × D), "Stayhappy" front panel | Tinkerers' Lab (Sanjivani University) laser cut/engrave settings |

### Videos

*Click a thumbnail to open the video.*

| ▶ Working demo: coin → pad | CAD door animation | CAD cabinet walkthrough |
|:---:|:---:|:---:|
| [<img src="media/images/working-demo-poster.jpg" width="160" alt="Working demo video">](media/videos/working-demo.mp4) | [<img src="media/images/cad-door-animation-poster.jpg" width="260" alt="CAD door animation video">](media/videos/cad-door-animation.mp4) | [<img src="media/images/cad-cabinet-walkthrough-poster.jpg" width="160" alt="CAD cabinet walkthrough video">](media/videos/cad-cabinet-walkthrough.mp4) |
| Coin inserted, pad dispensed and collected (6 s) | Hinged door opening in SolidWorks (4 s) | Internal layout: rails, motors, tray (8 s) |

| Team presentation | CAD model walkthrough | Laser cutting |
|:---:|:---:|:---:|
| [<img src="media/videos/thumbnails/team-project-presentation.jpg" width="160" alt="Team presentation video">](media/videos/team-project-presentation.mp4) | [<img src="media/videos/thumbnails/cad-model-walkthrough.jpg" width="260" alt="CAD walkthrough video">](media/videos/cad-model-walkthrough.mp4) | [<img src="media/videos/thumbnails/laser-cutting-fabrication.jpg" width="160" alt="Laser cutting video">](media/videos/laser-cutting-fabrication.mp4) |
| Team explains the project (51 s) | SolidWorks assembly: 3 coils, door (6 s) | Laser cutting/engraving of sheet parts (96 s) |

| Door assembly | Coin acceptor and controller set-up |
|:---:|:---:|
| [<img src="media/videos/thumbnails/door-assembly.jpg" width="260" alt="Door assembly video">](media/videos/door-assembly.mp4) | [<img src="media/videos/thumbnails/coin-acceptor-controller-setup.jpg" width="260" alt="Coin acceptor set-up video">](media/videos/coin-acceptor-controller-setup.mp4) |
| Team members fitting hardware to the door (5 s) | Operating the coin acceptor and controller in the cabinet (16 s) |

## 11. Circuit Diagrams

> ⚡ **Not yet available.** A wiring diagram has to be drawn from the actual harness
> (SMPS → coin acceptor → controller → motors and turn switches). See
> [`hardware/circuit_diagrams/`](hardware/circuit_diagrams/).

## 12. Testing and Results

| Test | Result |
|---|---|
| Functional vend (coin → dispense → collect) | ✅ **Demonstrated** ([`working-demo.mp4`](media/videos/working-demo.mp4)) |
| Dispense reliability (repeated vends per coil) | ⏳ Not yet tested |
| Invalid-coin rejection | ⏳ Not yet tested |
| Vend time | ⏳ Not yet tested |
| Capacity per coil | ⏳ Not yet tested |
| Stall / jam response | ⏳ Not yet tested |
| Electrical safety inspection | ⏳ Not yet tested |

*No quantitative data has been recorded yet; no performance figures are claimed.*
📄 [`docs/Testing_and_Validation.md`](docs/Testing_and_Validation.md) · [`test_results/`](test_results/)

## 13. Safety and Limitations

**Safety (summary):** isolate mains before opening; keep the SMPS covered; earth the
steel cabinet (not yet verified); fix firmly to a solid wall; stock only sealed pads;
keep the door locked.

**Key limitations:** coin-only payment · no stock-level sensing · no remote monitoring ·
needs mains power · quantitative validation pending.

📄 [`docs/Safety_Considerations.md`](docs/Safety_Considerations.md) · [`docs/Limitations.md`](docs/Limitations.md)

## 14. Future Scope

- UPI / QR-code payment and a free-dispense mode for schools
- Low-stock sensor with an IoT alert to the refiller
- Battery backup for power cuts
- Pairing with a sanitary-pad disposal unit (incinerator)

📄 [`docs/Future_Improvements.md`](docs/Future_Improvements.md)

## 15. Repository Structure

```text
sanitary-pad-vending-machine/
├── README.md                  ← you are here
├── CONTRIBUTING.md
├── LICENSE
├── index.html                 ← interactive documentation website (GitHub Pages)
├── assets/                    ← website CSS and JavaScript
├── docs/                      ← engineering documentation and project notes
├── hardware/
│   ├── circuit_diagrams/
│   ├── pcb_design/
│   ├── component_list/        ← BOM
│   └── datasheets/
├── mechanical/
│   ├── cad/                   ← SolidWorks / STEP
│   ├── drawings/              ← 2D drawings (PDF)
│   └── fabrication/
├── software/
│   ├── firmware/
│   └── source_code/
├── media/
│   ├── images/                ← team photos and posters used by the website
│   │   └── {prototype, internal_components, testing, architecture}/
│   └── videos/                ← demo, CAD, fabrication and presentation videos
├── test_results/
│   ├── test_cases/
│   ├── observations/
│   └── reports/
└── resources/
    ├── references/
    └── research/
```

## 16. Build and Setup

1. Fabricate the cabinet, door, rails and tray ([`mechanical/`](mechanical/)).
2. Procure the components in the [BOM](hardware/component_list/BOM.md).
3. Assemble rails → motors → coils → tray → SMPS → door electronics.
4. Wire according to the circuit diagram (**TBD**) and earth the cabinet (qualified person).
5. Wall-mount, load stock and do a test vend from each column.

📄 Step-by-step: [`docs/Build_and_Installation.md`](docs/Build_and_Installation.md) · Operation: [`docs/User_Operation.md`](docs/User_Operation.md)

## 17. Contributors and Acknowledgements

**Project team (Group 31)**

| Name | Role |
|---|---|
| Shravni Kalamkar | Team member |
| Dikavisha Shinde | Team member |
| Shruti Palkhede | Team member |
| Mayuri Wagh | Team member |

**Project guide:** Dr. Kiran Wakchaure

**Institution / makerspace:** Tinkerers' Lab, Sanjivani University (from the lab chart and presentation backdrop; to be confirmed)

**Acknowledgements:** the front-panel artwork on the machine ("Stayhappy") is credited
to Nakshatra Technology. The product reference image showing overall dimensions
belongs to its original publisher. The documentation website, team photographs and
videos were created by the Group 31 team. Original design notes are in
[`docs/project-notes.md`](docs/project-notes.md).

> Individual responsibilities and institution details: **TODO**.
> See [`CONTRIBUTING.md`](CONTRIBUTING.md) to contribute.

## 18. License

Released under the [MIT License](LICENSE). Third-party artwork, datasheets and
trademarks remain the property of their respective owners.
