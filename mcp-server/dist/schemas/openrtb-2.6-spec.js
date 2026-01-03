// OpenRTB 2.6 Specification - Structured Data
// Source: https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md
export const openrtbSpec = {
    BidRequest: {
        name: "BidRequest",
        description: "Top-level object containing an exchange-unique bid request ID and at least one impression object with rules applying to all impressions.",
        fields: [
            { name: "id", type: "string", required: "Yes", description: "ID of the bid request, assigned by the exchange, and unique" },
            { name: "imp", type: "object array", required: "Yes", description: "Array of Imp objects; minimum 1 required" },
            { name: "site", type: "object", required: "Recommended", description: "Site details via Site object" },
            { name: "app", type: "object", required: "Recommended", description: "App details via App object" },
            { name: "dooh", type: "object", required: "No", description: "Digital Out-Of-Home screen details" },
            { name: "device", type: "object", required: "Recommended", description: "Device information via Device object" },
            { name: "user", type: "object", required: "Recommended", description: "Human user details via User object" },
            { name: "test", type: "integer", required: "No", description: "Test mode indicator", default: "0" },
            { name: "at", type: "integer", required: "No", description: "Auction type: 1=First Price, 2=Second Price Plus", default: "2" },
            { name: "tmax", type: "integer", required: "No", description: "Max milliseconds for bid responses" },
            { name: "wseat", type: "string array", required: "No", description: "Allowed buyer seat IDs" },
            { name: "bseat", type: "string array", required: "No", description: "Blocked buyer seat IDs" },
            { name: "allimps", type: "integer", required: "No", description: "All impressions available flag", default: "0" },
            { name: "cur", type: "string array", required: "No", description: "Allowed currencies (ISO-4217)" },
            { name: "wlang", type: "string array", required: "No", description: "Allowed creative languages (ISO-639-1)" },
            { name: "wlangb", type: "string array", required: "No", description: "Allowed creative languages (IETF BCP 47)" },
            { name: "acat", type: "string array", required: "No", description: "Allowed advertiser categories" },
            { name: "bcat", type: "string array", required: "No", description: "Blocked advertiser categories" },
            { name: "cattax", type: "integer", required: "No", description: "Category taxonomy", default: "1" },
            { name: "badv", type: "string array", required: "No", description: "Blocked advertiser domains" },
            { name: "bapp", type: "string array", required: "No", description: "Blocked application IDs" },
            { name: "source", type: "object", required: "No", description: "Source object with inventory source data" },
            { name: "regs", type: "object", required: "No", description: "Regs object with regulatory conditions" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Imp: {
        name: "Imp",
        description: "Container for the description of a specific impression; at least 1 per request with at least one ad type specified.",
        fields: [
            { name: "id", type: "string", required: "Yes", description: "Unique identifier for this impression within the content" },
            { name: "metric", type: "object array", required: "No", description: "Array of Metric objects" },
            { name: "banner", type: "object", required: "Conditional", description: "Banner ad opportunity details" },
            { name: "video", type: "object", required: "Conditional", description: "Video ad opportunity details" },
            { name: "audio", type: "object", required: "Conditional", description: "Audio ad opportunity details" },
            { name: "native", type: "object", required: "Conditional", description: "Native ad opportunity details" },
            { name: "pmp", type: "object", required: "No", description: "Private marketplace deals" },
            { name: "displaymanager", type: "string", required: "No", description: "Ad mediation partner/SDK name" },
            { name: "displaymanagerver", type: "string", required: "No", description: "Display manager version" },
            { name: "instl", type: "integer", required: "No", description: "Interstitial/fullscreen flag", default: "0" },
            { name: "tagid", type: "string", required: "No", description: "Ad placement or tag identifier" },
            { name: "bidfloor", type: "float", required: "No", description: "Minimum bid in CPM", default: "0" },
            { name: "bidfloorcur", type: "string", required: "No", description: "Currency for bidfloor", default: "USD" },
            { name: "clickbrowser", type: "integer", required: "No", description: "Click behavior (0=embedded, 1=native)" },
            { name: "secure", type: "integer", required: "No", description: "HTTPS requirement flag" },
            { name: "iframebuster", type: "string array", required: "No", description: "Supported iframe buster names" },
            { name: "rwdd", type: "integer", required: "No", description: "User reward for ad viewing", default: "0" },
            { name: "ssai", type: "integer", required: "No", description: "Server-side ad insertion status", default: "0" },
            { name: "exp", type: "integer", required: "No", description: "Seconds until impression fulfillment" },
            { name: "qty", type: "object", required: "No", description: "Impression quantity/multiplier object" },
            { name: "dt", type: "float", required: "No", description: "Estimated fulfillment timestamp (Unix ms)" },
            { name: "refresh", type: "object", required: "No", description: "Auto-refresh details" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Video: {
        name: "Video",
        description: "Represents a video impression with support for VAST-compliant features, companion ads, and detailed control parameters.",
        fields: [
            { name: "mimes", type: "string array", required: "Yes", description: "Supported video MIME types (e.g., video/mp4)" },
            { name: "minduration", type: "integer", required: "Recommended", description: "Minimum video duration in seconds" },
            { name: "maxduration", type: "integer", required: "Recommended", description: "Maximum video duration in seconds" },
            { name: "startdelay", type: "integer", required: "Recommended", description: "Start delay in seconds (0=pre-roll, -1=mid-roll, -2=post-roll)" },
            { name: "maxseq", type: "integer", required: "Recommended", description: "Max ads in dynamic pod", added_in_26: true },
            { name: "poddur", type: "integer", required: "Recommended", description: "Total dynamic pod duration in seconds", added_in_26: true },
            { name: "protocols", type: "integer array", required: "Recommended", description: "Supported video protocols (VAST versions)" },
            { name: "w", type: "integer", required: "Recommended", description: "Player width in device-independent pixels" },
            { name: "h", type: "integer", required: "Recommended", description: "Player height in device-independent pixels" },
            { name: "podid", type: "string", required: "No", description: "Video ad pod identifier", added_in_26: true },
            { name: "podseq", type: "integer", required: "No", description: "Pod sequence position (0=any, 1=first, 2=last)", default: "0", added_in_26: true },
            { name: "rqddurs", type: "integer array", required: "No", description: "Precise acceptable durations (for live TV)", added_in_26: true },
            { name: "plcmt", type: "integer", required: "No", description: "Video placement type (1=in-stream, 2=accompanying, 3=interstitial, 4=standalone)" },
            { name: "linearity", type: "integer", required: "No", description: "Linear/nonlinear requirement (1=linear, 2=non-linear)" },
            { name: "skip", type: "integer", required: "No", description: "Skippability allowed (0=no, 1=yes)" },
            { name: "skipmin", type: "integer", required: "No", description: "Skip enabled after seconds", default: "0" },
            { name: "skipafter", type: "integer", required: "No", description: "Video duration before skip allowed", default: "0" },
            { name: "slotinpod", type: "integer", required: "No", description: "Guaranteed slot position (0=any, 1=first, 2=last, -1=first/last)", default: "0", added_in_26: true },
            { name: "mincpmpersec", type: "float", required: "No", description: "Minimum CPM per second for dynamic floors", added_in_26: true },
            { name: "battr", type: "integer array", required: "No", description: "Blocked creative attributes" },
            { name: "maxextended", type: "integer", required: "No", description: "Extended duration allowance (-1=unlimited)" },
            { name: "minbitrate", type: "integer", required: "No", description: "Minimum bitrate in Kbps" },
            { name: "maxbitrate", type: "integer", required: "No", description: "Maximum bitrate in Kbps" },
            { name: "boxingallowed", type: "integer", required: "No", description: "4:3 to 16:9 letterboxing allowed", default: "1" },
            { name: "playbackmethod", type: "integer array", required: "No", description: "Playback methods allowed" },
            { name: "playbackend", type: "integer", required: "No", description: "Event causing playback end" },
            { name: "delivery", type: "integer array", required: "No", description: "Supported delivery methods (1=streaming, 2=progressive, 3=download)" },
            { name: "pos", type: "integer", required: "No", description: "Ad position on screen" },
            { name: "companionad", type: "object array", required: "No", description: "Array of companion Banner objects" },
            { name: "api", type: "integer array", required: "No", description: "Supported API frameworks (VPAID, MRAID, etc.)" },
            { name: "companiontype", type: "integer array", required: "No", description: "Supported VAST companion types" },
            { name: "poddedupe", type: "integer array", required: "No", description: "Pod deduplication settings", added_in_26: true },
            { name: "durfloors", type: "object array", required: "No", description: "Duration-based price floors", added_in_26: true },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Audio: {
        name: "Audio",
        description: "Represents an audio type impression with VAST compliance and companion ad support for podcasts and streaming.",
        fields: [
            { name: "mimes", type: "string array", required: "Yes", description: "Supported audio MIME types (e.g., audio/mp3)" },
            { name: "minduration", type: "integer", required: "Recommended", description: "Minimum duration in seconds" },
            { name: "maxduration", type: "integer", required: "Recommended", description: "Maximum duration in seconds" },
            { name: "poddur", type: "integer", required: "Recommended", description: "Total dynamic pod duration", added_in_26: true },
            { name: "protocols", type: "integer array", required: "Recommended", description: "Supported audio protocols (DAAST versions)" },
            { name: "startdelay", type: "integer", required: "Recommended", description: "Start delay in seconds" },
            { name: "rqddurs", type: "integer array", required: "No", description: "Precise acceptable durations", added_in_26: true },
            { name: "podid", type: "string", required: "No", description: "Audio ad pod identifier", added_in_26: true },
            { name: "podseq", type: "integer", required: "No", description: "Pod sequence position", default: "0", added_in_26: true },
            { name: "slotinpod", type: "integer", required: "No", description: "Guaranteed slot position", default: "0", added_in_26: true },
            { name: "mincpmpersec", type: "float", required: "No", description: "Minimum CPM per second", added_in_26: true },
            { name: "maxseq", type: "integer", required: "No", description: "Maximum ads in pod", added_in_26: true },
            { name: "feed", type: "integer", required: "No", description: "Audio feed type" },
            { name: "stitched", type: "integer", required: "No", description: "Stitched vs independent delivery" },
            { name: "nvol", type: "integer", required: "No", description: "Volume normalization mode" },
            { name: "durfloors", type: "object array", required: "No", description: "Duration-based price floors", added_in_26: true },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Banner: {
        name: "Banner",
        description: "Most general type of impression encompassing static images, expandable units, and in-banner video.",
        fields: [
            { name: "format", type: "object array", required: "Recommended", description: "Array of Format objects with permitted sizes" },
            { name: "w", type: "integer", required: "Recommended if no Format", description: "Exact width in device-independent pixels" },
            { name: "h", type: "integer", required: "Recommended if no Format", description: "Exact height in device-independent pixels" },
            { name: "btype", type: "integer array", required: "No", description: "Blocked banner ad types" },
            { name: "battr", type: "integer array", required: "No", description: "Blocked creative attributes" },
            { name: "pos", type: "integer", required: "No", description: "Ad position on screen" },
            { name: "mimes", type: "string array", required: "No", description: "Supported content MIME types" },
            { name: "topframe", type: "integer", required: "No", description: "Top frame indicator (0/1)" },
            { name: "expdir", type: "integer array", required: "No", description: "Expansion directions allowed" },
            { name: "api", type: "integer array", required: "No", description: "Supported API frameworks (MRAID, etc.)" },
            { name: "id", type: "string", required: "No", description: "Unique identifier for banner object" },
            { name: "vcm", type: "integer", required: "No", description: "Companion rendering mode (0=concurrent, 1=end-card)" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Native: {
        name: "Native",
        description: "Represents a native type impression designed to blend seamlessly into surrounding content.",
        fields: [
            { name: "request", type: "string", required: "Yes", description: "JSON-encoded Native Markup Request Object" },
            { name: "ver", type: "string", required: "Recommended", description: "Dynamic Native Ads API version" },
            { name: "api", type: "integer array", required: "No", description: "Supported API frameworks" },
            { name: "battr", type: "integer array", required: "No", description: "Blocked creative attributes" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Device: {
        name: "Device",
        description: "Provides information pertaining to the device including hardware, platform, location, and carrier data.",
        fields: [
            { name: "geo", type: "object", required: "Recommended", description: "Device location via Geo object" },
            { name: "dnt", type: "integer", required: "Recommended", description: "Do Not Track flag (0/1)" },
            { name: "lmt", type: "integer", required: "Recommended", description: "Limit Ad Tracking flag (0/1)" },
            { name: "ua", type: "string", required: "No", description: "Browser user agent string" },
            { name: "sua", type: "object", required: "No", description: "Structured user agent object (User-Agent Client Hints)", added_in_26: true },
            { name: "ip", type: "string", required: "No", description: "IPv4 address nearest to device" },
            { name: "ipv6", type: "string", required: "No", description: "IPv6 address nearest to device" },
            { name: "devicetype", type: "integer", required: "No", description: "General device type (1=Mobile, 2=PC, 3=CTV, etc.)" },
            { name: "make", type: "string", required: "No", description: "Device manufacturer (e.g., Apple, Samsung)" },
            { name: "model", type: "string", required: "No", description: "Device model (e.g., iPhone, Galaxy)" },
            { name: "os", type: "string", required: "No", description: "Operating system (e.g., iOS, Android)" },
            { name: "osv", type: "string", required: "No", description: "OS version (e.g., 17.0, 14)" },
            { name: "hwv", type: "string", required: "No", description: "Hardware version of device" },
            { name: "h", type: "integer", required: "No", description: "Physical screen height in pixels" },
            { name: "w", type: "integer", required: "No", description: "Physical screen width in pixels" },
            { name: "ppi", type: "integer", required: "No", description: "Pixels per linear inch" },
            { name: "pxratio", type: "float", required: "No", description: "Physical to device-independent pixel ratio" },
            { name: "js", type: "integer", required: "No", description: "JavaScript support (0/1)" },
            { name: "geofetch", type: "integer", required: "No", description: "Geolocation API availability (0/1)" },
            { name: "language", type: "string", required: "No", description: "Browser language (ISO-639-1)" },
            { name: "langb", type: "string", required: "No", description: "Browser language (IETF BCP 47)" },
            { name: "carrier", type: "string", required: "No", description: "Carrier/ISP name" },
            { name: "mccmnc", type: "string", required: "No", description: "Mobile carrier code (MCC-MNC)" },
            { name: "connectiontype", type: "integer", required: "No", description: "Network connection type" },
            { name: "ifa", type: "string", required: "No", description: "Advertising ID (IDFA/GAID) in clear text" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    UserAgent: {
        name: "UserAgent",
        description: "Structured user agent information derived from User-Agent Client Hints headers for enhanced device detection. Added in OpenRTB 2.6.",
        fields: [
            { name: "browsers", type: "BrandVersion array", required: "Recommended", description: "Browser/software components with brand and version" },
            { name: "platform", type: "BrandVersion object", required: "Recommended", description: "OS/execution platform with brand and version" },
            { name: "mobile", type: "integer", required: "No", description: "Mobile preference (0=not mobile, 1=mobile)" },
            { name: "architecture", type: "string", required: "No", description: "Binary architecture (e.g., x86, arm)" },
            { name: "bitness", type: "string", required: "No", description: "Architecture bitness (e.g., 64)" },
            { name: "model", type: "string", required: "No", description: "Device model" },
            { name: "source", type: "integer", required: "No", description: "Data source (0=unknown, 1=low-entropy, 2=high-entropy, 3=parsed UA)", default: "0" },
            { name: "ext", type: "object", required: "No", description: "Vendor-specific extensions" }
        ]
    },
    User: {
        name: "User",
        description: "Contains information known or derived about the human user who is the advertising audience.",
        fields: [
            { name: "id", type: "string", required: "No", description: "Exchange-specific user ID" },
            { name: "buyeruid", type: "string", required: "No", description: "Buyer-specific user ID from cookie sync" },
            { name: "keywords", type: "string", required: "No", description: "Comma-separated user interests" },
            { name: "kwarray", type: "string array", required: "No", description: "Array of user interest keywords" },
            { name: "customdata", type: "string", required: "No", description: "Bidder data in base85 format" },
            { name: "geo", type: "object", required: "No", description: "User home location via Geo object" },
            { name: "data", type: "object array", required: "No", description: "Additional user data sources" },
            { name: "consent", type: "string", required: "No", description: "GDPR Transparency Consent Framework string" },
            { name: "eids", type: "object array", required: "No", description: "Extended identifier support (UID2, etc.)" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Site: {
        name: "Site",
        description: "Describes the publisher's website; included when ad-supported content is web-based.",
        fields: [
            { name: "id", type: "string", required: "Recommended", description: "Exchange-specific site ID" },
            { name: "name", type: "string", required: "No", description: "Site name" },
            { name: "domain", type: "string", required: "No", description: "Site domain (e.g., mysite.com)" },
            { name: "cattax", type: "integer", required: "No", description: "Category taxonomy", default: "1" },
            { name: "cat", type: "string array", required: "No", description: "Content categories (IAB taxonomy)" },
            { name: "sectioncat", type: "string array", required: "No", description: "Current section categories" },
            { name: "pagecat", type: "string array", required: "No", description: "Current page/view categories" },
            { name: "page", type: "string", required: "No", description: "URL of page with impression" },
            { name: "ref", type: "string", required: "No", description: "Referrer URL" },
            { name: "search", type: "string", required: "No", description: "Search string triggering navigation" },
            { name: "mobile", type: "integer", required: "No", description: "Mobile optimization (0/1)" },
            { name: "privacypolicy", type: "integer", required: "No", description: "Privacy policy exists (0/1)" },
            { name: "publisher", type: "object", required: "No", description: "Publisher details" },
            { name: "content", type: "object", required: "No", description: "Content details" },
            { name: "keywords", type: "string", required: "No", description: "Comma-separated keywords" },
            { name: "kwarray", type: "string array", required: "No", description: "Array of keywords" },
            { name: "inventorypartnerdomain", type: "string", required: "No", description: "Content owner domain for inventory sharing" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    App: {
        name: "App",
        description: "Object for non-browser applications (mobile apps); included when inventory is from an application.",
        fields: [
            { name: "id", type: "string", required: "Recommended", description: "Exchange-specific app ID" },
            { name: "name", type: "string", required: "No", description: "App name" },
            { name: "bundle", type: "string", required: "No", description: "Store ID (bundle for Android, numeric for iOS)" },
            { name: "domain", type: "string", required: "No", description: "App domain" },
            { name: "storeurl", type: "string", required: "No", description: "App store URL" },
            { name: "cattax", type: "integer", required: "No", description: "Category taxonomy", default: "1" },
            { name: "cat", type: "string array", required: "No", description: "Content categories" },
            { name: "sectioncat", type: "string array", required: "No", description: "Current section categories" },
            { name: "pagecat", type: "string array", required: "No", description: "Current page/view categories" },
            { name: "ver", type: "string", required: "No", description: "Application version" },
            { name: "privacypolicy", type: "integer", required: "No", description: "Privacy policy exists (0/1)" },
            { name: "paid", type: "integer", required: "No", description: "Free or paid (0/1)" },
            { name: "publisher", type: "object", required: "No", description: "Publisher details" },
            { name: "content", type: "object", required: "No", description: "Content details" },
            { name: "keywords", type: "string", required: "No", description: "Comma-separated keywords" },
            { name: "kwarray", type: "string array", required: "No", description: "Array of keywords" },
            { name: "inventorypartnerdomain", type: "string", required: "No", description: "Content owner domain" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Content: {
        name: "Content",
        description: "Describes the content in which the impression will appear, which may be syndicated or non-syndicated.",
        fields: [
            { name: "id", type: "string", required: "No", description: "Publisher-provided content ID" },
            { name: "episode", type: "integer", required: "No", description: "Episode number" },
            { name: "title", type: "string", required: "No", description: "Content title" },
            { name: "series", type: "string", required: "No", description: "Content series name" },
            { name: "season", type: "string", required: "No", description: "Content season (e.g., Season 3)" },
            { name: "artist", type: "string", required: "No", description: "Artist credited" },
            { name: "genre", type: "string", required: "No", description: "Genre descriptor" },
            { name: "album", type: "string", required: "No", description: "Album name" },
            { name: "isrc", type: "string", required: "No", description: "International Standard Recording Code" },
            { name: "producer", type: "object", required: "No", description: "Content producer details" },
            { name: "url", type: "string", required: "No", description: "Content URL" },
            { name: "cattax", type: "integer", required: "No", description: "Category taxonomy", default: "1" },
            { name: "cat", type: "string array", required: "No", description: "Content categories" },
            { name: "livestream", type: "integer", required: "No", description: "Live content flag (0/1)" },
            { name: "len", type: "integer", required: "No", description: "Duration in seconds" },
            { name: "language", type: "string", required: "No", description: "Language (ISO-639-1)" },
            { name: "langb", type: "string", required: "No", description: "Language (IETF BCP 47)" },
            { name: "network", type: "object", required: "No", description: "Network details (e.g., ABC)", added_in_26: true },
            { name: "channel", type: "object", required: "No", description: "Channel details (e.g., WABC-TV)", added_in_26: true },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Network: {
        name: "Network",
        description: "Describes the network an ad will be displayed on as parent entity organizing channels. Added in OpenRTB 2.6 for CTV.",
        fields: [
            { name: "id", type: "string", required: "No", description: "Publisher-assigned network ID" },
            { name: "name", type: "string", required: "No", description: "Network name (e.g., ABC, NBC)" },
            { name: "domain", type: "string", required: "No", description: "Primary network domain" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Channel: {
        name: "Channel",
        description: "Describes the channel an ad will be displayed on, a curated content stream within a network. Added in OpenRTB 2.6 for CTV.",
        fields: [
            { name: "id", type: "string", required: "No", description: "Publisher-assigned channel ID" },
            { name: "name", type: "string", required: "No", description: "Channel name (e.g., WABC-TV, ESPN2)" },
            { name: "domain", type: "string", required: "No", description: "Primary channel domain" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Regs: {
        name: "Regs",
        description: "Container for legal, governmental, or industry regulations applicable to the request.",
        fields: [
            { name: "coppa", type: "integer", required: "No", description: "COPPA compliance flag (0=no, 1=yes child-directed)" },
            { name: "gdpr", type: "integer", required: "No", description: "GDPR applicability flag (0=no, 1=yes)" },
            { name: "us_privacy", type: "string", required: "No", description: "US Privacy String per CCPA spec" },
            { name: "gpp", type: "string", required: "No", description: "Global Privacy Platform consent string" },
            { name: "gpp_sid", type: "integer array", required: "No", description: "GPP sections applicable to transaction" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Pmp: {
        name: "Pmp",
        description: "Private marketplace container for direct deals between buyers and sellers.",
        fields: [
            { name: "private_auction", type: "integer", required: "No", description: "Auction eligibility (0=all bids, 1=deals only)", default: "0" },
            { name: "deals", type: "object array", required: "No", description: "Array of Deal objects" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    Deal: {
        name: "Deal",
        description: "Constitutes a specific deal struck between a buyer and seller with defined terms.",
        fields: [
            { name: "id", type: "string", required: "Yes", description: "Unique direct deal identifier" },
            { name: "bidfloor", type: "float", required: "No", description: "Minimum bid in CPM", default: "0" },
            { name: "bidfloorcur", type: "string", required: "No", description: "Currency for bidfloor", default: "USD" },
            { name: "at", type: "integer", required: "No", description: "Auction type override (1=First, 2=Second, 3=Fixed)" },
            { name: "wseat", type: "string array", required: "No", description: "Allowed buyer seat IDs" },
            { name: "wadomain", type: "string array", required: "No", description: "Allowed advertiser domains" },
            { name: "guar", type: "integer", required: "No", description: "Guaranteed deal flag", default: "0" },
            { name: "mincpmpersec", type: "float", required: "No", description: "Minimum CPM per second", added_in_26: true },
            { name: "durfloors", type: "object array", required: "No", description: "Duration-based price floors", added_in_26: true },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    BidResponse: {
        name: "BidResponse",
        description: "Top-level bid response object with exchange-unique ID and SeatBid objects containing bids.",
        fields: [
            { name: "id", type: "string", required: "Yes", description: "Bid request ID for tracking (must match request)" },
            { name: "seatbid", type: "object array", required: "Conditional", description: "Array of SeatBid objects (required if bidding)" },
            { name: "bidid", type: "string", required: "No", description: "Bidder-generated response tracking ID" },
            { name: "cur", type: "string", required: "No", description: "Bid currency (ISO-4217)", default: "USD" },
            { name: "customdata", type: "string", required: "No", description: "Bidder-set exchange cookie data" },
            { name: "nbr", type: "integer", required: "No", description: "No-bid reason code" },
            { name: "ext", type: "object", required: "No", description: "Bidder-specific extensions" }
        ]
    },
    SeatBid: {
        name: "SeatBid",
        description: "Collection of bids made by the bidder on behalf of a specific seat.",
        fields: [
            { name: "bid", type: "object array", required: "Yes", description: "Array of 1+ Bid objects" },
            { name: "seat", type: "string", required: "No", description: "Buyer seat ID for attribution" },
            { name: "group", type: "integer", required: "No", description: "Win dependency (0=independent, 1=grouped)", default: "0" },
            { name: "ext", type: "object", required: "No", description: "Bidder-specific extensions" }
        ]
    },
    Bid: {
        name: "Bid",
        description: "Relates to a specific impression via impid and constitutes an offer to buy that impression.",
        fields: [
            { name: "id", type: "string", required: "Yes", description: "Bidder-generated bid ID" },
            { name: "impid", type: "string", required: "Yes", description: "Impression ID from bid request" },
            { name: "price", type: "float", required: "Yes", description: "Bid price in CPM" },
            { name: "nurl", type: "string", required: "No", description: "Win notice URL with macro support" },
            { name: "burl", type: "string", required: "No", description: "Billing notice URL with macro support" },
            { name: "lurl", type: "string", required: "No", description: "Loss notice URL with macro support" },
            { name: "adm", type: "string", required: "No", description: "Ad markup (HTML, VAST, Native JSON)" },
            { name: "adid", type: "string", required: "No", description: "Preloaded ad ID to serve" },
            { name: "adomain", type: "string array", required: "No", description: "Advertiser domains for blocklisting" },
            { name: "bundle", type: "string", required: "No", description: "App store ID if ad is for app" },
            { name: "iurl", type: "string", required: "No", description: "Image URL for ad quality checking" },
            { name: "cid", type: "string", required: "No", description: "Campaign ID" },
            { name: "crid", type: "string", required: "No", description: "Creative ID" },
            { name: "tactic", type: "string", required: "No", description: "Tactic ID for reporting" },
            { name: "cattax", type: "integer", required: "No", description: "Category taxonomy", default: "1" },
            { name: "cat", type: "string array", required: "No", description: "Creative content categories" },
            { name: "attr", type: "integer array", required: "No", description: "Creative attributes" },
            { name: "apis", type: "integer array", required: "No", description: "Supported markup APIs" },
            { name: "protocol", type: "integer", required: "No", description: "Video response protocol" },
            { name: "qagmediarating", type: "integer", required: "No", description: "Media rating per IQG" },
            { name: "language", type: "string", required: "No", description: "Creative language (ISO-639-1)" },
            { name: "langb", type: "string", required: "No", description: "Creative language (IETF BCP 47)" },
            { name: "dealid", type: "string", required: "No", description: "Applicable deal ID reference" },
            { name: "w", type: "integer", required: "No", description: "Creative width in device-independent pixels" },
            { name: "h", type: "integer", required: "No", description: "Creative height in device-independent pixels" },
            { name: "wratio", type: "integer", required: "No", description: "Creative relative width (for flex ads)" },
            { name: "hratio", type: "integer", required: "No", description: "Creative relative height (for flex ads)" },
            { name: "exp", type: "integer", required: "No", description: "Seconds until impression deadline" },
            { name: "dur", type: "integer", required: "No", description: "Video/audio duration in seconds", added_in_26: true },
            { name: "mtype", type: "integer", required: "No", description: "Creative type (1=Banner, 2=Video, 3=Audio, 4=Native)", added_in_26: true },
            { name: "slotinpod", type: "integer", required: "No", description: "Pod position eligibility (0=any, 1=first, 2=last)", default: "0", added_in_26: true },
            { name: "ext", type: "object", required: "No", description: "Bidder-specific extensions" }
        ]
    },
    Geo: {
        name: "Geo",
        description: "Encapsulates various methods for specifying a geographic location of device or user.",
        fields: [
            { name: "lat", type: "float", required: "No", description: "Latitude (-90.0 to +90.0)" },
            { name: "lon", type: "float", required: "No", description: "Longitude (-180.0 to +180.0)" },
            { name: "type", type: "integer", required: "No", description: "Location data source (1=GPS, 2=IP, 3=User)" },
            { name: "accuracy", type: "integer", required: "No", description: "Location accuracy in meters" },
            { name: "lastfix", type: "integer", required: "No", description: "Seconds since geolocation fix" },
            { name: "ipservice", type: "integer", required: "No", description: "IP geolocation service used" },
            { name: "country", type: "string", required: "No", description: "Country code (ISO-3166-1-alpha-3)" },
            { name: "region", type: "string", required: "No", description: "Region code (ISO-3166-2)" },
            { name: "metro", type: "string", required: "No", description: "Google metro code" },
            { name: "city", type: "string", required: "No", description: "City name or code" },
            { name: "zip", type: "string", required: "No", description: "ZIP/postal code" },
            { name: "utcoffset", type: "integer", required: "No", description: "UTC offset in minutes" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    SupplyChain: {
        name: "SupplyChain",
        description: "Composed of nodes representing entities in the direct flow of payment for inventory.",
        fields: [
            { name: "complete", type: "integer", required: "Yes", description: "Chain completeness (0=incomplete, 1=complete)" },
            { name: "nodes", type: "object array", required: "Yes", description: "Array of SupplyChainNode objects" },
            { name: "ver", type: "string", required: "Yes", description: "Supply chain spec version (e.g., 1.0)" },
            { name: "ext", type: "object", required: "No", description: "Exchange-specific extensions" }
        ]
    },
    SupplyChainNode: {
        name: "SupplyChainNode",
        description: "Node defining the identity of an entity participating in the supply chain.",
        fields: [
            { name: "asi", type: "string", required: "Yes", description: "Canonical domain of system (SSP, exchange)" },
            { name: "sid", type: "string", required: "Yes", description: "Seller/reseller account identifier" },
            { name: "rid", type: "string", required: "No", description: "OpenRTB RequestId from seller" },
            { name: "name", type: "string", required: "No", description: "Legal entity name" },
            { name: "domain", type: "string", required: "No", description: "Business domain name" },
            { name: "hp", type: "integer", required: "No", description: "Payment flow involvement (0=no, 1=yes)" },
            { name: "ext", type: "object", required: "No", description: "System-specific extensions" }
        ]
    },
    DurFloors: {
        name: "DurFloors",
        description: "Enables sellers to specify price floors for video/audio creatives varying based on duration tiers. Added in OpenRTB 2.6.",
        fields: [
            { name: "mindur", type: "integer", required: "Conditional", description: "Duration range low end in seconds" },
            { name: "maxdur", type: "integer", required: "Conditional", description: "Duration range high end in seconds" },
            { name: "bidfloor", type: "float", required: "No", description: "Minimum bid for duration tier", default: "0" },
            { name: "ext", type: "object", required: "No", description: "Vendor-specific extensions" }
        ]
    }
};
// List of fields added in OpenRTB 2.6
export const fieldsAddedIn26 = [
    "Video.maxseq", "Video.poddur", "Video.podid", "Video.podseq", "Video.rqddurs",
    "Video.slotinpod", "Video.mincpmpersec", "Video.poddedupe", "Video.durfloors",
    "Audio.poddur", "Audio.rqddurs", "Audio.podid", "Audio.podseq", "Audio.slotinpod",
    "Audio.mincpmpersec", "Audio.maxseq", "Audio.durfloors",
    "Device.sua",
    "Content.network", "Content.channel",
    "Deal.mincpmpersec", "Deal.durfloors",
    "Bid.dur", "Bid.mtype", "Bid.slotinpod",
    "Network (entire object)", "Channel (entire object)", "UserAgent (entire object)",
    "DurFloors (entire object)"
];
// Substitution macros for win/loss notices
export const substitutionMacros = [
    { macro: "${AUCTION_ID}", description: "Bid request ID" },
    { macro: "${AUCTION_BID_ID}", description: "Bid ID from response" },
    { macro: "${AUCTION_IMP_ID}", description: "Won impression ID" },
    { macro: "${AUCTION_SEAT_ID}", description: "Bidder seat ID" },
    { macro: "${AUCTION_AD_ID}", description: "Ad markup ID" },
    { macro: "${AUCTION_PRICE}", description: "Clearing price (same currency/units as bid)" },
    { macro: "${AUCTION_CURRENCY}", description: "Currency used in bid" },
    { macro: "${AUCTION_MBR}", description: "Market Bid Ratio (clearance/bid)" },
    { macro: "${AUCTION_LOSS}", description: "Loss reason code" },
    { macro: "${AUCTION_MIN_TO_WIN}", description: "Minimum bid to win auction" },
    { macro: "${AUCTION_MULTIPLIER}", description: "Total quantity impressions won" },
    { macro: "${AUCTION_IMP_TS}", description: "Impression fulfillment timestamp (Unix ms)" }
];
