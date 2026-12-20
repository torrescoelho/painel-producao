# Production Order Dashboard

🇵🇹 [Portuguese version](README.md) 

Full-stack application for tracking production orders in a textile factory.
Each order goes through the stages cutting → sewing → finishing → packing → completed.

The frontend, built with Next.js and TypeScript, communicates with a FastAPI REST API that lists, creates, advances and deletes orders, with data validation in the API.

The user interface is in Portuguese.

![Dashboard screenshot](docs/screenshot.png)

![Confirmation dialog when deleting an order](docs/confirmation.png)

## Features

- List production orders
- Create new orders (with validation: customer and garment are required, and the quantity must be at least 1)
- Advance an order to the next stage (the button is disabled once the order is completed)
- Delete orders, with a confirmation dialog
- Total pieces and pieces in progress, updated automatically
- Clear error messages

## Tech stack

- **Backend:** Python, FastAPI, Pydantic
- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS

## Project structure

```
painel-producao/
├── api/   FastAPI REST API
├── web/   Next.js frontend
└── docs/  Screenshots
```

## Getting started

You need Python and Node.js installed, and two terminals.

**1. API** (http://localhost:8000, interactive documentation at /docs)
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
Create a `web/.env.local` file with:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```
```
npm run dev
```

## API endpoints

| Method | Endpoint | Description | Response |
|---|---|---|---|
| GET | `/ordens` | Lists the orders | 200 |
| POST | `/ordens` | Creates an order | 201, or 422 if the data is invalid |
| PATCH | `/ordens/{id}/avancar` | Advances the order to the next stage | 200, or 404 if it does not exist |
| DELETE | `/ordens/{id}` | Deletes an order | 204, or 404 if it does not exist |

## Technical highlights

- **Two-layer validation:** the page checks the fields before sending the request and shows the error straight away; the API validates the data with Pydantic and returns 422 if it is invalid, even when the request does not come from the page.
- **Unique IDs:** a counter ensures that an order number is never reused, even after orders are deleted.
- **Request states:** the page handles loading, error and success states in every call to the API.
- **Immutable state updates:** lists are updated with `map`, `filter` and the spread operator, following React best practices.
- **Internal values separated from display text:** stages are stored as plain identifiers without accents (e.g. `concluida`) and only mapped to display labels when shown to the user.
- **Custom confirmation dialog** built in React, instead of the browser's default dialog.
- **Tailwind CSS interface:** hover and click effects, and buttons that look disabled when an action is not available.
- **CORS** configured so the frontend can communicate with the API.

## Limitations and next steps

- Data is kept in memory and is lost when the API restarts. The next step is to store it in a database.
- There is no authentication and no automated tests yet.