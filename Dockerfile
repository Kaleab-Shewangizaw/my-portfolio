# syntax=docker/dockerfile:1
# The portfolio as one Node server. All data lives in MongoDB Atlas.
# Build:  docker compose -f deploy/docker-compose.yml build   (see deploy/README.md)

FROM node:22-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
# Pages are built ahead of time from the database (projects, testimonials),
# so the build reads the env file too. It's mounted as a secret: used for this
# step only, never stored in the image.
RUN --mount=type=secret,id=env,target=/app/.env.production npm run build

FROM node:22-bookworm-slim AS run
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
