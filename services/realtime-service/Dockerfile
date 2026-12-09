FROM node:20-alpine

WORKDIR /app

# Install dependencies first so Docker can cache this layer.
COPY package*.json ./
RUN npm install

# Copy the rest of the service code.
COPY . .

EXPOSE 4003

# Use the dev script so node --watch restarts on file changes.
CMD ["npm", "run", "dev"]
