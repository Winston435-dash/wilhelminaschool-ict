# The People's Computer Archive · MCP server

**Read-only, native FastAPI MCP integration for Cyberlab.** A research agent can now query the same bilingual, source-linked data that powers the static website, without scraping HTML or inventing relationships.

Uses [FastAPI's native MCP support](https://fastapi.tiangolo.com/tutorial/mcp/) (`app.mcp()`, introduced in 0.169.0) with FastAPI **0.169.1** and FastMCP **4.2.11**. It provides stateless Streamable HTTP at `/mcp`, plus a small read-only REST interface.

```mermaid
flowchart LR
    Repo["GitHub repository<br/>JSON + Markdown"] --> Pages["GitHub Pages<br/>Human-readable archive"]
    Repo --> Server["FastAPI + FastMCP<br/>read-only local index"]
    Server --> MCP["MCP clients<br/>research agents"]
    Server --> REST["REST API<br/>future interfaces"]
```

## Quick start

From a checkout of this repository, with Python 3.12:

```sh
cd mcp-server
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m uvicorn server:app --host 127.0.0.1 --port 8000
```

- MCP endpoint: `http://127.0.0.1:8000/mcp` (Streamable HTTP, not legacy SSE).
- REST health: [http://127.0.0.1:8000/health](http://127.0.0.1:8000/health).
- REST API documentation: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

In a second terminal, with the same virtual environment active:

```sh
fastmcp list http://127.0.0.1:8000/mcp
fastmcp call http://127.0.0.1:8000/mcp search_people query="Ada Lovelace"
fastmcp call http://127.0.0.1:8000/mcp get_profile record_id=ada-lovelace language=en
fastmcp call http://127.0.0.1:8000/mcp explore_connections record_id=sarah-allen
```

Or connect a client supporting remote Streamable HTTP: configure its server URL as `http://127.0.0.1:8000/mcp`. The specific configuration format depends on the client. A minimal Python example:

```python
import asyncio
from fastmcp import Client

async def main():
    async with Client("http://127.0.0.1:8000/mcp") as client:
        for tool in await client.list_tools():
            print(tool.name)
        result = await client.call_tool(
            "find_organizations",
            {"region": "africa", "community_focus": "women", "limit": 5},
        )
        print(result.data)

asyncio.run(main())
```

## Five research tools

| Tool | Purpose | Example |
|---|---|---|
| `search_people` | Find individuals across both collections, by name, contribution, project or Wikidata ID | `{"query":"Python","limit":10}` |
| `find_organizations` | Filter organizations, collectives and initiatives by public mission, region, topic or documented year | `{"region":"africa","community_focus":"women","limit":5}` |
| `get_profile` | Retrieve a complete bilingual biography or dossier, source footnotes, metadata and public image/profile links | `{"record_id":"joy-buolamwini","language":"nl"}` |
| `explore_connections` | Follow one-hop explicitly documented relationships in either direction, including the citation for each relationship | `{"record_id":"anita-borg"}` |
| `archive_stats` | Counts, filter values, collection breakdown and snapshot fingerprints | `{}` |

All tools are marked read-only and non-destructive in MCP discovery metadata. Results include stable record IDs, links and citation identifiers. Search is deterministic, accent-insensitive and bilingual, ranking matching names above subjects and biography text. Results are paginated (1–50 per call); use `next_offset` to continue. Date filters exclude unknown dates: birth years apply to actual known births, documented years apply to community milestones, not necessarily founding dates. Use `archive_stats` for current region/topic/focus filter values.

The REST equivalents are `GET /api/v1/search`, `GET /api/v1/records/{record_id}` and `GET /api/v1/stats`. These can be used by a future interface; the current website does not need them.

## Source of truth, limitations and safety

The service reads the **three fixed manifests inside the same checkout** once at startup:

- `kennisbank/person-index.json` (Dutch person profiles, fields, sources);
- `kennisbank/person-index.en.json` (English counterpart);
- `kennisbank/organisaties/organisaties.json` (bilingual community archive).

No copy of the archive database is added. Every record is indexed with its existing stable ID. A bilingual ID mismatch, duplicate ID or invalid documented relationship fails startup rather than silently dropping data. The server never reads paths supplied by users, executes arbitrary commands, fetches user-supplied URLs, writes GitHub files, or includes private data from elsewhere. A relation is included only when present with a source in the published data. Unlinked named people stay unlinked. Community focus describes public work and organizational mission and must not be interpreted as a person's gender or sexuality. Sources are returned as published, not re-verified on each request. For portrait-atlas records the Markdown link is the Dutch canonical note; English text and citations are accessible through the English profile or MCP response. Community Markdown is available in both languages.

This is an in-memory index, not a vector database or semantic model. The MCP server does not itself run an LLM. Clients decide how to use the tools. Update the checkout and restart the service after new archive batches; `archive_stats` exposes hashes of the actual loaded files. Do not mix records from different checkout revisions.

### Running on a VPS

GitHub Pages only serves static files; it cannot run Python. Keep the existing website unchanged. The example binds the MCP service to loopback by default. To use it remotely without exposing an unauthenticated service, run it on a trusted host and use SSH port forwarding, e.g.:

```sh
ssh -N -L 8000:127.0.0.1:8000 user@your-vps
```

Then configure the local MCP client against `http://127.0.0.1:8000/mcp`. No VPS deployment is performed by this repository change. For an independently hosted HTTPS endpoint, configure a reverse proxy, an explicit allowlist/host settings (FastAPI `FASTAPI_PUBLIC_URL`), authentication and request/rate limits. Native FastAPI MCP requires the **FastMCP auth provider** via `app.mcp(auth=...)`; FastAPI route dependencies do not protect MCP requests. Configure that before publishing an internet-facing endpoint (and protect any REST routes separately). Do not simply bind the development server to the public internet.

## Verification

Run the tests from this directory:

```sh
pip install -r requirements-dev.txt
python -m pytest -q
```

The tests exercise the actual repository datasets and a real Streamable HTTP MCP session against Uvicorn, not just Python function calls. They check all five tools, bilingual citations, search ranking and filtering, pagination, explicit sourced relations, invalid record IDs and bounded input, read-only annotations, REST results and native MCP host/origin protection.

Initial tested snapshot, 28 December 2026: 607 portrait-atlas records + 384 community records = **991** records (735 people, 85 organizations, 106 collectives, 65 initiatives). All 12 tests passed with Python 3.12, FastAPI 0.169.1, FastMCP 4.2.11. Counts are read dynamically from the files at startup.

## Files

- `server.py` — native FastAPI `app.mcp()`, five tools and read-only REST routes.
- `archive.py` — fixed-source read-only loader, deterministic search, normalized results and documented graph.
- `test_archive.py` — dataset and search tests.
- `test_mcp_http.py` — subprocess HTTP/MCP round-trip tests.
- `requirements.txt`, `requirements-dev.txt` — dependencies.
