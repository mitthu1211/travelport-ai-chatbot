FROM node:20-alpine

WORKDIR /app

# We will copy package.json and install dependencies in the docker-compose setup or CI/CD later,
# but for local dev, we rely on the volume mount.
# For production build:
# COPY package*.json ./
# RUN npm install
# COPY . .
# RUN npm run build

# Start the Vite dev server
CMD ["npm", "run", "dev", "--", "--host"]
