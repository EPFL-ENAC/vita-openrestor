# Wolfi images from Chainguard, built on wolfi-base like the backend.

# Build stage: Node 24 builds the single-page app.
FROM cgr.dev/chainguard/wolfi-base AS build

RUN apk add --no-cache nodejs-24 npm

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Run stage: unprivileged nginx, no Node, no package manager.
FROM cgr.dev/chainguard/wolfi-base

# The wolfi-base meta-package requires apk-tools: remove both to drop the package manager.
# busybox stays for the shell of the entrypoint. The apk database stays for the scanners.
RUN apk add --no-cache nginx-mainline gettext-envsubst busybox \
	&& apk del --no-cache wolfi-base apk-tools

COPY nginx.conf /etc/nginx/nginx.conf
COPY security-headers.conf.template /etc/nginx/security-headers.conf.template
COPY --from=build /app/dist/spa /app
# Outside /app, so that nginx does not serve the script.
COPY entrypoint.sh /usr/local/bin/entrypoint.sh

# root owns the files and nginx cannot change them. nonroot (65532) comes with wolfi-base.
# The entrypoint writes env.js, the headers and the nginx runtime files to /tmp only.
USER 65532:65532

# A user without privileges cannot listen on port 80.
EXPOSE 8080
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
