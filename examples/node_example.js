// Run arxiv-papers-scraper on Apify and print the results. npm install apify-client
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = {
  "queries": [
    "large language model agents"
  ],
  "sortBy": "submittedDate",
  "sortOrder": "descending",
  "maxResults": 10,
  "includeBibtex": true,
  "includeCodeLinks": true
};
const run = await client.actor('kamerozkan/arxiv-papers-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
