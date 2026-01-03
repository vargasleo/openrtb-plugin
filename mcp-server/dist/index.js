#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
import Ajv from "ajv";
import addFormats from "ajv-formats";
import { bidRequestSchema, bidResponseSchema } from "./schemas/openrtb-2.6.js";
import { openrtbSpec, fieldsAddedIn26, substitutionMacros } from "./schemas/openrtb-2.6-spec.js";
// Initialize AJV validator
const ajv = new Ajv.default({ allErrors: true, verbose: true });
addFormats(ajv);
const validateBidRequest = ajv.compile(bidRequestSchema);
const validateBidResponse = ajv.compile(bidResponseSchema);
// Create MCP server
const server = new Server({
    name: "openrtb-mcp-server",
    version: "0.1.0",
}, {
    capabilities: {
        tools: {},
    },
});
// Tool definitions
const tools = [
    {
        name: "openrtb_validate",
        description: "Validate an OpenRTB 2.6 bid request or bid response JSON against the official schema. Returns detailed validation errors if any.",
        inputSchema: {
            type: "object",
            properties: {
                payload: {
                    type: "string",
                    description: "The OpenRTB JSON payload to validate (as a string)",
                },
                type: {
                    type: "string",
                    enum: ["request", "response", "auto"],
                    description: "Type of payload: 'request' for bid request, 'response' for bid response, 'auto' to detect automatically",
                    default: "auto",
                },
            },
            required: ["payload"],
        },
    },
    {
        name: "openrtb_convert_25_to_26",
        description: "Convert an OpenRTB 2.5 bid request to OpenRTB 2.6 format, adding recommended 2.6 fields",
        inputSchema: {
            type: "object",
            properties: {
                payload: {
                    type: "string",
                    description: "The OpenRTB 2.5 bid request JSON to convert",
                },
            },
            required: ["payload"],
        },
    },
    {
        name: "openrtb_generate_request",
        description: "Generate a valid OpenRTB 2.6 bid request from parameters",
        inputSchema: {
            type: "object",
            properties: {
                type: {
                    type: "string",
                    enum: ["banner", "video", "audio", "native", "ctv_pod"],
                    description: "Type of ad format",
                },
                width: {
                    type: "number",
                    description: "Width in pixels (for banner/video)",
                },
                height: {
                    type: "number",
                    description: "Height in pixels (for banner/video)",
                },
                duration: {
                    type: "number",
                    description: "Duration in seconds (for video/audio)",
                },
                context: {
                    type: "string",
                    enum: ["site", "app"],
                    description: "Publisher context",
                    default: "site",
                },
                device_type: {
                    type: "string",
                    enum: ["desktop", "mobile", "ctv", "tablet"],
                    description: "Device type",
                    default: "desktop",
                },
                gdpr: {
                    type: "boolean",
                    description: "Include GDPR consent fields",
                    default: false,
                },
                coppa: {
                    type: "boolean",
                    description: "Mark as COPPA compliant",
                    default: false,
                },
                bidfloor: {
                    type: "number",
                    description: "Minimum bid price",
                    default: 0,
                },
                pod_duration: {
                    type: "number",
                    description: "Total pod duration for CTV (seconds)",
                },
                pod_max_ads: {
                    type: "number",
                    description: "Maximum ads in pod for CTV",
                },
            },
            required: ["type"],
        },
    },
    {
        name: "openrtb_generate_response",
        description: "Generate a valid OpenRTB 2.6 bid response for a given request",
        inputSchema: {
            type: "object",
            properties: {
                request_id: {
                    type: "string",
                    description: "The bid request ID to respond to",
                },
                imp_id: {
                    type: "string",
                    description: "The impression ID to bid on",
                },
                price: {
                    type: "number",
                    description: "Bid price in CPM",
                },
                ad_type: {
                    type: "string",
                    enum: ["banner", "video", "audio", "native"],
                    description: "Type of creative",
                },
                duration: {
                    type: "number",
                    description: "Creative duration in seconds (for video/audio)",
                },
                creative_id: {
                    type: "string",
                    description: "Creative identifier",
                },
                advertiser_domain: {
                    type: "string",
                    description: "Advertiser domain",
                },
            },
            required: ["request_id", "imp_id", "price", "ad_type"],
        },
    },
    {
        name: "openrtb_calculate_pod_floor",
        description: "Calculate the minimum bid price for an ad slot in a CTV pod based on mincpmpersec",
        inputSchema: {
            type: "object",
            properties: {
                mincpmpersec: {
                    type: "number",
                    description: "Minimum CPM per second",
                },
                duration: {
                    type: "number",
                    description: "Ad duration in seconds",
                },
            },
            required: ["mincpmpersec", "duration"],
        },
    },
    {
        name: "openrtb_diff",
        description: "Compare two OpenRTB payloads and show the differences",
        inputSchema: {
            type: "object",
            properties: {
                payload1: {
                    type: "string",
                    description: "First OpenRTB JSON payload",
                },
                payload2: {
                    type: "string",
                    description: "Second OpenRTB JSON payload",
                },
            },
            required: ["payload1", "payload2"],
        },
    },
    {
        name: "openrtb_lookup",
        description: "Look up OpenRTB 2.6 specification details - search for objects, fields, and what's new in 2.6",
        inputSchema: {
            type: "object",
            properties: {
                query: {
                    type: "string",
                    description: "Search query - can be an object name (BidRequest, Video, Device), field name (mincpmpersec, sua), or keyword",
                },
                filter: {
                    type: "string",
                    enum: ["all", "new_in_26", "objects", "fields", "macros"],
                    description: "Filter results: 'all' (default), 'new_in_26' (fields added in 2.6), 'objects' (top-level objects), 'fields' (specific fields), 'macros' (substitution macros)",
                    default: "all",
                },
            },
            required: ["query"],
        },
    },
];
// List tools handler
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return { tools };
});
// Call tool handler
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        switch (name) {
            case "openrtb_validate":
                return handleValidate(args);
            case "openrtb_convert_25_to_26":
                return handleConvert(args);
            case "openrtb_generate_request":
                return handleGenerateRequest(args);
            case "openrtb_generate_response":
                return handleGenerateResponse(args);
            case "openrtb_calculate_pod_floor":
                return handleCalculatePodFloor(args);
            case "openrtb_diff":
                return handleDiff(args);
            case "openrtb_lookup":
                return handleLookup(args);
            default:
                throw new Error(`Unknown tool: ${name}`);
        }
    }
    catch (error) {
        return {
            content: [
                {
                    type: "text",
                    text: `Error: ${error instanceof Error ? error.message : String(error)}`,
                },
            ],
            isError: true,
        };
    }
});
// Tool implementations
function handleValidate(args) {
    let parsed;
    try {
        parsed = JSON.parse(args.payload);
    }
    catch {
        return {
            content: [
                {
                    type: "text",
                    text: "❌ Invalid JSON: Could not parse the payload",
                },
            ],
        };
    }
    const obj = parsed;
    // Auto-detect type
    let payloadType = args.type || "auto";
    if (payloadType === "auto") {
        if (Array.isArray(obj.imp)) {
            payloadType = "request";
        }
        else if (Array.isArray(obj.seatbid) || obj.nbr !== undefined) {
            payloadType = "response";
        }
        else {
            return {
                content: [
                    {
                        type: "text",
                        text: "❌ Could not auto-detect payload type. Please specify 'request' or 'response'.",
                    },
                ],
            };
        }
    }
    const validator = payloadType === "request" ? validateBidRequest : validateBidResponse;
    const valid = validator(parsed);
    if (valid) {
        const details = analyzePayload(obj, payloadType);
        return {
            content: [
                {
                    type: "text",
                    text: `✅ Valid OpenRTB 2.6 Bid ${payloadType === "request" ? "Request" : "Response"}\n\n${details}`,
                },
            ],
        };
    }
    else {
        const errors = validator.errors || [];
        const errorMessages = errors.map((e) => {
            const path = e.instancePath || "(root)";
            return `  • ${path}: ${e.message} ${e.params ? JSON.stringify(e.params) : ""}`;
        });
        return {
            content: [
                {
                    type: "text",
                    text: `❌ Invalid OpenRTB 2.6 Bid ${payloadType === "request" ? "Request" : "Response"}\n\nErrors found:\n${errorMessages.join("\n")}`,
                },
            ],
        };
    }
}
function analyzePayload(obj, type) {
    const lines = [];
    if (type === "request") {
        lines.push(`ID: ${obj.id}`);
        const imp = obj.imp;
        if (imp) {
            lines.push(`Impressions: ${imp.length}`);
            imp.forEach((i, idx) => {
                const formats = [];
                if (i.banner)
                    formats.push("banner");
                if (i.video)
                    formats.push("video");
                if (i.audio)
                    formats.push("audio");
                if (i.native)
                    formats.push("native");
                lines.push(`  [${idx}] ${formats.join(", ")} | floor: ${i.bidfloor || 0} ${i.bidfloorcur || "USD"}`);
                // Check for 2.6 pod features
                const video = i.video;
                if (video) {
                    if (video.poddur)
                        lines.push(`       Pod duration: ${video.poddur}s`);
                    if (video.maxseq)
                        lines.push(`       Max ads in pod: ${video.maxseq}`);
                    if (video.mincpmpersec)
                        lines.push(`       Min CPM/sec: ${video.mincpmpersec}`);
                }
            });
        }
        if (obj.site)
            lines.push(`Context: Site`);
        if (obj.app)
            lines.push(`Context: App`);
        const device = obj.device;
        if (device) {
            const deviceTypes = {
                1: "Mobile/Tablet", 2: "PC", 3: "Connected TV", 4: "Phone",
                5: "Tablet", 6: "Connected Device", 7: "Set Top Box"
            };
            lines.push(`Device: ${deviceTypes[device.devicetype] || "Unknown"}`);
            if (device.sua)
                lines.push(`  ✓ Structured User-Agent (2.6)`);
        }
        const regs = obj.regs;
        if (regs) {
            if (regs.gdpr === 1)
                lines.push(`Privacy: GDPR applies`);
            if (regs.coppa === 1)
                lines.push(`Privacy: COPPA (child-directed)`);
        }
    }
    else {
        lines.push(`Request ID: ${obj.id}`);
        const seatbid = obj.seatbid;
        if (seatbid) {
            lines.push(`Seats: ${seatbid.length}`);
            seatbid.forEach((sb) => {
                const bids = sb.bid;
                bids?.forEach((b) => {
                    lines.push(`  Bid: ${b.price} CPM for imp ${b.impid}`);
                    if (b.mtype) {
                        const mtypes = { 1: "banner", 2: "video", 3: "audio", 4: "native" };
                        lines.push(`    Type: ${mtypes[b.mtype]} (2.6 mtype)`);
                    }
                    if (b.dur)
                        lines.push(`    Duration: ${b.dur}s (2.6 dur)`);
                });
            });
        }
    }
    return lines.join("\n");
}
function handleConvert(args) {
    let parsed;
    try {
        parsed = JSON.parse(args.payload);
    }
    catch {
        return {
            content: [{ type: "text", text: "❌ Invalid JSON" }],
        };
    }
    // Add 2.6 recommended fields
    const converted = { ...parsed };
    // Add cattax if categories exist
    if (converted.bcat && !converted.cattax) {
        converted.cattax = 1; // IAB Content Category Taxonomy 1.0
    }
    // Process impressions
    const imp = converted.imp;
    if (imp) {
        converted.imp = imp.map((i) => {
            const newImp = { ...i };
            // Add video 2.6 fields suggestions
            const video = newImp.video;
            if (video && !video.plcmt && video.placement) {
                // plcmt is the 2.6 replacement for placement
                const placementToPlcmt = {
                    1: 1, // In-Stream
                    2: 2, // Accompanying Content
                    3: 3, // Interstitial
                    4: 4, // No Content/Standalone
                };
                newImp.video.plcmt = placementToPlcmt[video.placement] || video.placement;
            }
            return newImp;
        });
    }
    // Add sua placeholder if device.ua exists but sua doesn't
    const device = converted.device;
    if (device && device.ua && !device.sua) {
        // Note: Real conversion would parse the UA string
        converted.device._note_sua = "Consider adding structured user-agent (sua) for 2.6";
    }
    return {
        content: [
            {
                type: "text",
                text: `Converted to OpenRTB 2.6:\n\n\`\`\`json\n${JSON.stringify(converted, null, 2)}\n\`\`\`\n\n**Notes:**\n- Added cattax if categories present\n- Added plcmt for video (2.6 replacement for placement)\n- Consider adding sua (structured user-agent) to device`,
            },
        ],
    };
}
function handleGenerateRequest(args) {
    const deviceTypeMap = {
        desktop: 2,
        mobile: 4,
        tablet: 5,
        ctv: 3,
    };
    const request = {
        id: `req-${Date.now()}`,
        imp: [],
        at: 1,
        tmax: 200,
        cur: ["USD"],
    };
    // Create impression based on type
    const imp = {
        id: "1",
        bidfloor: args.bidfloor || 0,
        bidfloorcur: "USD",
    };
    switch (args.type) {
        case "banner":
            imp.banner = {
                w: args.width || 300,
                h: args.height || 250,
                format: [{ w: args.width || 300, h: args.height || 250 }],
                pos: 1,
            };
            break;
        case "video":
            imp.video = {
                mimes: ["video/mp4", "video/webm"],
                minduration: 5,
                maxduration: args.duration || 30,
                w: args.width || 1920,
                h: args.height || 1080,
                protocols: [2, 3, 5, 6, 7, 8],
                linearity: 1,
                placement: 1,
            };
            break;
        case "ctv_pod":
            imp.video = {
                mimes: ["video/mp4"],
                minduration: 15,
                maxduration: 30,
                w: 1920,
                h: 1080,
                protocols: [2, 3, 7, 8],
                linearity: 1,
                placement: 1,
                // OpenRTB 2.6 pod fields
                poddur: args.pod_duration || 90,
                maxseq: args.pod_max_ads || 4,
                podid: `pod-${Date.now()}`,
                podseq: 1,
                mincpmpersec: 0.5,
            };
            break;
        case "audio":
            imp.audio = {
                mimes: ["audio/mp3", "audio/mpeg"],
                minduration: 5,
                maxduration: args.duration || 30,
                protocols: [9, 10],
            };
            break;
        case "native":
            imp.native = {
                request: JSON.stringify({
                    ver: "1.2",
                    assets: [
                        { id: 1, required: 1, title: { len: 50 } },
                        { id: 2, required: 1, img: { type: 3, w: 300, h: 250 } },
                    ],
                }),
                ver: "1.2",
            };
            break;
    }
    request.imp = [imp];
    // Add context
    if (args.context === "app") {
        request.app = {
            id: "app-123",
            bundle: "com.example.app",
            name: "Example App",
            cat: ["IAB1"],
            publisher: { id: "pub-456" },
        };
    }
    else {
        request.site = {
            id: "site-123",
            domain: "example.com",
            page: "https://example.com/page",
            cat: ["IAB1"],
            publisher: { id: "pub-456" },
        };
    }
    // Add device
    const deviceType = args.device_type || "desktop";
    request.device = {
        ua: "Mozilla/5.0 (compatible)",
        ip: "203.0.113.1",
        devicetype: deviceTypeMap[deviceType] || 2,
        geo: { country: "USA" },
    };
    // Add 2.6 sua for CTV
    if (deviceType === "ctv") {
        request.device.sua = {
            browsers: [{ brand: "CTV Browser", version: ["1", "0"] }],
            platform: { brand: "Tizen", version: ["6", "0"] },
            mobile: 0,
        };
    }
    // Add user
    request.user = { id: `user-${Date.now()}` };
    // Add regulations
    if (args.gdpr || args.coppa) {
        request.regs = {};
        if (args.gdpr)
            request.regs.gdpr = 1;
        if (args.coppa)
            request.regs.coppa = 1;
    }
    return {
        content: [
            {
                type: "text",
                text: `Generated OpenRTB 2.6 Bid Request:\n\n\`\`\`json\n${JSON.stringify(request, null, 2)}\n\`\`\``,
            },
        ],
    };
}
function handleGenerateResponse(args) {
    const mtypeMap = {
        banner: 1,
        video: 2,
        audio: 3,
        native: 4,
    };
    const bid = {
        id: `bid-${Date.now()}`,
        impid: args.imp_id,
        price: args.price,
        adid: args.creative_id || `ad-${Date.now()}`,
        crid: args.creative_id || `crid-${Date.now()}`,
        adomain: [args.advertiser_domain || "advertiser.com"],
        mtype: mtypeMap[args.ad_type] || 1, // OpenRTB 2.6
    };
    if (args.ad_type === "video" || args.ad_type === "audio") {
        bid.dur = args.duration || 30; // OpenRTB 2.6
        if (args.ad_type === "video") {
            bid.adm = "<VAST version=\"4.0\"><!-- Creative here --></VAST>";
        }
    }
    else if (args.ad_type === "banner") {
        bid.adm = "<div><!-- Banner creative --></div>";
        bid.w = 300;
        bid.h = 250;
    }
    const response = {
        id: args.request_id,
        seatbid: [
            {
                bid: [bid],
                seat: "seat-001",
            },
        ],
        bidid: `resp-${Date.now()}`,
        cur: "USD",
    };
    return {
        content: [
            {
                type: "text",
                text: `Generated OpenRTB 2.6 Bid Response:\n\n\`\`\`json\n${JSON.stringify(response, null, 2)}\n\`\`\`\n\n**2.6 Fields included:**\n- \`mtype\`: ${mtypeMap[args.ad_type]} (${args.ad_type})\n${args.duration ? `- \`dur\`: ${args.duration}s` : ""}`,
            },
        ],
    };
}
function handleCalculatePodFloor(args) {
    const floor = args.mincpmpersec * args.duration;
    return {
        content: [
            {
                type: "text",
                text: `**CTV Pod Floor Calculation**\n\nFormula: mincpmpersec × duration = minimum bid\n\n${args.mincpmpersec} CPM/sec × ${args.duration}s = **$${floor.toFixed(2)} CPM**\n\nExample slots:\n- 15s ad: $${(args.mincpmpersec * 15).toFixed(2)} CPM\n- 30s ad: $${(args.mincpmpersec * 30).toFixed(2)} CPM\n- 60s ad: $${(args.mincpmpersec * 60).toFixed(2)} CPM`,
            },
        ],
    };
}
function handleDiff(args) {
    let obj1;
    let obj2;
    try {
        obj1 = JSON.parse(args.payload1);
        obj2 = JSON.parse(args.payload2);
    }
    catch {
        return {
            content: [{ type: "text", text: "❌ Invalid JSON in one or both payloads" }],
        };
    }
    const diffs = findDiffs(obj1, obj2, "");
    if (diffs.length === 0) {
        return {
            content: [{ type: "text", text: "✅ Payloads are identical" }],
        };
    }
    return {
        content: [
            {
                type: "text",
                text: `**Differences found:**\n\n${diffs.join("\n")}`,
            },
        ],
    };
}
function findDiffs(obj1, obj2, path) {
    const diffs = [];
    if (typeof obj1 !== typeof obj2) {
        diffs.push(`${path || "root"}: type changed from ${typeof obj1} to ${typeof obj2}`);
        return diffs;
    }
    if (obj1 === null || obj2 === null) {
        if (obj1 !== obj2) {
            diffs.push(`${path || "root"}: ${JSON.stringify(obj1)} → ${JSON.stringify(obj2)}`);
        }
        return diffs;
    }
    if (Array.isArray(obj1) && Array.isArray(obj2)) {
        const maxLen = Math.max(obj1.length, obj2.length);
        for (let i = 0; i < maxLen; i++) {
            if (i >= obj1.length) {
                diffs.push(`${path}[${i}]: added ${JSON.stringify(obj2[i])}`);
            }
            else if (i >= obj2.length) {
                diffs.push(`${path}[${i}]: removed ${JSON.stringify(obj1[i])}`);
            }
            else {
                diffs.push(...findDiffs(obj1[i], obj2[i], `${path}[${i}]`));
            }
        }
        return diffs;
    }
    if (typeof obj1 === "object" && typeof obj2 === "object") {
        const o1 = obj1;
        const o2 = obj2;
        const allKeys = new Set([...Object.keys(o1), ...Object.keys(o2)]);
        for (const key of allKeys) {
            const newPath = path ? `${path}.${key}` : key;
            if (!(key in o1)) {
                diffs.push(`${newPath}: added ${JSON.stringify(o2[key])}`);
            }
            else if (!(key in o2)) {
                diffs.push(`${newPath}: removed ${JSON.stringify(o1[key])}`);
            }
            else {
                diffs.push(...findDiffs(o1[key], o2[key], newPath));
            }
        }
        return diffs;
    }
    if (obj1 !== obj2) {
        diffs.push(`${path || "root"}: ${JSON.stringify(obj1)} → ${JSON.stringify(obj2)}`);
    }
    return diffs;
}
// Lookup handler - search the OpenRTB 2.6 spec
function handleLookup(args) {
    const query = args.query.toLowerCase();
    const filter = args.filter || "all";
    const results = [];
    // Filter: macros
    if (filter === "all" || filter === "macros") {
        const matchingMacros = substitutionMacros.filter((m) => m.macro.toLowerCase().includes(query) ||
            m.description.toLowerCase().includes(query));
        if (matchingMacros.length > 0) {
            results.push("## Substitution Macros\n");
            matchingMacros.forEach((m) => {
                results.push(`**${m.macro}**`);
                results.push(`  ${m.description}\n`);
            });
        }
    }
    // Filter: new_in_26 - show all fields added in 2.6
    if (filter === "new_in_26") {
        results.push("## Fields Added in OpenRTB 2.6\n");
        // Compute from actual spec (fields with added_in_26: true)
        Object.entries(openrtbSpec).forEach(([objName, obj]) => {
            obj.fields.forEach((field) => {
                if (field.added_in_26) {
                    const matches = field.name.toLowerCase().includes(query) ||
                        objName.toLowerCase().includes(query) ||
                        field.description.toLowerCase().includes(query) ||
                        query === "all" ||
                        query === "2.6" ||
                        query === "new";
                    if (matches) {
                        results.push(`**${objName}.${field.name}** (${field.type})`);
                        results.push(`  ${field.description}\n`);
                    }
                }
            });
        });
        // Also list new objects from the fieldsAddedIn26 array
        const newObjects = fieldsAddedIn26.filter((s) => s.includes("(entire object)"));
        if (newObjects.length > 0 && (query === "all" || query === "2.6" || query === "new" || query === "object")) {
            results.push("### New Objects in 2.6\n");
            newObjects.forEach((obj) => {
                results.push(`- ${obj.replace(" (entire object)", "")}`);
            });
        }
        if (results.length === 1) {
            results.push("No matching 2.6 fields found.");
        }
        return {
            content: [{ type: "text", text: results.join("\n") }],
        };
    }
    // Filter: objects - list all objects or search specific one
    if (filter === "objects") {
        const matchingObjects = Object.entries(openrtbSpec).filter(([name, obj]) => name.toLowerCase().includes(query) ||
            obj.description.toLowerCase().includes(query));
        if (matchingObjects.length > 0) {
            results.push("## OpenRTB 2.6 Objects\n");
            matchingObjects.forEach(([name, obj]) => {
                results.push(`**${name}**`);
                results.push(`  ${obj.description}`);
                results.push(`  Fields: ${obj.fields.length}\n`);
            });
        }
        else {
            results.push("No matching objects found.");
        }
        return {
            content: [{ type: "text", text: results.join("\n") }],
        };
    }
    // General search - search objects and fields
    // First, check for exact object match
    const exactObjectMatch = Object.entries(openrtbSpec).find(([name]) => name.toLowerCase() === query);
    if (exactObjectMatch) {
        const [name, obj] = exactObjectMatch;
        results.push(`## ${name}\n`);
        results.push(`${obj.description}\n`);
        results.push("### Fields\n");
        obj.fields.forEach((f) => {
            const required = f.required ? " **(required)**" : "";
            const newIn26 = f.added_in_26 ? " 🆕 *2.6*" : "";
            const defaultVal = f.default !== undefined ? ` (default: ${f.default})` : "";
            results.push(`- **${f.name}** (${f.type})${required}${newIn26}${defaultVal}`);
            results.push(`  ${f.description}`);
        });
        return {
            content: [{ type: "text", text: results.join("\n") }],
        };
    }
    // Search for field matches across all objects
    const fieldMatches = [];
    Object.entries(openrtbSpec).forEach(([objName, obj]) => {
        obj.fields.forEach((field) => {
            const matchesName = field.name.toLowerCase().includes(query);
            const matchesDesc = field.description.toLowerCase().includes(query);
            const matchesFilter = filter === "all" ||
                (filter === "fields" && matchesName) ||
                (filter === "new_in_26" && field.added_in_26);
            if ((matchesName || matchesDesc) && matchesFilter) {
                fieldMatches.push({ object: objName, field });
            }
        });
    });
    if (fieldMatches.length > 0) {
        results.push(`## Search Results for "${args.query}"\n`);
        results.push(`Found ${fieldMatches.length} field(s):\n`);
        fieldMatches.forEach(({ object, field }) => {
            const required = field.required ? " **(required)**" : "";
            const newIn26 = field.added_in_26 ? " 🆕 *2.6*" : "";
            results.push(`**${object}.${field.name}** (${field.type})${required}${newIn26}`);
            results.push(`  ${field.description}\n`);
        });
    }
    // Also search for partial object matches
    const partialObjectMatches = Object.entries(openrtbSpec).filter(([name, obj]) => (name.toLowerCase().includes(query) || obj.description.toLowerCase().includes(query)) &&
        name.toLowerCase() !== query);
    if (partialObjectMatches.length > 0) {
        results.push("## Related Objects\n");
        partialObjectMatches.forEach(([name, obj]) => {
            results.push(`- **${name}**: ${obj.description}`);
        });
    }
    if (results.length === 0) {
        results.push(`No results found for "${args.query}".`);
        results.push("\nTry:");
        results.push("- Object names: BidRequest, Video, Device, Imp");
        results.push("- Field names: mincpmpersec, sua, poddur, mtype");
        results.push("- Keywords: pod, ctv, privacy, banner");
        results.push('- filter: "new_in_26" for 2.6-specific fields');
    }
    return {
        content: [{ type: "text", text: results.join("\n") }],
    };
}
// Start server
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("OpenRTB MCP Server running on stdio");
}
main().catch(console.error);
