# Desafio Técnico — Gerenciamento de Tarefas

Aplicação simples de gerenciamento de tarefas desenvolvida com Next.js 15, tRPC e React Query, seguindo os requisitos do desafio proposto.

O sistema permite criar, listar, editar e remover tarefas utilizando armazenamento EM MEMÓRIA, com interface simples e foco em arquitetura clara e funcional.

# Tecnologias Utilizadas

- NextJS 15 (App Router)
- ReactJS
- tRPC
- React Query
- TypeScript
- TailwindCSS
- Jest
- React Testing Library

# Arquitetura do Projeto

A aplicação foi estruturada separando responsabilidades entre frontend, backend e regras de domínio.

src/
app/
tasks/
new/
[id]/edit/

components/
task-form.tsx
task-list-infinite.tsx
task-list.tsx
success-message.tsx

server/
api/
routers/
task.ts
root.ts
trpc.ts

db/
task-store.ts

schemas/
task.ts

lib/
trpc/
client.ts

# Frontend

Responsável pela interface e interação do usuário.

- 'task-form.tsx' -> formulário de criação/edição
- 'task-list-infinite.tsx'-> listagem com infinite scroll
- 'task-list.tsx' -> listagem comum, sem infinite scroll
- 'success-message.tsx'-> feedback visual após operações

# Backend (tRPC)

Responsável pelas operações CRUD.

Endpoints implementados:

- 'task.create'
- 'task.list'
- 'task.listInfinite'
- 'task.byId'
- 'task.update'
- 'task.delete'

# Store em Memória

As tarefas são armazenadas em memória através de um "singleton global".

src/server/db/task-store.ts

A store utiliza 'globalThis' para garantir consistência entre diferentes contextos do runtime durante o desenvolvimento.

---

# Modelo de Tarefa

Cada tarefa(Task) possui a seguinte estrutura:

{
id: string
titulo: string
descricao?: string
dataCriacao: number
}

# Funcionalidades

## Criar tarefa

- formulário com validação de título obrigatório

- feedback visual após criação

## Listar tarefas

- carregamento inicial via SSR

- suporte a infinite scroll

## Editar tarefa

- formulário reutilizado

- carregamento da tarefa via backend

## Excluir tarefa

- confirmação antes da remoção

- feedback visual temporário

# Infinite Scroll

A listagem utiliza "useInfiniteQuery" do React Query e "IntersectionObserver" para carregar novas páginas automaticamente conforme chegamos ao final da lista.
Cada página retorna 5 tarefas por vez.

# Feedback para Usuário

Mensagens exibidas para:

- criação de tarefa

- edição de tarefa

- exclusão de tarefa

- erros de validação

- Mensagens desaparecem automaticamente manter a interface limpa.

# Testes

Foram adicionados testes unitários para validar:

- Store (regras de negócio)
- Formulário

# Como executar o projeto

## Instalar dependências:

- npm install

## Executar em modo desenvolvimento:

- npm run dev

# Aplicação disponível em:

http://localhost:3000

# Rodar testes

## Executar todos os testes:

- npm test

# Observações

## Este projeto foi desenvolvido com foco em:

- simplicidade

- organização da arquitetura

- clareza na separação de responsabilidades

- experiência do usuário

# Muito obrigado pela oportunidade !!
