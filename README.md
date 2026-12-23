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
Direct plans (`FOUNDING20` -20% × 3 mo · 2 months free on annual): **Starter €12/mo** *(reg. €15, `3k` cr)* · **Pro €31.20/mo** *(reg. €39, `15k` cr, ProofVault RFC 3161 12-mo archives & 30 schedules)* · **Agency €103.20/mo** *(reg. €129, `75k` cr, 36-mo retention & 200 schedules)* · One-off jobs from €3.
Start directly: [Starter (€12/mo)](https://shotmint.creasework.com/pricing?ref=apify) · [Pro (€31.20/mo)](https://shotmint.creasework.com/pricing?ref=apify) · [All plans & docs](https://shotmint.creasework.com/pricing?ref=apify)
Features: [Snapshot Watch](https://shotmint.creasework.com/snapshot-watch) · [ProofVault Compliance](https://shotmint.creasework.com/compliance-archive) · [51-Tool OAuth 2.1 MCP](https://shotmint.creasework.com/mcp-server) · Support: `hello@creasework.com`

---

## Creasework B2B Suite & Founding Rate

- **Shotmint Direct (20% off first 3 months auto-applied at checkout via `FOUNDING20`):** [shotmint.creasework.com/pricing](https://shotmint.creasework.com/pricing?ref=apify)
- **6 Sibling Live B2B APIs:** [DocParse](https://docparse.creasework.com/pricing?ref=apify) (Invoice OCR / FEC) · [VatProof](https://vatproof.creasework.com/pricing?ref=apify) (EU VAT / SIRET / Factur-X) · [LeadLens](https://leadlens.creasework.com/pricing?ref=apify) (B2B Enrichment) · [GeoPulse](https://geopulse.creasework.com/pricing?ref=apify) (AI-SEO / `llms.txt`) · [ShipCheck](https://shipcheck.creasework.com/pricing?ref=apify) (Site Audit / CI) · [RegWatch](https://regwatch.creasework.com/pricing?ref=apify) (Pricing / ToS Diff)
- **All-Access Agency Pass (€199/mo · all 7 APIs / 83 MCP tools):** [creasework.com/#agency-pass](https://creasework.com/#agency-pass)
- **RapidAPI Marketplace (8 Public APIs):** [rapidapi.com/team/creasework-creasework-default](https://rapidapi.com/team/creasework-creasework-default)
