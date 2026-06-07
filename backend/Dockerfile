# Dockerfile — Frisör Miramar API (Express.js + Turso)
#
# Build:  docker build -t frisor-miramar-api ./backend
# Run:    docker run -d -p 3001:3001 \
#           -e TURSO_DATABASE_URL=libsql://your-db.turso.io \
#           -e TURSO_AUTH_TOKEN=your-token \
#           frisor-miramar-api

FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package.json package-lock.json ./
RUN npm ci --only=production

# ---- Production image ----
FROM node:20-alpine

WORKDIR /app

# Copy production node_modules from builder
COPY --from=builder /app/node_modules ./node_modules
# Copy application code
COPY . .

# The server binds to 0.0.0.0 internally
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3001/api/health || exit 1

# Run as non-root user
USER node

CMD ["node", "server.js"]