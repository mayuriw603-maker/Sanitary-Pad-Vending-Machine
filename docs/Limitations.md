# Limitations

> Part of the [Sanitary Pad Vending Machine](../README.md) engineering documentation.

| # | Limitation | Impact |
|---|---|---|
| L-1 | Coin-only payment | Users without the correct coin cannot buy; no cashless or free mode |
| L-2 | No stock-level sensing | An empty column cannot be detected; a user may pay and get nothing |
| L-3 | No remote monitoring | Refill and fault status are only known by physical inspection |
| L-4 | Mains power required | No operation during power cuts; installation needs a nearby outlet |
| L-5 | Fixed product geometry | Coil pitch suits one pad size; other products may jam or double-vend |
| L-6 | Limited capacity (3 columns) | Frequent refilling in high-traffic locations (capacity TBD) |
| L-7 | No quantitative validation yet | Reliability, vend time and rejection rate are unknown |
| L-8 | No disposal provision | Used-pad disposal must be handled separately |
| L-9 | Undocumented electrical design | Ratings, wiring and protection not yet recorded, which complicates maintenance and safety review |
| L-10 | Electronics fixed with hot-melt adhesive (observed in photos) | May loosen under vibration or heat; not suitable for long-term field use |
