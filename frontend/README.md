# Projeto Gerenciador de Compras

Este projeto é uma aplicação fullstack para gerenciamento de compras, com frontend em **Next.js + React + Tailwind** e backend em **Node.js + Express + MongoDB**.

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (recomenda-se v18+)
- [MongoDB](https://www.mongodb.com/try/download/community) instalado localmente
- Docker (opcional, para rodar MongoDB em container)

> ⚠️ **Importante:** crie o container do MongoDB com o mesmo nome do banco usado no projeto para evitar erros de conexão.

Exemplo de comando para criar o container MongoDB:

```bash
docker run -d -p 27017:27017 --name teste/purchases
![alt text](image.png)

nome do container 'mongodb_teste'

## Backend
- cd back (navegue até a pasta)
- npm install
- npm run start:dev

!Lembrando q precisa estar com o banco de dados pronto e rodando

## frontend
- cd front
- npm i
- npm run dev


## A ideia Inicial era usar uma arquitetura clean onde todas as funções de conexão com os endpoints e as ações de soma e subtração ficariam em pastas separadas como por exemplo:
- hooks
- services (toda função da ação do banco de dados)
- types
- utils

## do jeito que estou entregando o codigo esta com a logica para se conectar com o banco de dados junto com as paginas dos usuarios, que por sua vez estou ultilizando componentes para fazer formularios e trazer detalhes do objeto
