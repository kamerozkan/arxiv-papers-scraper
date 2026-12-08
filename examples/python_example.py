"""Run arxiv-papers-scraper on Apify and print the results. pip install apify-client"""
import os

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run_input = {'queries': ['large language model agents'],
 'sortBy': 'submittedDate',
 'sortOrder': 'descending',
 'maxResults': 10,
 'includeBibtex': True,
 'includeCodeLinks': True}
run = client.actor("kamerozkan/arxiv-papers-scraper").call(run_input=run_input)
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
