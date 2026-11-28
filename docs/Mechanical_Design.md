# Mechanical Design

> Part of the [Sanitary Pad Vending Machine](../README.md) engineering documentation.

## 1. Design Tool

The cabinet and internal assembly were modelled in **SolidWorks** as a 3D assembly
(cabinet, dispensing rails, coils, motors, collection tray and hinged door), and
door-opening and cabinet-walkthrough animations were produced from it.

CAD videos: [cabinet walkthrough](../media/videos/cad-cabinet-walkthrough.mp4),
[door animation](../media/videos/cad-door-animation.mp4) and a
[screen recording](../media/videos/cad-model-walkthrough.mp4) of the assembly.

> **Missing:** Native SolidWorks files (`.SLDPRT`, `.SLDASM`, `.SLDDRW`) were not found on
> the repository owner's computer. Add them to [`mechanical/cad/`](../mechanical/cad/).

## 2. Design Specification

| Item | Design choice | Engineering rationale |
|---|---|---|
| Enclosure | Wall-mounted, powder-coated sheet-steel cabinet with full-height hinged, lockable door | Strength and tamper resistance; powder coat resists corrosion in humid washrooms; wall mounting saves floor space |
| Dispensing | 3 horizontal spiral coils on formed rails fixed to the back panel | Proven vending mechanism with few moving parts; three columns increase capacity |
| Drive | One geared motor per coil, mounted on a bracket at the right-hand end of each rail | Gear reduction gives high torque at low speed for controlled indexing |
| Indexing | Turn-sensing switch on each motor | Stops the coil after exactly one revolution |
| Payment | Coin acceptor mounted on the inside of the door | Works without network connectivity; rejects invalid coins |
| Delivery | Collection tray at the bottom-left, below the coil outlet ends | Gravity delivery, no extra actuator |
| Visibility | Three viewing windows in the door, one per coil | Users and service staff can see remaining stock |
| Cable management | Motor leads bundled in spiral wrap along the cabinet side | Protects wiring from the moving door and coils |

## 3. Key Dimensions and Parameters

| Parameter | Value | Source |
|---|---|---|
| Overall cabinet size (W × H × D) | **82 × 62 × 16 cm** | Product reference image ([photo](../media/images/prototype/machine-overall-dimensions-reference.jpg)); **not independently measured** |
| Sheet thickness / gauge | **TBD** | Fabrication record |
| Steel grade | **TBD** | Fabrication record |
| Coil length / outer diameter / pitch | **TBD** | Measure or supplier data |
| Usable turns per coil | **TBD** | Count |
| Rail spacing (vertical) | **TBD** | CAD drawing |
| Collection tray size | **TBD** | CAD drawing |
| Delivery opening size | **TBD** | CAD drawing |
| Mass (empty / loaded) | **TBD** | Weigh |
| Wall-fixing method and fasteners | **TBD** | Installation record |

## 4. Design Considerations

- **Load path:** the coils, motors and stock are carried by the rails to the back
  panel and then to the wall fixings. Fastener selection and wall anchor rating are
  **not yet verified**.
- **Door:** a full-height hinged door gives full service access. The coin acceptor and
  controller mounted on it swing with the door, so the harness needs a service loop
  at the hinge.
- **Gravity delivery:** the tray sits under the outlet ends of all three coils, so the
  drop height differs per row. Delivery from the top row has not been checked for
  damage or bounce-out.
- **Hygiene and cleaning:** smooth powder-coated surfaces; product stays enclosed
  until delivered.
- **Tamper resistance:** lockable door; the lock type is **TBD**.

## 5. Manufacturing Overview

| Process | Applied to | Notes |
|---|---|---|
| Sheet-metal cutting and bending | Cabinet, door, rails, tray | Method (laser / shear / press brake): **TBD** |
| Laser cutting / engraving | Sheet parts (part and material **not yet identified**) | Done at the Tinkerers' Lab; see [video](../media/videos/laser-cutting-fabrication.mp4) |
| Joining | Cabinet seams, brackets | Welding / riveting / fasteners: **TBD** |
| Surface finish | Cabinet and door | Powder coating |
| Assembly | Motors, coils, electronics | Fastened to rails, brackets and door |

See [`mechanical/fabrication/`](../mechanical/fabrication/) for fabrication records once added.

## 6. Missing Deliverables

- [ ] SolidWorks part and assembly files
- [ ] Neutral export (STEP) of the assembly
- [ ] 2D engineering drawings (GA, cabinet, door, rails, tray) as PDF
- [ ] Measured overall dimensions (82 × 62 × 16 cm currently taken from a reference image)
