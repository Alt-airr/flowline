# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
RUN corepack enable
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml ./
COPY apps/web/package.json ./apps/web/
RUN pnpm install --frozen-lockfile || pnpm install

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/web/node_modules ./apps/web/node_modules
COPY . .
RUN pnpm --filter @flowline/web build

FROM base AS runtime
ENV NODE_ENV=production
RUN addgroup -g 10001 flowline && adduser -u 10001 -G flowline -D flowline
COPY --from=builder --chown=flowline:flowline /app/apps/web/.next/standalone ./
COPY --from=builder --chown=flowline:flowline /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder --chown=flowline:flowline /app/apps/web/public ./apps/web/public
USER flowline
EXPOSE 3000
CMD ["node", "apps/web/server.js"]
