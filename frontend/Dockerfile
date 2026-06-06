# Stage 1: Build
FROM node:20 AS build
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build --configuration=production

# Stage 2: Serve
FROM nginx:alpine
# Copy our custom config into the Nginx configuration folder
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Copy the built files
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]