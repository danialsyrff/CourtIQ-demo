# Use a lightweight Node.js image
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of backend code
COPY . .

# server runs on port 5001
EXPOSE 5001

# The command to start  server
CMD ["node", "index.js"]