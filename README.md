# PDF Text, Metadata & Tesseract OCR Extractor (50 MB)

Turn any batch of **native or scanned PDFs (up to 50 MB each)** into clean, RAG-ready text and metadata in one Apify run — with automatic **Tesseract OCR** support for scanned invoices, receipts, contracts, and government forms.

## Key Features
- **Large PDFs supported:** Up to **50 MB** per document
- **Native + Scanned PDFs:** Fast native text-layer extraction with automatic **Tesseract OCR** fallback
- **Multi-language OCR:** Pass `eng`, `fra`, `deu`, `spa`, or combinations like `eng+fra`
- **Batch ready:** Process dozens of PDF URLs in one dataset for n8n, Make, LangChain, or vector databases

## Example Input
```json
{
  "pdfUrls": ["https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"],
  "ocr": true,
  "lang": "eng"
}
```

Powered by [Shotmint PDF Toolkit API](https://shotmint.creasework.com/pdf-toolkit-api).

---

## Save on Recurring Volume — Direct Shotmint Plans (Creasework)

Need all **51 web, PDF, OCR, QA, brand-kit & archive tools**, scheduled snapshots, or **OAuth 2.1 MCP** without Apify compute overhead?
Direct plans (2 months free on annual): **Starter €15/mo** (`3k` cr) · **Pro €39/mo** (`15k` cr, ProofVault RFC 3161 12-mo archives & 30 schedules) · **Agency €129/mo** (`75k` cr, 36-mo retention & 200 schedules).
Start directly: [Starter (€15/mo)](https://shotmint.creasework.com/buy/instant?pack=starter_monthly&ref=apify) · [Pro (€39/mo)](https://shotmint.creasework.com/buy/instant?pack=pro_monthly&ref=apify) · [All plans & docs](https://shotmint.creasework.com/pricing)
Features: [Snapshot Watch](https://shotmint.creasework.com/snapshot-watch) · [ProofVault Compliance](https://shotmint.creasework.com/compliance-archive) · [51-Tool OAuth 2.1 MCP](https://shotmint.creasework.com/mcp-server) · Support: `hello@creasework.com`
