---
description: Generate an OpenRTB 2.6 bid request or response from natural language
---

# Generate OpenRTB Payload

Generate a valid OpenRTB 2.6 payload based on the description.

**Description:** $ARGUMENTS

## Instructions

1. Parse what type of payload is needed (request or response)
2. Extract requirements (format, device, privacy flags, etc.)
3. Generate valid JSON following OpenRTB 2.6 spec
4. Output formatted JSON

## Common Patterns

- "banner 300x250" → Display banner request
- "video 30s" → Video request
- "CTV pod 90s" → Ad pod for Connected TV
- "mobile app with GDPR" → App request with consent
