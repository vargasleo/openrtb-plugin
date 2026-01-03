# OpenRTB Plugin

Plugin para Claude Code especializado em OpenRTB (Open Real-Time Bidding).

## Overview

Este plugin transforma o Claude em um especialista em OpenRTB, capaz de:
- Validar bid requests e responses
- Gerar payloads a partir de linguagem natural
- Explicar campos, objetos e edge cases
- Auxiliar na conversão entre versões (2.5 → 2.6 → 3.0)

## Estrutura

```
openrtb-plugin/
├── .claude-plugin/plugin.json  # Plugin manifest
├── commands/                    # Slash commands
│   ├── openrtb-validate.md     # /openrtb-validate
│   └── openrtb-generate.md     # /openrtb-generate
├── agents/
│   └── openrtb-expert.md       # Subagent especializado
├── skills/
│   └── openrtb/SKILL.md        # Skill principal
├── reference/                   # Documentação de referência
│   └── openrtb-2.6-quick-ref.md
└── examples/                    # Exemplos de payloads
    ├── bid-request-display.json
    ├── bid-request-video.json
    ├── bid-request-ctv-pod.json
    └── bid-response.json
```

## Uso

```bash
# Validar um payload
/openrtb-validate @path/to/request.json

# Gerar um bid request
/openrtb-generate "banner 300x250 com GDPR consent"

# Usar o agente especializado
> Use the openrtb-expert agent to explain ad pods in CTV
```

## Referências Oficiais

- **Spec 2.6**: https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md
- **Spec 2.5 (PDF)**: https://www.iab.com/wp-content/uploads/2016/03/OpenRTB-API-Specification-Version-2-5-FINAL.pdf
- **AdCOM 1.0**: https://github.com/InteractiveAdvertisingBureau/AdCOM
- **IAB Tech Lab**: https://iabtechlab.com/

## Versão Alvo

OpenRTB 2.6 (com suporte retroativo a 2.5)
