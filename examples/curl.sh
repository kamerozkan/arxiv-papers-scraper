#!/usr/bin/env bash
# Run arxiv-papers-scraper synchronously and get the dataset items back. Needs APIFY_TOKEN.
curl -s -X POST "https://api.apify.com/v2/acts/kamerozkan~arxiv-papers-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"queries": ["large language model agents"], "sortBy": "submittedDate", "sortOrder": "descending", "maxResults": 10, "includeBibtex": true, "includeCodeLinks": true}'
