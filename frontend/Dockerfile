FROM node:24-alpine AS build-stage

WORKDIR /app
COPY package*.json ./
COPY . .
RUN npm ci
RUN npm run build

FROM nginx:stable-alpine AS production-stage
# Takes the Alpine fixes that came out after the base image was published
RUN apk upgrade --no-cache && mkdir /app
COPY nginx.conf /etc/nginx/nginx.conf
COPY security-headers.conf.template /etc/nginx/security-headers.conf.template
COPY --from=build-stage /app/dist/spa  /app
EXPOSE 80

RUN apk add --no-cache bash
COPY entrypoint.sh /app/entrypoint.sh
ENTRYPOINT ["/app/entrypoint.sh"]
