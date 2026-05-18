# API de Animes

API simples em Node.js + Express para listar, filtrar e gerenciar animes com protagonistas femininas.

Endpoints principais:

- GET /api/animes -> listar todos (aceita query params `title`, `protagonist`, `year`)
- GET /api/animes/:id -> obter detalhe por id
- POST /api/animes -> criar (campos: `title`, `synopsis`, `year`, `protagonists`)
- PUT /api/animes/:id -> atualizar
- DELETE /api/animes/:id -> deletar

Rodando localmente:

```bash
npm install
npm run start:dev
```

Testes:

```bash
npm test
```

Integração com fontes externas:

Criei um adapter em `src/integrations/myanimelist-adapter.ts` que normaliza objetos externos para o modelo `AnimeModel`. Para integrar com MyAnimeList ou outro serviço, implemente a busca/consumo (API oficial ou scraping autorizado) e passe o JSON para o adapter.
