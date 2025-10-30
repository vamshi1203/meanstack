# Stage 1: Build Angular app
FROM node:18-alpine AS build
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
# Normalize build output for nginx copy
RUN mkdir -p /tmp/nginx && \
    if [ -d "/usr/src/app/dist/client/browser" ]; then \
      cp -r /usr/src/app/dist/client/browser/* /tmp/nginx/; \
    else \
      cp -r /usr/src/app/dist/client/* /tmp/nginx/; \
    fi

# Stage 2: Serve app using Nginx
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /tmp/nginx/ /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
