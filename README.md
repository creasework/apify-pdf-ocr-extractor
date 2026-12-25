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

Runs on the Shotmint PDF API, by Creasework. Questions: open an issue on the Issues tab.
