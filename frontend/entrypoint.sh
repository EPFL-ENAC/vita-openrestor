#!/bin/bash

# the goal of this script is to inject environment variables into the frontend
# by creating a javascript file that will be injected in the boot file
WWW_DIR=/app
ENV_PATH="${WWW_DIR}/env.js"
# Create the file
echo -n "window.env = {" > "${ENV_PATH}"
COMMA=""
for envrow in $(printenv); do
  IFS='=' read -r key value <<< "${envrow}"
  case "${key}" in
    "API_URL" | "API_PATH" | "KEYCLOAK_URL" | "KEYCLOAK_REALM" | "AUTH_CLIENT_ID" | "SENTRY_ENVIRONMENT" | "SENTRY_RATE")
      echo -n "${COMMA}" >> "${ENV_PATH}"
      echo -n "${key}: '${value}'" >> "${ENV_PATH}"
      COMMA=","
      ;;
    *)
      # ignore the key
      ;;
  esac
done
echo "};" >> "${ENV_PATH}"

# Fill the origins in the Content-Security-Policy. The defaults match src/boot/api.ts.
API_ORIGIN=$(printf '%s' "${API_URL}" | grep -oE '^https?://[^/]+' || true)
KEYCLOAK_ORIGIN=$(printf '%s' "${KEYCLOAK_URL:-https://enac-it-sso2.epfl.ch}" | grep -oE '^https?://[^/]+')
export API_ORIGIN KEYCLOAK_ORIGIN
envsubst '${API_ORIGIN} ${KEYCLOAK_ORIGIN}' \
  < /etc/nginx/security-headers.conf.template \
  > /etc/nginx/security-headers.conf

# execute the web server
nginx -g 'daemon off;'
