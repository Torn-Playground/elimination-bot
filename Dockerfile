FROM oven/bun:1.5

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY drizzle.config.ts ./
COPY migrations ./migrations
COPY src ./src

CMD ["bun", "src/index.ts"]
