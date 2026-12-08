# arXiv Papers Scraper - Search, Metadata, BibTeX and PDF

Search arXiv.org research papers by keyword, category, author, or arXiv ID. Extract titles, abstracts, authors, BibTeX, DOI, and PDF links for AI, MCP, and n8n.

**[Run it on Apify Store](https://apify.com/kamerozkan/arxiv-papers-scraper)**: no servers, no proxies to manage, results as JSON, CSV or Excel, or straight into your app through the API.

## Why use it

- Runs in the cloud on [Apify](https://apify.com/kamerozkan/arxiv-papers-scraper); start it from the browser, the API, a schedule, or tools like Make, n8n and Zapier.
- Pay only for results. The current price and plan discounts are always on the [Store page](https://apify.com/kamerozkan/arxiv-papers-scraper).
- Cap the cost of any run with the maximum cost per run setting.

## Quick start

1. Open the [Actor page](https://apify.com/kamerozkan/arxiv-papers-scraper) and click **Try for free**.
2. Paste an input like the one below and click **Start**.
3. Download the dataset or read it over the API.

```json
{
  "queries": [
    "large language model agents"
  ],
  "sortBy": "submittedDate",
  "sortOrder": "descending",
  "maxResults": 10,
  "includeBibtex": true,
  "includeCodeLinks": true
}
```

## Use it from code

Python ([examples/python_example.py](examples/python_example.py)), Node.js ([examples/node_example.js](examples/node_example.js)) and cURL ([examples/curl.sh](examples/curl.sh)) examples are in the `examples` folder. All of them need an [Apify API token](https://console.apify.com/settings/integrations).

## Use in n8n & Make

- **n8n:** Import [integrations/n8n-workflow.json](integrations/n8n-workflow.json) directly into your n8n workspace, set your `APIFY_TOKEN` environment variable (or Bearer token header), and click **Execute Workflow**.
- **Make / Zapier:** Call the Apify **Run an Actor** module with Actor ID `kamerozkan/arxiv-papers-scraper` and the JSON input above, or POST to `https://api.apify.com/v2/acts/kamerozkan~arxiv-papers-scraper/run-sync-get-dataset-items`.

## Use with AI Agents (Apify MCP)

This Actor works with Claude Desktop, Cursor, Windsurf and any MCP-compatible AI agent through the official [Apify MCP Server](https://mcp.apify.com). Copy [integrations/mcp-config.json](integrations/mcp-config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN` with your token.

## Sample output

Real rows from a recent run, with any contact details masked. Full sample: [sample-output.json](sample-output.json).

```json
[
  {
    "arxivId": "2612.11716",
    "arxivIdVersioned": "2612.11716v1",
    "version": 1,
    "title": "EVATalk: Accurate and Diverse Speech-driven 3D Facial Animation Synthesis with Empirical Variational Autoencoders",
    "abstract": "Speech-driven 3D facial animation is a one-to-many problem. Speech largely determines the lip motion, whereas upper-face expressions and head pose vary freely. Deterministic methods cannot model this one-to-many mapping. Generative methods can, but they trade lip accuracy against sample diversity, and latency against animation quality. We propose EVATalk, which builds on the Empirical Variational Autoencoder (EVA) and samples continuous motion latents autoregressively from a learned, audio-conditioned prior. We find that a subset of our latents is largely specific to head, upper-face, or lip motion. Sampling these groups at their own temperatures, which we call latent-informed sampling, increases diversity without compromising lip accuracy. Experiments show that EVATalk reduces lip vertex error by 20% over DiffPoseTalk at similar diversity, and by 4% over ARTalk while generating 1.8$\\times$ the expression diversity and 2.7$\\times$ the head-pose diversity. Our streaming variant, EVATalk-RT, reduces latency 12$\\times$ relative to ARTalk at the cost of 5% higher lip vertex error.",
    "authors": [
      "Ananta R. Bhattarai",
      "Helge Rhodin",
      "Vladislav Golyanik",
      "Kaede Shiohara"
    ],
    "firstAuthor": "Ananta R. Bhattarai",
    "authorCount": 4,
    "primaryCategory": "cs.CV",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.LG"
    ],
    "publishedAt": "2026-12-07T18:59:56Z",
    "updatedAt": "2026-12-07T18:59:56Z",
    "publishedDate": "2026-12-07",
    "doi": "10.48550/arXiv.2612.11716",
    "journalRef": null,
    "comment": "Project page: https://anantarb.github.io/evatalk",
    "absUrl": "https://arxiv.org/abs/2612.11716v1",
    "pdfUrl": "https://arxiv.org/pdf/2612.11716v1.pdf",
    "htmlUrl": "https://arxiv.org/html/2612.11716v1",
    "query": "cs.AI, cs.CL",
    "codeUrls": [],
    "bibtex": "@misc{bhattarai2026_261211716,\n  title = {EVATalk: Accurate and Diverse Speech-driven 3D Facial Animation Synthesis with Empirical Variational Autoencoders},\n  author = {Ananta R. Bhattarai and Helge Rhodin and Vladislav Golyanik and Kaede Shiohara},\n  year = {2026},\n  eprint = {2612.11716},\n  archivePrefix = {arXiv},\n  primaryClass = {cs.CV},\n  doi = {10.48550/arXiv.2612.11716},\n  url = {https://arxiv.org/abs/2612.11716v1},\n}"
  }
]
```

## Support

Found a problem or need a field? Open an issue on the [Actor's Issues tab](https://apify.com/kamerozkan/arxiv-papers-scraper/issues) and include your run link.

---
This repository holds usage examples and sample data. The Actor itself runs on Apify.
