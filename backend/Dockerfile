FROM node:20.10.0-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (same as npm i)
RUN npm install

# Copy application code
COPY . .

# Expose port
EXPOSE 5000

# Start the application (same as npm run start)
CMD ["npm", "start"]


