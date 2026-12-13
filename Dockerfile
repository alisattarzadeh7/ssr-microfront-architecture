FROM node:22-alpine AS base
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@10.19.0 --activate
COPY package.json ./

FROM base AS build
RUN pnpm install --no-frozen-lockfile
COPY . .
RUN pnpm build

FROM base AS runtime
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/server ./server
COPY --from=build /app/package.json ./package.json
ENV MODE=production
EXPOSE 80
CMD ["node", "server/server.mjs"]
