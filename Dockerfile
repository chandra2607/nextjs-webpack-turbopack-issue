FROM node:22-alpine3.20

WORKDIR /app

# Copy dependency manifests first for layer caching
COPY package.json package-lock.json* ./

# Install all dependencies (including devDependencies for build)
RUN npm install

# Copy application source
COPY . .

# Default build target: turbopack (next build)
# Override at docker run time:
#   docker run --rm repro npm run build:webpack
ARG BUILD_CMD=build
RUN npm run ${BUILD_CMD}

EXPOSE 3000
CMD ["npm", "run", "start"]
