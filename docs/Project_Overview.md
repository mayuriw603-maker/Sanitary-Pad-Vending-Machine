# Project Overview

> Part of the [Sanitary Pad Vending Machine](../README.md) engineering documentation.

## 1. Introduction

The Sanitary Pad Vending Machine is a wall-mounted, coin-operated dispenser.
It gives users private, self-service access to sanitary pads in schools, colleges,
workplaces and public washrooms. After a valid coin is inserted, a motor-driven
spiral coil pushes out one individually wrapped pad. The pad drops by gravity into
a collection tray.

The project was carried out as a **Makerspace project (Group 31)**. It covers the
full product cycle: problem definition, 3D CAD modelling in SolidWorks, fabrication
and assembly of a physical prototype, and a functional demonstration.

## 2. Proposed Solution

| Aspect | Solution adopted |
|---|---|
| Form factor | Wall-mounted sheet-steel cabinet with a hinged, lockable front door |
| Dispensing method | Three horizontal spiral (helical) coils, one product column each |
| Actuation | One geared DC vending motor per coil with a one-revolution feedback switch |
| Payment | Coin acceptor with pulse output |
| Control | Controller board that converts a coin pulse into a single motor revolution |
| Delivery | Gravity drop into a collection tray behind a front delivery opening |
| Power | Mains AC converted to low-voltage DC by an SMPS |

## 3. Scope

**In scope:** mechanical enclosure and dispensing mechanism, electrical integration
of the coin acceptor, controller, motors and power supply, and functional
demonstration of a single vend cycle.

**Out of scope (current revision):** cashless payment, remote stock monitoring,
pad disposal, and formal reliability and certification testing.

## 4. Project Status

| Milestone | Status | Evidence |
|---|---|---|
| CAD model (cabinet, coils, tray, door) | Complete | CAD videos: [walkthrough](../media/videos/cad-cabinet-walkthrough.mp4), [door animation](../media/videos/cad-door-animation.mp4), [screen recording](../media/videos/cad-model-walkthrough.mp4) |
| Fabrication (laser cutting) | Done | [Laser-cutting video](../media/videos/laser-cutting-fabrication.mp4) |
| Prototype assembly | Complete | [Internal photos](../media/images/internal_components/), [door assembly video](../media/videos/door-assembly.mp4) |
| Functional demonstration (coin → pad) | Demonstrated | [`working-demo.mp4`](../media/videos/working-demo.mp4) |
| Quantitative testing | **Not yet performed** | See [Testing and Validation](Testing_and_Validation.md) |

## 5. Project Team

| Role | Name |
|---|---|
| Team member | Shravni Kalamkar |
| Team member | Dikavisha Shinde |
| Team member | Shruti Palkhede |
| Team member | Mayuri Wagh |
| Project guide | Dr. Kiran Wakchaure |
| Institution / makerspace | Tinkerers' Lab, Sanjivani University (from photo/video evidence; to be confirmed) |

> **TODO (owner):** Confirm the team list, institution name, department, academic year
> and the repository owner's role.

## 6. Related Documents

- [Problem Statement](Problem_Statement.md)
- [Objectives](Objectives.md)
- [System Architecture](System_Architecture.md)
- [Working Principle](Working_Principle.md)
