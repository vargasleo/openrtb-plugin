// OpenRTB 2.6 JSON Schema (simplified for core validation)
// Full spec: https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md
export const bidRequestSchema = {
    $schema: "http://json-schema.org/draft-07/schema#",
    type: "object",
    required: ["id", "imp"],
    properties: {
        id: { type: "string", description: "Unique ID of the bid request" },
        imp: {
            type: "array",
            minItems: 1,
            items: { $ref: "#/definitions/Imp" },
            description: "Array of Imp objects representing impressions"
        },
        site: { $ref: "#/definitions/Site" },
        app: { $ref: "#/definitions/App" },
        device: { $ref: "#/definitions/Device" },
        user: { $ref: "#/definitions/User" },
        test: { type: "integer", enum: [0, 1], default: 0 },
        at: { type: "integer", enum: [1, 2, 3], default: 2, description: "Auction type: 1=first price, 2=second price" },
        tmax: { type: "integer", minimum: 0, description: "Maximum time in ms for bid response" },
        wseat: { type: "array", items: { type: "string" } },
        bseat: { type: "array", items: { type: "string" } },
        allimps: { type: "integer", enum: [0, 1], default: 0 },
        cur: { type: "array", items: { type: "string" }, default: ["USD"] },
        wlang: { type: "array", items: { type: "string" } },
        wlangb: { type: "array", items: { type: "string" } },
        bcat: { type: "array", items: { type: "string" } },
        cattax: { type: "integer", description: "Category taxonomy in use" },
        badv: { type: "array", items: { type: "string" } },
        bapp: { type: "array", items: { type: "string" } },
        source: { $ref: "#/definitions/Source" },
        regs: { $ref: "#/definitions/Regs" },
        ext: { type: "object" }
    },
    definitions: {
        Imp: {
            type: "object",
            required: ["id"],
            properties: {
                id: { type: "string" },
                metric: { type: "array", items: { $ref: "#/definitions/Metric" } },
                banner: { $ref: "#/definitions/Banner" },
                video: { $ref: "#/definitions/Video" },
                audio: { $ref: "#/definitions/Audio" },
                native: { $ref: "#/definitions/Native" },
                pmp: { $ref: "#/definitions/Pmp" },
                displaymanager: { type: "string" },
                displaymanagerver: { type: "string" },
                instl: { type: "integer", enum: [0, 1], default: 0 },
                tagid: { type: "string" },
                bidfloor: { type: "number", minimum: 0, default: 0 },
                bidfloorcur: { type: "string", default: "USD" },
                clickbrowser: { type: "integer", enum: [0, 1] },
                secure: { type: "integer", enum: [0, 1] },
                iframebuster: { type: "array", items: { type: "string" } },
                exp: { type: "integer" },
                ext: { type: "object" }
            }
        },
        Banner: {
            type: "object",
            properties: {
                format: { type: "array", items: { $ref: "#/definitions/Format" } },
                w: { type: "integer", minimum: 0 },
                h: { type: "integer", minimum: 0 },
                wmax: { type: "integer", minimum: 0 },
                hmax: { type: "integer", minimum: 0 },
                wmin: { type: "integer", minimum: 0 },
                hmin: { type: "integer", minimum: 0 },
                btype: { type: "array", items: { type: "integer" } },
                battr: { type: "array", items: { type: "integer" } },
                pos: { type: "integer" },
                mimes: { type: "array", items: { type: "string" } },
                topframe: { type: "integer", enum: [0, 1] },
                expdir: { type: "array", items: { type: "integer" } },
                api: { type: "array", items: { type: "integer" } },
                id: { type: "string" },
                vcm: { type: "integer", enum: [0, 1] },
                ext: { type: "object" }
            }
        },
        Video: {
            type: "object",
            required: ["mimes"],
            properties: {
                mimes: { type: "array", items: { type: "string" }, minItems: 1 },
                minduration: { type: "integer", minimum: 0 },
                maxduration: { type: "integer", minimum: 0 },
                startdelay: { type: "integer" },
                maxseq: { type: "integer", minimum: 1, description: "OpenRTB 2.6: Max ads in pod" },
                poddur: { type: "integer", minimum: 0, description: "OpenRTB 2.6: Total pod duration" },
                protocols: { type: "array", items: { type: "integer" } },
                protocol: { type: "integer" },
                w: { type: "integer", minimum: 0 },
                h: { type: "integer", minimum: 0 },
                podid: { type: "string", description: "OpenRTB 2.6: Pod identifier" },
                podseq: { type: "integer", enum: [0, 1, 2], description: "OpenRTB 2.6: 0=mid, 1=first, 2=last" },
                rqddurs: { type: "array", items: { type: "integer" }, description: "OpenRTB 2.6: Required exact durations" },
                slotinpod: { type: "integer", enum: [0, 1, 2], description: "OpenRTB 2.6: Slot position" },
                mincpmpersec: { type: "number", minimum: 0, description: "OpenRTB 2.6: Min CPM per second" },
                placement: { type: "integer" },
                plcmt: { type: "integer" },
                linearity: { type: "integer", enum: [1, 2] },
                skip: { type: "integer", enum: [0, 1] },
                skipmin: { type: "integer", minimum: 0, default: 0 },
                skipafter: { type: "integer", minimum: 0, default: 0 },
                sequence: { type: "integer" },
                battr: { type: "array", items: { type: "integer" } },
                maxextended: { type: "integer" },
                minbitrate: { type: "integer", minimum: 0 },
                maxbitrate: { type: "integer", minimum: 0 },
                boxingallowed: { type: "integer", enum: [0, 1], default: 1 },
                playbackmethod: { type: "array", items: { type: "integer" } },
                playbackend: { type: "integer" },
                delivery: { type: "array", items: { type: "integer" } },
                pos: { type: "integer" },
                companionad: { type: "array", items: { $ref: "#/definitions/Banner" } },
                api: { type: "array", items: { type: "integer" } },
                companiontype: { type: "array", items: { type: "integer" } },
                ext: { type: "object" }
            }
        },
        Audio: {
            type: "object",
            required: ["mimes"],
            properties: {
                mimes: { type: "array", items: { type: "string" }, minItems: 1 },
                minduration: { type: "integer", minimum: 0 },
                maxduration: { type: "integer", minimum: 0 },
                protocols: { type: "array", items: { type: "integer" } },
                startdelay: { type: "integer" },
                sequence: { type: "integer" },
                battr: { type: "array", items: { type: "integer" } },
                maxextended: { type: "integer" },
                minbitrate: { type: "integer", minimum: 0 },
                maxbitrate: { type: "integer", minimum: 0 },
                delivery: { type: "array", items: { type: "integer" } },
                companionad: { type: "array", items: { $ref: "#/definitions/Banner" } },
                api: { type: "array", items: { type: "integer" } },
                companiontype: { type: "array", items: { type: "integer" } },
                maxseq: { type: "integer" },
                feed: { type: "integer" },
                stitched: { type: "integer", enum: [0, 1] },
                nvol: { type: "integer" },
                poddur: { type: "integer", minimum: 0 },
                rqddurs: { type: "array", items: { type: "integer" } },
                podid: { type: "string" },
                podseq: { type: "integer" },
                slotinpod: { type: "integer" },
                mincpmpersec: { type: "number", minimum: 0 },
                ext: { type: "object" }
            }
        },
        Native: {
            type: "object",
            required: ["request"],
            properties: {
                request: { type: "string" },
                ver: { type: "string" },
                api: { type: "array", items: { type: "integer" } },
                battr: { type: "array", items: { type: "integer" } },
                ext: { type: "object" }
            }
        },
        Format: {
            type: "object",
            properties: {
                w: { type: "integer", minimum: 0 },
                h: { type: "integer", minimum: 0 },
                wratio: { type: "integer", minimum: 0 },
                hratio: { type: "integer", minimum: 0 },
                wmin: { type: "integer", minimum: 0 },
                ext: { type: "object" }
            }
        },
        Metric: {
            type: "object",
            required: ["type", "value"],
            properties: {
                type: { type: "string" },
                value: { type: "number" },
                vendor: { type: "string" },
                ext: { type: "object" }
            }
        },
        Pmp: {
            type: "object",
            properties: {
                private_auction: { type: "integer", enum: [0, 1], default: 0 },
                deals: { type: "array", items: { $ref: "#/definitions/Deal" } },
                ext: { type: "object" }
            }
        },
        Deal: {
            type: "object",
            required: ["id"],
            properties: {
                id: { type: "string" },
                bidfloor: { type: "number", minimum: 0, default: 0 },
                bidfloorcur: { type: "string", default: "USD" },
                at: { type: "integer" },
                wseat: { type: "array", items: { type: "string" } },
                wadomain: { type: "array", items: { type: "string" } },
                ext: { type: "object" }
            }
        },
        Site: {
            type: "object",
            properties: {
                id: { type: "string" },
                name: { type: "string" },
                domain: { type: "string" },
                cat: { type: "array", items: { type: "string" } },
                sectioncat: { type: "array", items: { type: "string" } },
                pagecat: { type: "array", items: { type: "string" } },
                page: { type: "string" },
                ref: { type: "string" },
                search: { type: "string" },
                mobile: { type: "integer", enum: [0, 1] },
                privacypolicy: { type: "integer", enum: [0, 1] },
                publisher: { $ref: "#/definitions/Publisher" },
                content: { $ref: "#/definitions/Content" },
                keywords: { type: "string" },
                cattax: { type: "integer" },
                ext: { type: "object" }
            }
        },
        App: {
            type: "object",
            properties: {
                id: { type: "string" },
                name: { type: "string" },
                bundle: { type: "string" },
                domain: { type: "string" },
                storeurl: { type: "string" },
                cat: { type: "array", items: { type: "string" } },
                sectioncat: { type: "array", items: { type: "string" } },
                pagecat: { type: "array", items: { type: "string" } },
                ver: { type: "string" },
                privacypolicy: { type: "integer", enum: [0, 1] },
                paid: { type: "integer", enum: [0, 1] },
                publisher: { $ref: "#/definitions/Publisher" },
                content: { $ref: "#/definitions/Content" },
                keywords: { type: "string" },
                cattax: { type: "integer" },
                ext: { type: "object" }
            }
        },
        Publisher: {
            type: "object",
            properties: {
                id: { type: "string" },
                name: { type: "string" },
                cat: { type: "array", items: { type: "string" } },
                cattax: { type: "integer" },
                domain: { type: "string" },
                ext: { type: "object" }
            }
        },
        Content: {
            type: "object",
            properties: {
                id: { type: "string" },
                episode: { type: "integer" },
                title: { type: "string" },
                series: { type: "string" },
                season: { type: "string" },
                artist: { type: "string" },
                genre: { type: "string" },
                album: { type: "string" },
                isrc: { type: "string" },
                producer: { $ref: "#/definitions/Producer" },
                url: { type: "string" },
                cat: { type: "array", items: { type: "string" } },
                prodq: { type: "integer" },
                videoquality: { type: "integer" },
                context: { type: "integer" },
                contentrating: { type: "string" },
                userrating: { type: "string" },
                qagmediarating: { type: "integer" },
                keywords: { type: "string" },
                livestream: { type: "integer", enum: [0, 1] },
                sourcerelationship: { type: "integer", enum: [0, 1] },
                len: { type: "integer" },
                language: { type: "string" },
                langb: { type: "string" },
                embeddable: { type: "integer", enum: [0, 1] },
                data: { type: "array", items: { $ref: "#/definitions/Data" } },
                network: { $ref: "#/definitions/Network", description: "OpenRTB 2.6" },
                channel: { $ref: "#/definitions/Channel", description: "OpenRTB 2.6" },
                cattax: { type: "integer" },
                ext: { type: "object" }
            }
        },
        Network: {
            type: "object",
            description: "OpenRTB 2.6: Content network",
            properties: {
                id: { type: "string" },
                name: { type: "string" },
                domain: { type: "string" },
                ext: { type: "object" }
            }
        },
        Channel: {
            type: "object",
            description: "OpenRTB 2.6: Content channel",
            properties: {
                id: { type: "string" },
                name: { type: "string" },
                domain: { type: "string" },
                ext: { type: "object" }
            }
        },
        Producer: {
            type: "object",
            properties: {
                id: { type: "string" },
                name: { type: "string" },
                cat: { type: "array", items: { type: "string" } },
                cattax: { type: "integer" },
                domain: { type: "string" },
                ext: { type: "object" }
            }
        },
        Device: {
            type: "object",
            properties: {
                ua: { type: "string" },
                sua: { $ref: "#/definitions/UserAgent", description: "OpenRTB 2.6: Structured User Agent" },
                geo: { $ref: "#/definitions/Geo" },
                dnt: { type: "integer", enum: [0, 1] },
                lmt: { type: "integer", enum: [0, 1] },
                ip: { type: "string" },
                ipv6: { type: "string" },
                devicetype: { type: "integer" },
                make: { type: "string" },
                model: { type: "string" },
                os: { type: "string" },
                osv: { type: "string" },
                hwv: { type: "string" },
                h: { type: "integer", minimum: 0 },
                w: { type: "integer", minimum: 0 },
                ppi: { type: "integer", minimum: 0 },
                pxratio: { type: "number" },
                js: { type: "integer", enum: [0, 1] },
                geofetch: { type: "integer", enum: [0, 1] },
                flashver: { type: "string" },
                language: { type: "string" },
                langb: { type: "string" },
                carrier: { type: "string" },
                mccmnc: { type: "string" },
                connectiontype: { type: "integer" },
                ifa: { type: "string" },
                didsha1: { type: "string" },
                didmd5: { type: "string" },
                dpidsha1: { type: "string" },
                dpidmd5: { type: "string" },
                macsha1: { type: "string" },
                macmd5: { type: "string" },
                ext: { type: "object" }
            }
        },
        UserAgent: {
            type: "object",
            description: "OpenRTB 2.6: Structured User Agent",
            properties: {
                browsers: { type: "array", items: { $ref: "#/definitions/BrandVersion" } },
                platform: { $ref: "#/definitions/BrandVersion" },
                mobile: { type: "integer", enum: [0, 1] },
                architecture: { type: "string" },
                bitness: { type: "string" },
                model: { type: "string" },
                source: { type: "integer" },
                ext: { type: "object" }
            }
        },
        BrandVersion: {
            type: "object",
            properties: {
                brand: { type: "string" },
                version: { type: "array", items: { type: "string" } },
                ext: { type: "object" }
            }
        },
        Geo: {
            type: "object",
            properties: {
                lat: { type: "number", minimum: -90, maximum: 90 },
                lon: { type: "number", minimum: -180, maximum: 180 },
                type: { type: "integer" },
                accuracy: { type: "integer" },
                lastfix: { type: "integer" },
                ipservice: { type: "integer" },
                country: { type: "string" },
                region: { type: "string" },
                regionfips104: { type: "string" },
                metro: { type: "string" },
                city: { type: "string" },
                zip: { type: "string" },
                utcoffset: { type: "integer" },
                ext: { type: "object" }
            }
        },
        User: {
            type: "object",
            properties: {
                id: { type: "string" },
                buyeruid: { type: "string" },
                yob: { type: "integer" },
                gender: { type: "string", enum: ["M", "F", "O"] },
                keywords: { type: "string" },
                customdata: { type: "string" },
                geo: { $ref: "#/definitions/Geo" },
                data: { type: "array", items: { $ref: "#/definitions/Data" } },
                consent: { type: "string" },
                eids: { type: "array", items: { $ref: "#/definitions/Eid" } },
                ext: { type: "object" }
            }
        },
        Eid: {
            type: "object",
            properties: {
                source: { type: "string" },
                uids: { type: "array", items: { $ref: "#/definitions/Uid" } },
                ext: { type: "object" }
            }
        },
        Uid: {
            type: "object",
            properties: {
                id: { type: "string" },
                atype: { type: "integer" },
                ext: { type: "object" }
            }
        },
        Data: {
            type: "object",
            properties: {
                id: { type: "string" },
                name: { type: "string" },
                segment: { type: "array", items: { $ref: "#/definitions/Segment" } },
                ext: { type: "object" }
            }
        },
        Segment: {
            type: "object",
            properties: {
                id: { type: "string" },
                name: { type: "string" },
                value: { type: "string" },
                ext: { type: "object" }
            }
        },
        Regs: {
            type: "object",
            properties: {
                coppa: { type: "integer", enum: [0, 1] },
                gdpr: { type: "integer", enum: [0, 1] },
                us_privacy: { type: "string" },
                ext: { type: "object" }
            }
        },
        Source: {
            type: "object",
            properties: {
                fd: { type: "integer", enum: [0, 1] },
                tid: { type: "string" },
                pchain: { type: "string" },
                schain: { $ref: "#/definitions/SupplyChain" },
                ext: { type: "object" }
            }
        },
        SupplyChain: {
            type: "object",
            required: ["complete", "nodes", "ver"],
            properties: {
                complete: { type: "integer", enum: [0, 1] },
                nodes: { type: "array", items: { $ref: "#/definitions/SupplyChainNode" } },
                ver: { type: "string" },
                ext: { type: "object" }
            }
        },
        SupplyChainNode: {
            type: "object",
            required: ["asi", "sid", "hp"],
            properties: {
                asi: { type: "string" },
                sid: { type: "string" },
                rid: { type: "string" },
                name: { type: "string" },
                domain: { type: "string" },
                hp: { type: "integer", enum: [0, 1] },
                ext: { type: "object" }
            }
        }
    }
};
export const bidResponseSchema = {
    $schema: "http://json-schema.org/draft-07/schema#",
    type: "object",
    required: ["id"],
    properties: {
        id: { type: "string", description: "ID of the bid request to which this is a response" },
        seatbid: {
            type: "array",
            items: { $ref: "#/definitions/SeatBid" },
            description: "Array of seatbid objects"
        },
        bidid: { type: "string" },
        cur: { type: "string", default: "USD" },
        customdata: { type: "string" },
        nbr: { type: "integer", description: "No-bid reason code" },
        ext: { type: "object" }
    },
    definitions: {
        SeatBid: {
            type: "object",
            required: ["bid"],
            properties: {
                bid: {
                    type: "array",
                    items: { $ref: "#/definitions/Bid" },
                    minItems: 1
                },
                seat: { type: "string" },
                group: { type: "integer", enum: [0, 1], default: 0 },
                ext: { type: "object" }
            }
        },
        Bid: {
            type: "object",
            required: ["id", "impid", "price"],
            properties: {
                id: { type: "string" },
                impid: { type: "string" },
                price: { type: "number", minimum: 0 },
                nurl: { type: "string" },
                burl: { type: "string" },
                lurl: { type: "string" },
                adm: { type: "string" },
                adid: { type: "string" },
                adomain: { type: "array", items: { type: "string" } },
                bundle: { type: "string" },
                iurl: { type: "string" },
                cid: { type: "string" },
                crid: { type: "string" },
                tactic: { type: "string" },
                cat: { type: "array", items: { type: "string" } },
                cattax: { type: "integer" },
                attr: { type: "array", items: { type: "integer" } },
                api: { type: "integer" },
                protocol: { type: "integer" },
                qagmediarating: { type: "integer" },
                language: { type: "string" },
                langb: { type: "string" },
                dealid: { type: "string" },
                w: { type: "integer", minimum: 0 },
                h: { type: "integer", minimum: 0 },
                wratio: { type: "integer", minimum: 0 },
                hratio: { type: "integer", minimum: 0 },
                exp: { type: "integer" },
                mtype: { type: "integer", enum: [1, 2, 3, 4], description: "OpenRTB 2.6: 1=banner, 2=video, 3=audio, 4=native" },
                dur: { type: "integer", minimum: 0, description: "OpenRTB 2.6: Duration in seconds" },
                slotinpod: { type: "integer", description: "OpenRTB 2.6: Target slot position" },
                ext: { type: "object" }
            }
        }
    }
};
