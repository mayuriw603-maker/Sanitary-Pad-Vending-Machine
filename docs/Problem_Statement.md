# Problem Statement

> Part of the [Sanitary Pad Vending Machine](../README.md) engineering documentation.

## 1. Background

Menstruation often begins without warning. A student in a lecture, a commuter at a
bus stand or an employee at work may suddenly need a sanitary pad, with no
convenient or discreet way to get one. In institutional settings the usual options
are:

- **Retail shops.** These may be far away, closed, or require leaving the campus.
- **Staff-held stock** (office, nurse, teacher). This depends on someone being
  available, and the user has to ask, which many people find uncomfortable.

Both options can delay access, cause missed classes or work, and affect the user's
privacy and dignity.

## 2. Problem Definition

> There is a need for a **compact, reliable, unattended device** that can dispense
> **exactly one sanitary pad per valid payment**, **privately and hygienically**, at
> **any time of day**, without requiring staff involvement.

## 3. Comparison of Existing Approaches

| Approach | Strengths | Weaknesses |
|---|---|---|
| Retail purchase | Wide product choice | Limited hours, distance, social discomfort |
| Staff-held stock | Low cost, no equipment | Requires a person to be present; user must ask |
| **Vending machine (this project)** | Self-service, private, available around the clock, one unit per transaction | Needs power, periodic refilling and coin collection; coin-only payment in the current revision |

## 4. Design Constraints

| Constraint | Implication |
|---|---|
| Washroom / corridor installation | Wall mounting, small footprint, cleanable surfaces |
| Unattended operation | Tamper resistance, lockable door, simple fault behaviour |
| Hygiene | Product must remain sealed and enclosed until dispensed |
| Low maintenance | Simple mechanism; easy refill and service access |
| Cost | Use standard vending components where possible |

## 5. Engineering Question

*Can a wall-mounted machine reliably dispense one sanitary pad for each valid coin,
hygienically and privately, without supervision?*

The prototype answers the functional part of this question (see the working
demonstration). Reliability is still to be quantified. See
[Testing and Validation](Testing_and_Validation.md).
