# Painel de Ordens de Produção

🇬🇧 [English version](README.en.md)

Aplicação full-stack para acompanhar ordens de produção numa fábrica têxtil.
Cada ordem passa pelas fases corte → costura → acabamento → embalagem → concluída.

O frontend, em Next.js e TypeScript, comunica com uma API REST em FastAPI que lista, cria, avança e apaga ordens, com validação dos dados na API.

![Captura do painel](docs/screenshot.png)

![Janela de confirmação ao apagar uma ordem](docs/confirmation.png)

## Funcionalidades

- Listar as ordens de produção
- Criar ordens novas (com validação: cliente e peça obrigatórios, e quantidade de pelo menos 1)
- Avançar uma ordem para a fase seguinte (o botão fica desativado quando a ordem já está concluída)
- Apagar ordens, com janela de confirmação
- Total de peças e peças em curso, atualizados automaticamente
- Mensagens de erro claras

## Tecnologias

- **Backend:** Python, FastAPI, Pydantic
- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS

## Estrutura

```
painel-producao/
├── api/   API REST em FastAPI
├── web/   Frontend em Next.js
└── docs/  Capturas de ecrã
```

## Como correr

São precisos o Python e o Node.js instalados, e dois terminais.

**1. API** (http://localhost:8000, documentação interativa em /docs)
```
cd api
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

**2. Frontend** (http://localhost:3000)
```
cd web
npm install
```
Criar o ficheiro `web/.env.local` com:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```
```
npm run dev
```

## Endpoints da API

| Método | Endpoint | Descrição | Resposta |
|---|---|---|---|
| GET | `/ordens` | Lista as ordens | 200 |
| POST | `/ordens` | Cria uma ordem | 201, ou 422 se os dados forem inválidos |
| PATCH | `/ordens/{id}/avancar` | Avança a ordem para a fase seguinte | 200, ou 404 se não existir |
| DELETE | `/ordens/{id}` | Apaga uma ordem | 204, ou 404 se não existir |

## Destaques técnicos

- **Validação em duas camadas:** a página verifica os campos antes de enviar o pedido e mostra o erro de imediato; a API valida os dados com Pydantic e responde 422 se forem inválidos, mesmo que o pedido não venha da página.
- **Ids únicos:** um contador garante que o número de uma ordem nunca é reutilizado, mesmo depois de ordens serem apagadas.
- **Estados do pedido:** a página trata os estados de carregamento, erro e sucesso em cada comunicação com a API.
- **Atualização do estado sem alterar o original:** as listas são atualizadas com `map`, `filter` e o operador spread, como é boa prática em React.
- **Separação entre valor interno e texto visível:** as fases são guardadas sem acentos e traduzidas apenas para mostrar ao utilizador.
- **Janela de confirmação própria** em React, em vez da janela do browser.
- **Interface com Tailwind CSS:** efeitos ao passar o rato e ao clicar, e botões com aspeto desativado quando a ação não é possível.
- **CORS** configurado para o frontend poder comunicar com a API.

## Limitações e próximos passos

- Os dados ficam em memória e perdem-se quando a API reinicia. O próximo passo é usar uma base de dados.
- Não tem autenticação nem testes automáticos.