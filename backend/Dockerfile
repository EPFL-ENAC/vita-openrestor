FROM python:3.13-alpine
COPY --from=ghcr.io/astral-sh/uv:0.13.15 /uv /usr/local/bin/uv

WORKDIR /app

COPY uv.lock pyproject.toml /app/
COPY alembic.ini /app/
COPY start.sh /app/
COPY api /app/api
COPY migrations /app/migrations

# Install the exact versions of uv.lock, so that the image gets the dependency updates.
# pip goes away after: the app does not need it, and the copies it bundles carry old CVEs.
RUN apk upgrade --no-cache \
	&& uv export --frozen --no-dev --no-emit-project --output-file /tmp/requirements.txt \
	&& uv pip install --system --no-cache-dir --requirement /tmp/requirements.txt \
	&& uv pip install --system --no-cache-dir --no-deps -e /app \
	&& uv pip uninstall --system pip \
	&& rm /tmp/requirements.txt

ENTRYPOINT ["sh", "start.sh"]
