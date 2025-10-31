# Use a lightweight Node.js image
FROM node:20-alpine

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of frontend code
COPY . .

# Vite's default port
EXPOSE 5173

# The command to start server (using the script we modified)
CMD ["npm", "run", "dev"]