from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Pipeline(BaseModel):
    nodes: list
    edges: list


def check_dag(nodes: list, edges: list) -> bool:
    ids = {n["id"] for n in nodes}
    adj = {n: [] for n in ids}

    for e in edges:
        src, tgt = e.get("source"), e.get("target")
        if src in adj:
            adj[src].append(tgt)

    visited, stack = set(), set()

    def has_cycle(node):
        visited.add(node)
        stack.add(node)
        for nb in adj.get(node, []):
            if nb not in visited:
                if has_cycle(nb):
                    return True
            elif nb in stack:
                return True
        stack.discard(node)
        return False

    for node in ids:
        if node not in visited:
            if has_cycle(node):
                return False
    return True


@app.get('/')
def root():
    return {'Ping': 'Pong'}


@app.post('/pipelines/parse')
def parse(pipeline: Pipeline):
    return {
        "num_nodes": len(pipeline.nodes),
        "num_edges": len(pipeline.edges),
        "is_dag": check_dag(pipeline.nodes, pipeline.edges),
    }
