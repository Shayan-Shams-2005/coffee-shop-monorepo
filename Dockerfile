
FROM node:24-alpine

WORKDIR /app

# Copy the complete monorepo
COPY . .

# Install all workspace dependencies
RUN npm ci

# Build the Next.js application through Turborepo
RUN npm run build

ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

EXPOSE 3000

# Start the web workspace
CMD ["npm", "run", "start", "--workspace=web"]
