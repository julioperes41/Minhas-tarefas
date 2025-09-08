# TodoList (Expo/React Native)

## Estrutura
```
.
├── App.js
├── index.js
├── app.json
├── package.json
├── src
│  ├── navigation
│  │  └── index.js
│  ├── screens
│  │  ├── LoadingScreen.js
│  │  └── TodoScreen.js
│  ├── components
│  │  └── FilterButton.js
│  └── storage
│     └── todos.js
```

## Scripts
- `npm start` — inicia o Expo
- `npm run android | ios | web`

## Funcionalidades
- Tela de loading com transição automática
- Tela de tarefas com CRUD completo
- Filtro (todas, ativas, concluídas) e limpar concluídas
- Persistência local via AsyncStorage

## Como usar
1. `npm i`
2. `npm start`
3. Abra no Android (a) / iOS (i) / Web (w)

## Possíveis melhorias
- Validação e feedback (toasts/alerts) em adicionar/editar/excluir
- Prioridade, data de vencimento e lembretes (notificações locais)
- Ordenação (por criado, concluído, título, prioridade)
- Busca por texto e destaque de resultados
- Listas/projetos múltiplos com contadores
- Descrição/anotações e checklist por tarefa
- Tema claro/escuro e configuração de fonte
- Acessibilidade (labels, contraste, áreas de toque maiores)
- Internacionalização (pt/en) com i18n
- Ícone e splash personalizados (ajustar `app.json`)
- Sincronização em nuvem (auth + backend) e multi-dispositivo
- Testes unitários (Jest/RTL) e e2e (Detox), CI
