# OpenRTB 2.6 Quick Reference

> Full spec: https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md

## Bid Request Objects

### BidRequest (top-level)
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | **Yes** | Unique request ID |
| imp | object[] | **Yes** | Array of impressions |
| site | object | No* | Site context (*site or app required) |
| app | object | No* | App context |
| device | object | No | Device info |
| user | object | No | User info |
| at | int | No | Auction type (1=first price, 2=second price) |
| tmax | int | No | Max response time in ms |
| cur | string[] | No | Allowed currencies |
| regs | object | No | Regulatory flags |

### Imp (Impression)
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | **Yes** | Impression ID |
| banner | object | No* | Banner details (*at least one media type) |
| video | object | No* | Video details |
| audio | object | No* | Audio details |
| native | object | No* | Native details |
| bidfloor | float | No | Minimum bid (default 0) |
| bidfloorcur | string | No | Floor currency (default USD) |
| pmp | object | No | Private marketplace deals |

### Video (2.6 additions in bold)
| Field | Type | Description |
|-------|------|-------------|
| mimes | string[] | Supported MIME types |
| minduration | int | Min duration in seconds |
| maxduration | int | Max duration in seconds |
| **rqddurs** | int[] | **Required exact durations (live TV)** |
| protocols | int[] | Supported protocols |
| w, h | int | Width/height |
| **poddur** | int | **Total pod duration** |
| **podid** | string | **Pod identifier** |
| **podseq** | int | **Pod position: 1=first, 2=last, 0=mid** |
| **slotinpod** | int | **Slot position in pod** |
| **mincpmpersec** | float | **Min CPM per second** |
| **maxseq** | int | **Max ads in pod** |

### Device
| Field | Type | Description |
|-------|------|-------------|
| ua | string | User-Agent string |
| **sua** | object | **Structured User-Agent (2.6)** |
| ip | string | IPv4 address |
| ipv6 | string | IPv6 address |
| geo | object | Location |
| devicetype | int | Device type enum |
| make | string | Manufacturer |
| model | string | Model |
| os | string | OS name |
| osv | string | OS version |
| ifa | string | Advertising ID |

### Content (2.6 additions)
| Field | Type | Description |
|-------|------|-------------|
| id | string | Content ID |
| title | string | Content title |
| series | string | Series name |
| season | string | Season number |
| episode | int | Episode number |
| **network** | object | **Content network** |
| **channel** | object | **Content channel** |
| livestream | int | 1=live stream |

### Regs
| Field | Type | Description |
|-------|------|-------------|
| coppa | int | COPPA flag (1=child directed) |
| gdpr | int | GDPR applies (1=yes) |

## Bid Response Objects

### BidResponse
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | **Yes** | Request ID (echo back) |
| seatbid | object[] | No | Array of seat bids |
| bidid | string | No | Response ID |
| cur | string | No | Bid currency |

### SeatBid
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| bid | object[] | **Yes** | Array of bids |
| seat | string | No | Buyer seat ID |

### Bid (2.6 additions in bold)
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | **Yes** | Bid ID |
| impid | string | **Yes** | Impression ID |
| price | float | **Yes** | Bid price |
| adm | string | No | Ad markup |
| nurl | string | No | Win notice URL |
| adomain | string[] | No | Advertiser domains |
| cid | string | No | Campaign ID |
| crid | string | No | Creative ID |
| cat | string[] | No | Creative categories |
| **mtype** | int | No | **Media type: 1=banner, 2=video, 3=audio, 4=native** |
| **dur** | int | No | **Creative duration (video/audio)** |
| **slotinpod** | int | No | **Target slot position** |

## Key Enumerations (AdCOM 1.0)

### Device Type
| Value | Description |
|-------|-------------|
| 1 | Mobile/Tablet |
| 2 | PC |
| 3 | Connected TV |
| 4 | Phone |
| 5 | Tablet |
| 6 | Connected Device |
| 7 | Set Top Box |

### Video Placement
| Value | Description |
|-------|-------------|
| 1 | In-Stream (pre/mid/post-roll) |
| 2 | In-Banner |
| 3 | In-Article |
| 4 | In-Feed |
| 5 | Interstitial/Slider/Floating |

### Protocols
| Value | Description |
|-------|-------------|
| 1 | VAST 1.0 |
| 2 | VAST 2.0 |
| 3 | VAST 3.0 |
| 4 | VAST 1.0 Wrapper |
| 5 | VAST 2.0 Wrapper |
| 6 | VAST 3.0 Wrapper |
| 7 | VAST 4.0 |
| 8 | VAST 4.0 Wrapper |
| 9 | DAAST 1.0 |
| 10 | DAAST 1.0 Wrapper |
| 11 | VAST 4.1 |
| 12 | VAST 4.1 Wrapper |
| 13 | VAST 4.2 |
| 14 | VAST 4.2 Wrapper |

## Ad Pod Types (2.6)

### Structured Pod
- Fixed number of ad slots
- Defined min/max duration per slot
- Use `maxseq` to define slot count

### Dynamic Pod
- Fixed total duration (`poddur`)
- Flexible ad count/lengths
- Use `mincpmpersec` for floor pricing

### Hybrid Pod
- Combination of structured + dynamic
- Some slots fixed, others flexible
