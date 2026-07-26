FROM node:18-alpine

WORKDIR /usr/src/app

# Install dependencies first for Docker caching
COPY package*.json ./
RUN npm install --omit=dev

# Copy application source
COPY . .

EXPOSE 9000

CMD ["npm", "start"]
