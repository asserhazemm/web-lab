ARG NODE_VERSION=22-alpine

FROM node:${NODE_VERSION}

ENV NODE_ENV=production
WORKDIR /usr/src/app

# Install production dependencies first (better layer caching)
COPY package*.json ./
RUN npm ci --omit=dev

# Copy the application code
COPY app.js server.js ./
COPY models ./models
COPY routes ./routes

# Run as the non-root user that ships with the official Node image
USER node

EXPOSE 5000

CMD ["node", "server.js"]
