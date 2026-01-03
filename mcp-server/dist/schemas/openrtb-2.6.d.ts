export declare const bidRequestSchema: {
    $schema: string;
    type: string;
    required: string[];
    properties: {
        id: {
            type: string;
            description: string;
        };
        imp: {
            type: string;
            minItems: number;
            items: {
                $ref: string;
            };
            description: string;
        };
        site: {
            $ref: string;
        };
        app: {
            $ref: string;
        };
        device: {
            $ref: string;
        };
        user: {
            $ref: string;
        };
        test: {
            type: string;
            enum: number[];
            default: number;
        };
        at: {
            type: string;
            enum: number[];
            default: number;
            description: string;
        };
        tmax: {
            type: string;
            minimum: number;
            description: string;
        };
        wseat: {
            type: string;
            items: {
                type: string;
            };
        };
        bseat: {
            type: string;
            items: {
                type: string;
            };
        };
        allimps: {
            type: string;
            enum: number[];
            default: number;
        };
        cur: {
            type: string;
            items: {
                type: string;
            };
            default: string[];
        };
        wlang: {
            type: string;
            items: {
                type: string;
            };
        };
        wlangb: {
            type: string;
            items: {
                type: string;
            };
        };
        bcat: {
            type: string;
            items: {
                type: string;
            };
        };
        cattax: {
            type: string;
            description: string;
        };
        badv: {
            type: string;
            items: {
                type: string;
            };
        };
        bapp: {
            type: string;
            items: {
                type: string;
            };
        };
        source: {
            $ref: string;
        };
        regs: {
            $ref: string;
        };
        ext: {
            type: string;
        };
    };
    definitions: {
        Imp: {
            type: string;
            required: string[];
            properties: {
                id: {
                    type: string;
                };
                metric: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                };
                banner: {
                    $ref: string;
                };
                video: {
                    $ref: string;
                };
                audio: {
                    $ref: string;
                };
                native: {
                    $ref: string;
                };
                pmp: {
                    $ref: string;
                };
                displaymanager: {
                    type: string;
                };
                displaymanagerver: {
                    type: string;
                };
                instl: {
                    type: string;
                    enum: number[];
                    default: number;
                };
                tagid: {
                    type: string;
                };
                bidfloor: {
                    type: string;
                    minimum: number;
                    default: number;
                };
                bidfloorcur: {
                    type: string;
                    default: string;
                };
                clickbrowser: {
                    type: string;
                    enum: number[];
                };
                secure: {
                    type: string;
                    enum: number[];
                };
                iframebuster: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                exp: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        Banner: {
            type: string;
            properties: {
                format: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                };
                w: {
                    type: string;
                    minimum: number;
                };
                h: {
                    type: string;
                    minimum: number;
                };
                wmax: {
                    type: string;
                    minimum: number;
                };
                hmax: {
                    type: string;
                    minimum: number;
                };
                wmin: {
                    type: string;
                    minimum: number;
                };
                hmin: {
                    type: string;
                    minimum: number;
                };
                btype: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                battr: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                pos: {
                    type: string;
                };
                mimes: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                topframe: {
                    type: string;
                    enum: number[];
                };
                expdir: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                api: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                id: {
                    type: string;
                };
                vcm: {
                    type: string;
                    enum: number[];
                };
                ext: {
                    type: string;
                };
            };
        };
        Video: {
            type: string;
            required: string[];
            properties: {
                mimes: {
                    type: string;
                    items: {
                        type: string;
                    };
                    minItems: number;
                };
                minduration: {
                    type: string;
                    minimum: number;
                };
                maxduration: {
                    type: string;
                    minimum: number;
                };
                startdelay: {
                    type: string;
                };
                maxseq: {
                    type: string;
                    minimum: number;
                    description: string;
                };
                poddur: {
                    type: string;
                    minimum: number;
                    description: string;
                };
                protocols: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                protocol: {
                    type: string;
                };
                w: {
                    type: string;
                    minimum: number;
                };
                h: {
                    type: string;
                    minimum: number;
                };
                podid: {
                    type: string;
                    description: string;
                };
                podseq: {
                    type: string;
                    enum: number[];
                    description: string;
                };
                rqddurs: {
                    type: string;
                    items: {
                        type: string;
                    };
                    description: string;
                };
                slotinpod: {
                    type: string;
                    enum: number[];
                    description: string;
                };
                mincpmpersec: {
                    type: string;
                    minimum: number;
                    description: string;
                };
                placement: {
                    type: string;
                };
                plcmt: {
                    type: string;
                };
                linearity: {
                    type: string;
                    enum: number[];
                };
                skip: {
                    type: string;
                    enum: number[];
                };
                skipmin: {
                    type: string;
                    minimum: number;
                    default: number;
                };
                skipafter: {
                    type: string;
                    minimum: number;
                    default: number;
                };
                sequence: {
                    type: string;
                };
                battr: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                maxextended: {
                    type: string;
                };
                minbitrate: {
                    type: string;
                    minimum: number;
                };
                maxbitrate: {
                    type: string;
                    minimum: number;
                };
                boxingallowed: {
                    type: string;
                    enum: number[];
                    default: number;
                };
                playbackmethod: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                playbackend: {
                    type: string;
                };
                delivery: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                pos: {
                    type: string;
                };
                companionad: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                };
                api: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                companiontype: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                ext: {
                    type: string;
                };
            };
        };
        Audio: {
            type: string;
            required: string[];
            properties: {
                mimes: {
                    type: string;
                    items: {
                        type: string;
                    };
                    minItems: number;
                };
                minduration: {
                    type: string;
                    minimum: number;
                };
                maxduration: {
                    type: string;
                    minimum: number;
                };
                protocols: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                startdelay: {
                    type: string;
                };
                sequence: {
                    type: string;
                };
                battr: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                maxextended: {
                    type: string;
                };
                minbitrate: {
                    type: string;
                    minimum: number;
                };
                maxbitrate: {
                    type: string;
                    minimum: number;
                };
                delivery: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                companionad: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                };
                api: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                companiontype: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                maxseq: {
                    type: string;
                };
                feed: {
                    type: string;
                };
                stitched: {
                    type: string;
                    enum: number[];
                };
                nvol: {
                    type: string;
                };
                poddur: {
                    type: string;
                    minimum: number;
                };
                rqddurs: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                podid: {
                    type: string;
                };
                podseq: {
                    type: string;
                };
                slotinpod: {
                    type: string;
                };
                mincpmpersec: {
                    type: string;
                    minimum: number;
                };
                ext: {
                    type: string;
                };
            };
        };
        Native: {
            type: string;
            required: string[];
            properties: {
                request: {
                    type: string;
                };
                ver: {
                    type: string;
                };
                api: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                battr: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                ext: {
                    type: string;
                };
            };
        };
        Format: {
            type: string;
            properties: {
                w: {
                    type: string;
                    minimum: number;
                };
                h: {
                    type: string;
                    minimum: number;
                };
                wratio: {
                    type: string;
                    minimum: number;
                };
                hratio: {
                    type: string;
                    minimum: number;
                };
                wmin: {
                    type: string;
                    minimum: number;
                };
                ext: {
                    type: string;
                };
            };
        };
        Metric: {
            type: string;
            required: string[];
            properties: {
                type: {
                    type: string;
                };
                value: {
                    type: string;
                };
                vendor: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        Pmp: {
            type: string;
            properties: {
                private_auction: {
                    type: string;
                    enum: number[];
                    default: number;
                };
                deals: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                };
                ext: {
                    type: string;
                };
            };
        };
        Deal: {
            type: string;
            required: string[];
            properties: {
                id: {
                    type: string;
                };
                bidfloor: {
                    type: string;
                    minimum: number;
                    default: number;
                };
                bidfloorcur: {
                    type: string;
                    default: string;
                };
                at: {
                    type: string;
                };
                wseat: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                wadomain: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                ext: {
                    type: string;
                };
            };
        };
        Site: {
            type: string;
            properties: {
                id: {
                    type: string;
                };
                name: {
                    type: string;
                };
                domain: {
                    type: string;
                };
                cat: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                sectioncat: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                pagecat: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                page: {
                    type: string;
                };
                ref: {
                    type: string;
                };
                search: {
                    type: string;
                };
                mobile: {
                    type: string;
                    enum: number[];
                };
                privacypolicy: {
                    type: string;
                    enum: number[];
                };
                publisher: {
                    $ref: string;
                };
                content: {
                    $ref: string;
                };
                keywords: {
                    type: string;
                };
                cattax: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        App: {
            type: string;
            properties: {
                id: {
                    type: string;
                };
                name: {
                    type: string;
                };
                bundle: {
                    type: string;
                };
                domain: {
                    type: string;
                };
                storeurl: {
                    type: string;
                };
                cat: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                sectioncat: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                pagecat: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                ver: {
                    type: string;
                };
                privacypolicy: {
                    type: string;
                    enum: number[];
                };
                paid: {
                    type: string;
                    enum: number[];
                };
                publisher: {
                    $ref: string;
                };
                content: {
                    $ref: string;
                };
                keywords: {
                    type: string;
                };
                cattax: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        Publisher: {
            type: string;
            properties: {
                id: {
                    type: string;
                };
                name: {
                    type: string;
                };
                cat: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                cattax: {
                    type: string;
                };
                domain: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        Content: {
            type: string;
            properties: {
                id: {
                    type: string;
                };
                episode: {
                    type: string;
                };
                title: {
                    type: string;
                };
                series: {
                    type: string;
                };
                season: {
                    type: string;
                };
                artist: {
                    type: string;
                };
                genre: {
                    type: string;
                };
                album: {
                    type: string;
                };
                isrc: {
                    type: string;
                };
                producer: {
                    $ref: string;
                };
                url: {
                    type: string;
                };
                cat: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                prodq: {
                    type: string;
                };
                videoquality: {
                    type: string;
                };
                context: {
                    type: string;
                };
                contentrating: {
                    type: string;
                };
                userrating: {
                    type: string;
                };
                qagmediarating: {
                    type: string;
                };
                keywords: {
                    type: string;
                };
                livestream: {
                    type: string;
                    enum: number[];
                };
                sourcerelationship: {
                    type: string;
                    enum: number[];
                };
                len: {
                    type: string;
                };
                language: {
                    type: string;
                };
                langb: {
                    type: string;
                };
                embeddable: {
                    type: string;
                    enum: number[];
                };
                data: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                };
                network: {
                    $ref: string;
                    description: string;
                };
                channel: {
                    $ref: string;
                    description: string;
                };
                cattax: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        Network: {
            type: string;
            description: string;
            properties: {
                id: {
                    type: string;
                };
                name: {
                    type: string;
                };
                domain: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        Channel: {
            type: string;
            description: string;
            properties: {
                id: {
                    type: string;
                };
                name: {
                    type: string;
                };
                domain: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        Producer: {
            type: string;
            properties: {
                id: {
                    type: string;
                };
                name: {
                    type: string;
                };
                cat: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                cattax: {
                    type: string;
                };
                domain: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        Device: {
            type: string;
            properties: {
                ua: {
                    type: string;
                };
                sua: {
                    $ref: string;
                    description: string;
                };
                geo: {
                    $ref: string;
                };
                dnt: {
                    type: string;
                    enum: number[];
                };
                lmt: {
                    type: string;
                    enum: number[];
                };
                ip: {
                    type: string;
                };
                ipv6: {
                    type: string;
                };
                devicetype: {
                    type: string;
                };
                make: {
                    type: string;
                };
                model: {
                    type: string;
                };
                os: {
                    type: string;
                };
                osv: {
                    type: string;
                };
                hwv: {
                    type: string;
                };
                h: {
                    type: string;
                    minimum: number;
                };
                w: {
                    type: string;
                    minimum: number;
                };
                ppi: {
                    type: string;
                    minimum: number;
                };
                pxratio: {
                    type: string;
                };
                js: {
                    type: string;
                    enum: number[];
                };
                geofetch: {
                    type: string;
                    enum: number[];
                };
                flashver: {
                    type: string;
                };
                language: {
                    type: string;
                };
                langb: {
                    type: string;
                };
                carrier: {
                    type: string;
                };
                mccmnc: {
                    type: string;
                };
                connectiontype: {
                    type: string;
                };
                ifa: {
                    type: string;
                };
                didsha1: {
                    type: string;
                };
                didmd5: {
                    type: string;
                };
                dpidsha1: {
                    type: string;
                };
                dpidmd5: {
                    type: string;
                };
                macsha1: {
                    type: string;
                };
                macmd5: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        UserAgent: {
            type: string;
            description: string;
            properties: {
                browsers: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                };
                platform: {
                    $ref: string;
                };
                mobile: {
                    type: string;
                    enum: number[];
                };
                architecture: {
                    type: string;
                };
                bitness: {
                    type: string;
                };
                model: {
                    type: string;
                };
                source: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        BrandVersion: {
            type: string;
            properties: {
                brand: {
                    type: string;
                };
                version: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                ext: {
                    type: string;
                };
            };
        };
        Geo: {
            type: string;
            properties: {
                lat: {
                    type: string;
                    minimum: number;
                    maximum: number;
                };
                lon: {
                    type: string;
                    minimum: number;
                    maximum: number;
                };
                type: {
                    type: string;
                };
                accuracy: {
                    type: string;
                };
                lastfix: {
                    type: string;
                };
                ipservice: {
                    type: string;
                };
                country: {
                    type: string;
                };
                region: {
                    type: string;
                };
                regionfips104: {
                    type: string;
                };
                metro: {
                    type: string;
                };
                city: {
                    type: string;
                };
                zip: {
                    type: string;
                };
                utcoffset: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        User: {
            type: string;
            properties: {
                id: {
                    type: string;
                };
                buyeruid: {
                    type: string;
                };
                yob: {
                    type: string;
                };
                gender: {
                    type: string;
                    enum: string[];
                };
                keywords: {
                    type: string;
                };
                customdata: {
                    type: string;
                };
                geo: {
                    $ref: string;
                };
                data: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                };
                consent: {
                    type: string;
                };
                eids: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                };
                ext: {
                    type: string;
                };
            };
        };
        Eid: {
            type: string;
            properties: {
                source: {
                    type: string;
                };
                uids: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                };
                ext: {
                    type: string;
                };
            };
        };
        Uid: {
            type: string;
            properties: {
                id: {
                    type: string;
                };
                atype: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        Data: {
            type: string;
            properties: {
                id: {
                    type: string;
                };
                name: {
                    type: string;
                };
                segment: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                };
                ext: {
                    type: string;
                };
            };
        };
        Segment: {
            type: string;
            properties: {
                id: {
                    type: string;
                };
                name: {
                    type: string;
                };
                value: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        Regs: {
            type: string;
            properties: {
                coppa: {
                    type: string;
                    enum: number[];
                };
                gdpr: {
                    type: string;
                    enum: number[];
                };
                us_privacy: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        Source: {
            type: string;
            properties: {
                fd: {
                    type: string;
                    enum: number[];
                };
                tid: {
                    type: string;
                };
                pchain: {
                    type: string;
                };
                schain: {
                    $ref: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        SupplyChain: {
            type: string;
            required: string[];
            properties: {
                complete: {
                    type: string;
                    enum: number[];
                };
                nodes: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                };
                ver: {
                    type: string;
                };
                ext: {
                    type: string;
                };
            };
        };
        SupplyChainNode: {
            type: string;
            required: string[];
            properties: {
                asi: {
                    type: string;
                };
                sid: {
                    type: string;
                };
                rid: {
                    type: string;
                };
                name: {
                    type: string;
                };
                domain: {
                    type: string;
                };
                hp: {
                    type: string;
                    enum: number[];
                };
                ext: {
                    type: string;
                };
            };
        };
    };
};
export declare const bidResponseSchema: {
    $schema: string;
    type: string;
    required: string[];
    properties: {
        id: {
            type: string;
            description: string;
        };
        seatbid: {
            type: string;
            items: {
                $ref: string;
            };
            description: string;
        };
        bidid: {
            type: string;
        };
        cur: {
            type: string;
            default: string;
        };
        customdata: {
            type: string;
        };
        nbr: {
            type: string;
            description: string;
        };
        ext: {
            type: string;
        };
    };
    definitions: {
        SeatBid: {
            type: string;
            required: string[];
            properties: {
                bid: {
                    type: string;
                    items: {
                        $ref: string;
                    };
                    minItems: number;
                };
                seat: {
                    type: string;
                };
                group: {
                    type: string;
                    enum: number[];
                    default: number;
                };
                ext: {
                    type: string;
                };
            };
        };
        Bid: {
            type: string;
            required: string[];
            properties: {
                id: {
                    type: string;
                };
                impid: {
                    type: string;
                };
                price: {
                    type: string;
                    minimum: number;
                };
                nurl: {
                    type: string;
                };
                burl: {
                    type: string;
                };
                lurl: {
                    type: string;
                };
                adm: {
                    type: string;
                };
                adid: {
                    type: string;
                };
                adomain: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                bundle: {
                    type: string;
                };
                iurl: {
                    type: string;
                };
                cid: {
                    type: string;
                };
                crid: {
                    type: string;
                };
                tactic: {
                    type: string;
                };
                cat: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                cattax: {
                    type: string;
                };
                attr: {
                    type: string;
                    items: {
                        type: string;
                    };
                };
                api: {
                    type: string;
                };
                protocol: {
                    type: string;
                };
                qagmediarating: {
                    type: string;
                };
                language: {
                    type: string;
                };
                langb: {
                    type: string;
                };
                dealid: {
                    type: string;
                };
                w: {
                    type: string;
                    minimum: number;
                };
                h: {
                    type: string;
                    minimum: number;
                };
                wratio: {
                    type: string;
                    minimum: number;
                };
                hratio: {
                    type: string;
                    minimum: number;
                };
                exp: {
                    type: string;
                };
                mtype: {
                    type: string;
                    enum: number[];
                    description: string;
                };
                dur: {
                    type: string;
                    minimum: number;
                    description: string;
                };
                slotinpod: {
                    type: string;
                    description: string;
                };
                ext: {
                    type: string;
                };
            };
        };
    };
};
