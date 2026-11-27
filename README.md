# production-projects
Production-grade microservices, AI/ML backends, and full-stack architectures built for scalability and real-world deployment.
--------------------------------------------------------------------------------------------------------------------------------------------

A collection of deployment-ready software architectures, microservices, and full-stack applications. These systems prioritize scalability, optimized data processing, and real-world utility over conceptual prototyping.

## Core Systems

| Projects | Architecture | Tech Stack |
| :--- | :--- | :--- |
| **[KitabKosh](./KitabKosh)** | Multilingual semantic search engine and RAG pipeline for a 19,000-record academic library catalog. Features offline vector inference, idempotent database ingestion, and an interactive discovery UI. | **Backend:** FastAPI, ChromaDB, Llama 3.2, sentence-transformers, Pydantic<br>**Frontend:** React, Vite, Tailwind CSS |

### KitabKosh Preview
![KitabKosh Semantic Search Demo](./KitabKosh/docs/kitabkosh-search-demo.png)

## Engineering Focus
* **Backend Architecture:** Designing asynchronous microservices and strictly validated REST APIs.
* **AI & Search Infrastructure:** Implementing local LLMs, mathematical vector spaces, and multilingual semantic matching.
* **Data Engineering:** Building reliable data ingestion pipelines, handling raw JSON transformations.
