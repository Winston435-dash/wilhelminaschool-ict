"""Real Streamable HTTP integration: launch Uvicorn, connect an MCP client."""
import asyncio
import socket
import subprocess
import sys
import time
from pathlib import Path

import httpx
import httpx2
import pytest
from fastmcp import Client
from fastmcp.client.transports import StreamableHttpTransport

HERE = Path(__file__).resolve().parent

def local_get(url, **kwargs):
    assert url.startswith("http://127.0.0.1:")
    with httpx.Client(trust_env=False) as client:
        return client.get(url, **kwargs)

def local_post(url, **kwargs):
    assert url.startswith("http://127.0.0.1:")
    with httpx.Client(trust_env=False) as client:
        return client.post(url, **kwargs)

@pytest.fixture(scope="module")
def endpoint():
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    url = f"http://127.0.0.1:{port}"
    proc = subprocess.Popen([sys.executable, "-m", "uvicorn", "server:app",
                             "--host", "127.0.0.1", "--port", str(port),
                             "--log-level", "warning"], cwd=HERE)
    try:
        for _ in range(120):
            if proc.poll() is not None:
                pytest.fail(f"Server exited: {proc.returncode}")
            try:
                if local_get(url + "/health", timeout=1).status_code == 200:
                    break
            except httpx.RequestError:
                pass
            time.sleep(.15)
        else:
            pytest.fail("MCP server did not start")
        yield url
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=10)
        except subprocess.TimeoutExpired:
            proc.kill()
            proc.wait()

async def smoke(url):
    assert url.startswith("http://127.0.0.1:")
    transport = StreamableHttpTransport(url + "/mcp", httpx_client_factory=lambda **kw: httpx2.AsyncClient(trust_env=False, **kw))
    async with Client(transport) as client:
        tools = await client.list_tools()
        assert {t.name for t in tools} == {"search_people", "find_organizations", "get_profile", "explore_connections", "archive_stats"}
        assert all(t.annotations.read_only_hint is True and t.annotations.destructive_hint is False for t in tools)
        async def call(name, args=None):
            result = await client.call_tool(name, args or {})
            assert not result.is_error
            return result.data
        stats = await call("archive_stats")
        assert stats["total_records"] >= 991
        people = await call("search_people", {"query": "Joy Buolamwini", "language": "nl"})
        assert people["results"][0]["id"] == "joy-buolamwini"
        ada = await call("get_profile", {"record_id": "ada-lovelace", "language": "en"})
        assert ada["wikidata"] == "Q7259" and ada["references"]
        orgs = await call("find_organizations", {"region": "africa", "community_focus": "women", "limit": 4})
        assert len(orgs["results"]) == 4 and orgs["total_matches"] >= 4
        links = await call("explore_connections", {"record_id": "sarah-allen"})
        assert any(p["connected_record"]["id"] == "railsbridge" for p in links["relations"])
        bad = await call("get_profile", {"record_id": "../../README.md"})
        assert not bad["found"]
        from fastmcp.exceptions import ToolError
        with pytest.raises(ToolError):
            await call("search_people", {"limit": 500})

def test_actual_mcp_protocol(endpoint):
    asyncio.run(smoke(endpoint))

def test_rest_and_invalid_input(endpoint):
    assert local_get(endpoint + "/health").json()["records"] >= 991
    r = local_get(endpoint + "/api/v1/search", params={"query": "Ada Lovelace", "limit": 2})
    assert r.status_code == 200 and r.json()["results"][0]["id"] == "ada-lovelace"
    assert local_get(endpoint + "/api/v1/records/ada-lovelace", params={"language": "nl"}).json()["references"]
    assert local_get(endpoint + "/api/v1/records/not-found").status_code == 404
    assert local_get(endpoint + "/api/v1/search?limit=999").status_code == 422
    assert local_get(endpoint + "/api/v1/search?language=de").status_code == 422
    assert local_post(endpoint + "/api/v1/records/ada-lovelace").status_code == 405

def test_host_origin_protection(endpoint):
    # FastAPI native MCP applies FastMCP host/origin checks independently of REST dependencies.
    body = {"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"test","version":"1"}}}
    headers = {"Accept":"application/json, text/event-stream","Host":"untrusted.invalid","Origin":"https://untrusted.invalid"}
    response = local_post(endpoint + "/mcp", headers=headers, json=body)
    assert response.status_code in (400, 403, 421)
