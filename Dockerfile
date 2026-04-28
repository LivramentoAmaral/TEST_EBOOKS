# Etapa 1: Build da aplicação React
FROM node:18-alpine AS builder

WORKDIR /app

# Copiar package.json e package-lock.json
COPY package*.json ./

# Instalar dependências
RUN npm ci --only=production=false

# Copiar código fonte
COPY . .

# Build da aplicação
RUN npm run build

# Etapa 2: Imagem de produção
FROM node:18-alpine

WORKDIR /app

# Copiar package.json e instalar apenas dependências de produção
COPY package*.json ./
RUN npm ci --only=production

# Copiar servidor e build da etapa anterior
COPY server.js ./
COPY --from=builder /app/build ./build

# Variável de ambiente padrão
ENV NODE_ENV=production

# Comando para iniciar o servidor
CMD ["node", "server.js"]
