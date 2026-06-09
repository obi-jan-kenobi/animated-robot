# Build stage – install production deps only
FROM node:20-alpine AS builder
WORKDIR /app

# Copy workspace manifests
COPY package.json package-lock.json* ./
COPY packages/shared/package.json ./packages/shared/
COPY apps/api/package.json ./apps/api/

# Install dependencies (production only)
RUN npm ci --omit=dev --workspace=@animated-robot/api --workspace=@animated-robot/shared

# Copy source
COPY packages/shared/src ./packages/shared/src
COPY apps/api/src ./apps/api/src

# Runtime stage
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app ./

EXPOSE 3000
USER node
CMD ["node", "apps/api/src/index.js"]
