# Use Node LTS
FROM node:18-bullseye

# Create app directory
WORKDIR /workspace

# Install global deps if needed (none required)
ENV PATH /workspace/node_modules/.bin:$PATH

# Copy package manifests first for better caching
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm ci

# Copy rest of files
COPY . .

# Expose Vite default port
EXPOSE 5173

# Default command: run the dev server
CMD ["npm", "run", "dev"]
