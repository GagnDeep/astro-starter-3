---
title: "DPP Schema Specification 11: Cable Components"
description: "Detailed breakdown of the required fields for reporting component 11 under the ESPR."
dateUpdated: 2024-08-01
tags: ["schema", "espr", "component-spec"]
---

### Overview of Specification 11

This document outlines the strict formatting and structural requirements for reporting data related to component type 11 in a compliant Digital Product Passport.

**Mandatory Fields:**
- `componentId`: A unique identifier (e.g., URN or UUID).
- `materialComposition`: Must reference an approved EWC code.
- `weightGrams`: Numerical value.

> Note: Failure to include these fields will result in rejection at the customs endpoint.

[NEEDS CONFIRMATION] The exact tolerance for weight reporting may be adjusted from 0.1% to 0.5% in the final implementing act.
