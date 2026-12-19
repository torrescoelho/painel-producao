from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Ordens de Producao")

# Permite que a pagina Next.js (porta 3000) chame esta API (porta 8000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

FASES = ["corte", "costura", "acabamento", "embalagem", "concluida"]


class NovaOrdem(BaseModel):
    cliente: str = Field(min_length=1)
    peca: str = Field(min_length=1)
    quantidade: int = Field(gt=0)


class Ordem(NovaOrdem):
    id: int
    fase: str = "corte"


ordens: list[Ordem] = [
    Ordem(id=1, cliente="Marca A", peca="Casaco", quantidade=120),
    Ordem(id=2, cliente="Marca B", peca="Calças", quantidade=300, fase="costura"),
]
proximo_id = 3

@app.get("/ordens")
def listar_ordens():
    return ordens


@app.post("/ordens", status_code=201)
def criar_ordem(nova: NovaOrdem):
    global proximo_id
    ordem = Ordem(id=proximo_id, **nova.model_dump())
    proximo_id += 1
    ordens.append(ordem)
    return ordem


@app.patch("/ordens/{ordem_id}/avancar")
def avancar_fase(ordem_id: int):
    for ordem in ordens:
        if ordem.id == ordem_id:
            i = FASES.index(ordem.fase)
            if i < len(FASES) - 1:
                ordem.fase = FASES[i + 1]
            return ordem
    raise HTTPException(status_code=404, detail="Ordem não encontrada")


@app.delete("/ordens/{ordem_id}", status_code=204)
def apagar_ordem(ordem_id: int):
    for i, ordem in enumerate(ordens):
        if ordem.id == ordem_id:
            ordens.pop(i)
            return
    raise HTTPException(status_code=404, detail="Ordem não encontrada")