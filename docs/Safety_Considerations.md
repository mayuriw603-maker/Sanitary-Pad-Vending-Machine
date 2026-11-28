# Safety Considerations

> Part of the [Sanitary Pad Vending Machine](../README.md) engineering documentation.

## 1. Electrical Safety

- Isolate and unplug the mains supply before opening the cabinet or touching any wiring.
- Keep the SMPS enclosed and all mains terminals insulated and shrouded. Check the
  SMPS terminal area seen at the top of
  [this photo](../media/images/internal_components/motors-smps-wiring-interior.jpg)
  for exposed conductors.
- **Earthing:** bond the steel cabinet and door to protective earth. Have this checked
  by a qualified electrician. *(Earthing status: not yet verified.)*
- Provide over-current protection (fuse or MCB) on the mains input. *(Not yet verified.)*
- Route low-voltage and mains wiring separately where possible.

## 2. Mechanical Safety

- Fix the cabinet to a structural wall with anchors rated for the loaded mass.
  *(Fixing method and rating: TBD.)*
- Deburr all sheet-metal edges, especially at the door, tray and delivery opening.
- Keep fingers clear of the coils while power is on. The delivery opening should not
  allow a hand to reach the coils.

## 3. Hygiene

- Stock only sealed, individually wrapped pads.
- Keep the tray, coils and interior clean and dry.
- Install away from direct water spray in washrooms.

## 4. Security and Access

- Keep the door locked. Only authorised staff should refill stock and collect coins.
- Inspect the coin path and coin box regularly for jams or tampering.

## 5. Hazard Summary

| Hazard | Cause | Mitigation | Status |
|---|---|---|---|
| Electric shock | Exposed mains or a live cabinet | Insulation, earthing, isolation before service | Earthing not yet verified |
| Cuts | Sharp sheet-metal edges | Deburring, edge trims | Not yet verified |
| Pinch / entanglement | Rotating coils | Enclosed cabinet; delivery opening geometry | Not yet verified |
| Falling cabinet | Inadequate wall fixing | Rated anchors, structural wall | Not yet verified |
| Water ingress | Washroom humidity or splashes | Location choice, sealing | Not yet verified |

> This prototype has **not** been assessed against any electrical or product-safety
> standard.
