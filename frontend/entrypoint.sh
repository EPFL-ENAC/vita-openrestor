#!/bin/sh
set -eu

# the goal of this script is to inject environment variables into the frontend
# by creating a javascript file that will be injected in the boot file.
# The image runs without privileges, so the generated files go to /tmp:
# nginx.conf serves /env.js and includes the headers from there.
ENV_PATH=/tmp/env.js
HEADERS_PATH=/tmp/security-headers.conf

# Escape backslashes and single quotes for a JavaScript string in single quotes.
js_escape() {
  printf '%s' "$1" | sed -e 's/\\/\\\\/g' -e "s/'/\\\\'/g"
}

{
  printf 'window.env = {'
  COMMA=""
  for key in API_URL API_PATH KEYCLOAK_URL KEYCLOAK_REALM AUTH_CLIENT_ID SENTRY_ENVIRONMENT SENTRY_RATE; do
    if value=$(printenv "${key}"); then
      printf "%s%s: '%s'" "${COMMA}" "${key}" "$(js_escape "${value}")"
      COMMA=","
    fi
  done
  printf '};\n'
} > "${ENV_PATH}"

# Fill the origins in the Content-Security-Policy from the environment only.
# An origin stays empty when its URL is not set, and the policy then does not allow it.
API_ORIGIN=$(printf '%s' "${API_URL:-}" | grep -oE '^https?://[^/]+' || true)
KEYCLOAK_ORIGIN=$(printf '%s' "${KEYCLOAK_URL:-}" | grep -oE '^https?://[^/]+' || true)
export API_ORIGIN KEYCLOAK_ORIGIN
envsubst '${API_ORIGIN} ${KEYCLOAK_ORIGIN}' \
  < /etc/nginx/security-headers.conf.template \
  > "${HEADERS_PATH}"

# execute the web server as PID 1, so that it receives the stop signals
exec nginx -g 'daemon off;'
