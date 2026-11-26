# Sanitary Pad Vending Machine — Group 31

**Live documentation website:** https://mayuriw603-maker.github.io/Sanitary-Pad-Vending-Machine/

A wall-mounted, coin-operated machine that dispenses one sanitary pad per coin, designed for schools, colleges and public spaces to give private, hygienic, 24/7 access to sanitary pads.

![Project poster](media/images/project-poster.jpg)

## Overview
- Automated dispensing of sanitary pads
- Designed for schools, colleges and public spaces
- 24/7 private and hygienic access

## Objectives
1. Improve menstrual hygiene accessibility
2. Provide quick, user-friendly operation
3. Offer a compact, low-maintenance design

## How it works
| Step | What happens |
|---|---|
| 1. Select | User chooses a column (viewing windows show the stock) |
| 2. Activate | Coin inserted; the coin acceptor validates it and sends a pulse to the controller |
| 3. Dispense | The controller runs that column's motor for one turn; the spiral coil pushes one pad off the rail |
| 4. Collect | The pad drops into the collection tray at the bottom-left |

## Design & build
- **Cabinet:** wall-mounted, powder-coated sheet-steel box with a hinged door (modelled in SolidWorks)
- **Dispensers:** 3 horizontal spiral coils on formed rails
- **Drive:** 3 geared vending motors, each with a turn-sensing switch
- **Payment:** coin acceptor with pulse output, mounted on the door
- **Power:** SMPS (switch-mode power supply)
- **Delivery:** gravity collection tray at the bottom-left

| Cabinet interior | Spiral motors | Coin acceptor |
|---|---|---|
| ![](media/images/cabinet-interior.jpg) | ![](media/images/spiral-motors.jpg) | ![](media/images/coin-acceptor.jpg) |

## Videos
- [Working demo — coin in, pad out](media/videos/working-demo.mp4)
- [CAD — cabinet walkthrough](media/videos/cad-cabinet-walkthrough.mp4)
- [CAD — door opening animation](media/videos/cad-door-animation.mp4)

## Status
- [x] CAD model of cabinet, coils, tray and door
- [x] Machine assembled (coils, motors, SMPS, coin acceptor)
- [x] Working demo: coin -> dispense -> collect
- [ ] Reliability and coin-rejection testing
- [ ] Future: UPI/QR payment, low-stock alert, disposal unit

## Repository layout
```
index.html            documentation website (GitHub Pages)
assets/css/style.css  site styling
assets/js/main.js     team names, gallery and the dispense simulator
media/images/         photographs, poster and CAD stills
media/videos/         demo and CAD videos
docs/                 written project notes
```

## Team — Group 31
1. Shravni Kalamkar
2. Dikavisha Shinde
3. Shruti Palkhede
4. Mayuri Wagh

**Project Guide:** Dr. Kiran Wakchaure

*Front-panel artwork on the physical machine: "Stayhappy", developed by Nakshatra Technology.*
