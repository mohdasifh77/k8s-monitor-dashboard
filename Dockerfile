# ─────────────────────────────────────────
# Stage 1: Dependencies
# ─────────────────────────────────────────
FROM node:20-alpine AS deps

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

# ─────────────────────────────────────────
# Stage 2: Production Image
# ─────────────────────────────────────────
FROM node:20-alpine AS production

ENV NODE_ENV=production
ENV PORT=4000

# Security: non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser  -S appuser -u 1001

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY --chown=appuser:nodejs src     ./src
COPY --chown=appuser:nodejs public  ./public
COPY --chown=appuser:nodejs package.json ./

USER appuser

EXPOSE 4000

# Kubernetes liveness probe compatible
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:4000/healthz || exit 1

CMD ["node", "src/server.js"]
