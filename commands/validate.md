---
description: Validate an OpenRTB 2.6 bid request or response JSON
allowed-tools: Read
---

# Validate OpenRTB Payload

Read and validate the OpenRTB payload provided.

**Input:** $ARGUMENTS

## Steps

1. Read the file or parse the JSON
2. Detect if it's a Bid Request (has `imp`) or Bid Response (has `seatbid`)
3. Check required fields exist
4. Report validation results

## Required Fields

**Bid Request:** id, imp (array with at least one item)
**Bid Response:** id, seatbid (if bidding)

## Output

Report if valid or invalid with specific issues found.
