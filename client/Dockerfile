FROM node:20-alpine

WORKDIR /app

# Install dependencies first so Docker can cache this layer.
COPY package*.json ./
RUN npm install

# Copy the rest of the client code.
COPY . .

EXPOSE 5173

# --host is required so the Vite dev server is reachable outside the container.
CMD ["npm", "run", "dev", "--", "--host"]
