# Contributing

Thank you for helping improve the Sanitary Pad Vending Machine documentation and design.

## Ground rules

1. **No fabricated data.** Every measurement, rating, part number or test result must
   come from a real measurement, datasheet or record. Use `TBD` when a value is unknown.
2. **Cite sources.** Link datasheets and references in `resources/references/`.
3. **Respect copyright.** Only add photos, drawings and datasheets you have the right
   to share.
4. **No secrets.** Never commit passwords, API keys, Wi-Fi credentials or tokens.

## Where files go

| Content | Folder |
|---|---|
| Engineering documents | `docs/` |
| Wiring / circuit diagrams (PDF/PNG + source) | `hardware/circuit_diagrams/` |
| PCB design files | `hardware/pcb_design/` |
| Bill of materials | `hardware/component_list/` |
| Component datasheets (or links) | `hardware/datasheets/` |
| SolidWorks / STEP models | `mechanical/cad/` |
| 2D drawings (PDF) | `mechanical/drawings/` |
| Fabrication notes, cut lists, DXFs | `mechanical/fabrication/` |
| Controller firmware | `software/firmware/` |
| Supporting software / scripts | `software/source_code/` |
| Photographs | `media/images/<category>/` |
| Videos | `media/videos/` |
| Test sheets, observations, reports | `test_results/` |

## File naming

- Lowercase words separated by hyphens: `cabinet-interior-front.jpg`, `tc-02-reliability-coil1.md`
- Dates in ISO format: `2026-11-28-observation.md`
- Large binaries (> 50 MB) should use [Git LFS](https://git-lfs.com/) or an external link.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):
`docs: …`, `feat: …`, `fix: …`, `test: …`, `chore: …`

## Workflow

1. Fork or branch from `main`.
2. Make focused changes and update the related docs.
3. Open a pull request describing what changed and the source of any new data.
