# Software and Firmware

> Part of the [Sanitary Pad Vending Machine](../README.md) engineering documentation.

## 1. Current Status

**No project-written firmware or source code was found.** The photographs show the
control functions in [Control System](Control_System.md) are handled by a commercial
board with the silkscreen **"EDL Vending Controller V2"**. It runs the vendor's firmware
and has UP/SELECT and DOWN buttons, presumably for configuration. The coin acceptor
has its own display, buttons and DIP switch for coin programming.

> **TODO (owner):** Record the controller and coin-acceptor configuration (price,
> accepted coins, motor timeout) and attach the vendor manuals to
> [`hardware/datasheets/`](../hardware/datasheets/). If custom firmware was ever used,
> add it to [`software/firmware/`](../software/firmware/).

## 2. Repository Conventions (for when code is added)

| Folder | Content |
|---|---|
| `software/firmware/` | Embedded code that runs on the controller (e.g. `.ino`, `.c`, `.cpp`, PlatformIO project) |
| `software/source_code/` | Supporting software: test scripts, calibration tools, future IoT/payment services |

Each firmware project should document:

1. Target board and microcontroller
2. Toolchain and version (Arduino IDE / PlatformIO / vendor SDK)
3. Pin map (coin pulse input, motor outputs, turn-switch inputs, selection inputs)
4. Configurable parameters (price, timeout, debounce)
5. Build and flash procedure

## 3. Software Technologies

| Technology | Use in project | Status |
|---|---|---|
| SolidWorks | 3D CAD modelling and animation | Used |
| Vendor firmware (EDL Vending Controller V2) | Controller logic | Used (not project-written) |
| Laser-cutter software (Tinkerers' Lab) | Cutting/engraving of sheet parts | Used; software name TBD |
| Markdown / Mermaid | Documentation and diagrams | Used (this repository) |
