FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173 5000

# Starts both backend (5000) and frontend (5173)
CMD ["npm", "run", "dev", "--", "--host"]
