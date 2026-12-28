---
title: "DeepSeek Image Search API now finds images from photos"
date: 2026-12-27T09:38:13+05:30
summary: "DeepSeek added visual search to its developer API, letting apps find existing images from text or example pictures at the same price as text search."
category: tools
image: /images/deepseek-image-search-api-cover-v2.webp
imageAlt: "An example landscape image leads to a set of visually similar pictures."
draft: false
---

DeepSeek added image search to its Search API on December 25, 2026. Developers can now search for images using a text description or an example picture, including an optional crop of that picture. The new function uses DeepSeek's own search engine.

This is a way to find existing pictures on the web, not a model that creates new pictures. The [official change log](https://api-docs.deepseek.com/updates/) says both types of image search cost the same as text search.

*Cover: AI-generated editorial illustration by Jurvix.*

## How does the DeepSeek Image Search API work?

Imagine that you see a chair in a photo of a room and want to find similar chairs. Text search asks you to describe the chair. Image search lets you provide the picture itself.

The Search API offers two separate ways to do that:

- **Text-to-image search:** Enter a description, like a mid-century wooden chair.
- **Image-to-image search:** Send a picture and optionally tell the service what you are looking for, or select just the chair's region.

An API is a way for one piece of software to request information from another. An application can send either search type to the same endpoint and receive structured results.

![A text description or cropped image flows into the search engine, which returns matching images and their sources.](/images/deepseek-image-search-api-guide.svg)

*Diagram by Jurvix, based on the official DeepSeek Search API guide.*

## What does an image search return?

Results can include a picture, a description, a page title, a page link and information that helps rank results. The [developer guide](https://api-docs.deepseek.com/guides/search/) allows between 1 and 50 results per request, with 10 as the default.

For an image query, you can give a web address or encode image data directly into the request. JPEG, PNG, WebP and the first frame of GIF are supported, with a maximum image size of 32 MiB. Results contain temporary image and thumbnail links that expire after seven days.

If you were building a visual product finder, you could keep links to the original source pages and refresh expired image results. The API does not promise that an original image link will always be reachable, and a search result is not permission to reuse someone else's photograph.

## How much does it cost?

DeepSeek's [official pricing page](https://api-docs.deepseek.com/quick_start/pricing/) lists **$0.75 per 1,000 successful requests** for direct text and image searches. A direct request is charged when it succeeds and returns at least one result. Failed requests and empty results are not charged.

Retrieving more results within the allowed limit does not change the price per request.

When a model itself uses DeepSeek's server-side search tools, the search has no separate charge, but the model's token usage is still billed. A token is a small piece of information that a language model processes.

## What happens when the catalogue needs a second pass?

<figure class="section-figure">
  <img src="/images/deepseek-image-search-api-explainer-v2.svg" alt="At the stated direct search rate, two thousand successful queries for two thousand products cost 1.50 dollars; four thousand successful queries from two angles cost 3 dollars." width="960" height="500" loading="lazy" decoding="async">
  <figcaption>Illustrative search billing using the direct rate; failed and empty requests are not charged. - Jurvix illustration.</figcaption>
</figure>

You can build visual search into a research tool, catalogue or educational app instead of sending users away to a separate service. Use images you have permission to share and check the provider's terms before sending personal photographs or retaining results.

DeepSeek does not provide a public result-quality comparison in this announcement. Jurvix has not tested the service, so it is too early to say how it performs against other image search providers.

A catalogue that makes one successful search for each of 2,000 products would pay $1.50 at the direct rate. If each product needs a second successful query from another angle, the search bill doubles to $3.00. Returning two pictures from a single query is a different operation from submitting that query twice.

## Sources

- [DeepSeek December 25 change log](https://api-docs.deepseek.com/updates/)
- [DeepSeek Web Search guide](https://api-docs.deepseek.com/guides/search/)
- [DeepSeek Search API reference](https://api-docs.deepseek.com/api/search/)
- [DeepSeek pricing and billing](https://api-docs.deepseek.com/quick_start/pricing/)
