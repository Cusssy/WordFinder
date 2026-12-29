![WordFinder](https://src.cusssy.com/img/WordFinderBanner.png)

WordFinder is a search engine for spoken content in Twitch clips. It combines automatic speech recognition with hybrid search to help users find clips based on what was said, even when the exact wording differs.

[Visit WordFinder](https://wordfinder.cusssy.com/)

## Demo

![WordFinder search demo](https://src.cusssy.com/img/wordfinder_demo.png)

## Features

- **Hybrid search:** Combine semantic similarity and text matching to find relevant clips, including when a query differs from the original wording.
- **Text search API:** Access traditional text-based search through a separate API endpoint.
- **Streamer filtering:** Narrow search results to specific streamers.
- **Relevance ranking:** Merge semantic and text search results using Reciprocal Rank Fusion (RRF).
- **Direct clip access:** Watch the original clips on Twitch.
- **Statistics:** Explore the collected clips and transcription progress.

## WordFinder in numbers

| Metric | Records |
| :--- | ---: |
| Discovered clips | 1,769,463 |
| Transcriptions | 1,112,595 |

*Database snapshot, December 2026.*

A discovered clip is a metadata record collected from Twitch, while a transcription is a record containing text generated from a clip's audio. Clip discovery and transcription are separate processes, so not every discovered clip has been transcribed yet.

WordFinder stores clip metadata and text transcriptions. It does not host or permanently store the original video files; users can watch the clips directly on Twitch.

## How it works

WordFinder collects clip metadata through the Twitch API and processes audio using Whisper to generate text transcriptions. Clip discovery and transcription are independent stages, with progress tracked separately for each streamer and transcription tasks distributed among multiple workers.

Transcriptions are converted into embeddings and indexed in Qdrant, which also maintains a text index for hybrid search.

This repository currently contains the web application and its search API. The clip collection and distributed transcription pipeline are not part of the public source code yet.

### Search architecture

The frontend uses hybrid search by default. When a user enters a query, the backend generates a 384-dimensional embedding using `all-MiniLM-L6-v2`. Qdrant retrieves candidates using both vector similarity and its text index, then combines the two ranked result lists using Reciprocal Rank Fusion (RRF).

Qdrant returns the necessary information directly from its payload, so hybrid searches do not require additional queries to MongoDB. Traditional text search through MongoDB remains available through a separate backend endpoint.

```mermaid
flowchart TD
    A[Vue.js frontend] -->|Search query| B[Express REST API]
    B -->|Generate embedding| C[MiniLM embedding model]
    subgraph Q[Qdrant]
        D[Vector search]
        E[Text search]
        F[Reciprocal Rank Fusion]
        D --> F
        E --> F
    end
    C -->|Query embedding| D
    B -->|Query text| E
    F -->|Ranked results and payloads| B
    B -->|Search results| A
    G[Text search API client] -->|Traditional text search| B
    B -->|Traditional search endpoint| H[(MongoDB)]
    H -->|Text results| B
```

## Technology stack

| Technology | Purpose and motivation |
| :--- | :--- |
| **Vue.js 3** | Chosen for its simplicity, component-based architecture and my previous experience with the framework. |
| **Node.js & Express** | A lightweight and approachable foundation for building the REST API in JavaScript. |
| **MongoDB** | Stores clip metadata and transcriptions. Chosen based on my previous experience with the database. |
| **Qdrant** | Introduced to explore semantic search using vector embeddings, later combined with text retrieval and RRF. |
| **all-MiniLM-L6-v2** | A lightweight embedding model that can run directly within the backend without relying on an external embedding API. |
| **Transformers.js** | Runs the embedding model within the Node.js environment. |
| **Whisper** | Used for automatic speech recognition in the separate transcription pipeline. |

## Repository structure

```text
WordFinder/
├── backend/       # REST API and database integrations
├── frontend/      # Vue.js web application
├── .gitignore
├── LICENSE
└── README.md
```

## Local development

### Prerequisites

- Node.js and npm
- MongoDB
- Qdrant
- A compatible dataset and vector collection

The production database and dataset are not included in this repository. A local instance requires compatible database contents and configuration to return meaningful search results.

### Backend

```bash
cd backend
npm ci
cp .env.example .env
```

Configure the MongoDB and Qdrant connections in `.env`, along with the allowed CORS origins, then start the backend:

```bash
node index.js
```

### Frontend

Open a separate terminal from the repository root:

```bash
cd frontend
npm ci
cp .env.example .env
```

Configure the frontend environment variables to point to your running backend, then start the development server:

```bash
npm run dev
```

## Project history

WordFinder started in 2023 as a personal project. I had a large collection of gameplay recordings with friends and wanted a way to find specific moments by searching for things we had said.

The first version was built entirely in Python using Flask. I also experimented with a Discord bot that allowed my friends and me to search through transcriptions directly from Discord.

During an Erasmus experience in 2023, I began adapting WordFinder to Twitch. My initial idea was to process entire streams, but Twitch's limited VOD retention led me to focus on clips instead. At the time, my limited experience with the Twitch API and data processing made the implementation difficult to maintain, so I eventually put the project on hold.

In 2024, during my first year studying Web Application Development, I returned to the project with more experience and a new technology stack based on Vue.js and Express.

I redesigned the clip collection process around daily time windows, improved progress tracking and API rate limit management, and established the foundations of what WordFinder is today.

The project has since evolved from traditional text search to semantic search and, more recently, to hybrid search backed by a dedicated vector database.

## Roadmap

- [ ] Improve hybrid search relevance and evaluate alternative embedding models.
- [ ] Build a search benchmark to measure relevance and response latency.
- [ ] Detect and group duplicate or overlapping clips.
- [ ] Redesign the user interface and improve search filters and result browsing.
- [ ] Refactor the orchestration service and introduce authenticated worker communication without direct database access.
- [ ] Prepare the clip discovery and transcription components for public release.

## License

The source code is released under the [MIT License](LICENSE). Third-party media and the dataset are not included in this license.

Developed by [Albert Cusidó](https://github.com/Cusssy).
