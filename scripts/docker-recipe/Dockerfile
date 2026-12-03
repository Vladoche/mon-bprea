# syntax=docker/dockerfile:1
FROM node:24.22.0-bookworm-slim AS frontend
ENV PYTHON=python3 CI=1 PLAYWRIGHT_BROWSERS_PATH=/opt/chromium
RUN apt-get update && apt-get install -y --no-install-recommends git python3 \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /opt/recipe
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
WORKDIR /work
ENTRYPOINT ["sh", "-ec", "cp -a /recipe-src/. .; ln -s /opt/recipe/node_modules node_modules; exec \"$@\"", "recipe"]

FROM frontend AS browser
RUN node /opt/recipe/node_modules/playwright/cli.js install --with-deps chromium
