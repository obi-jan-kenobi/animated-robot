# Build stage – install production deps only
FROM node:20-alpine AS builder
WORKDIR /app

# Copy workspace manifests
COPY package.json package-lock.json* ./
COPY packages/shared/package.json ./packages/shared/
COPY apps/worker/package.json ./apps/worker/

# Install dependencies (production only)
RUN npm ci --omit=dev --workspace=@animated-robot/worker --workspace=@animated-robot/shared

# Copy source
COPY packages/shared/src ./packages/shared/src
COPY apps/worker/src ./apps/worker/src

# Runtime stage
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app ./

USER node
CMD ["node", "apps/worker/src/index.js"]
