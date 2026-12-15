FROM python:3.13-slim-trixie
ENV UV_VERSION=0.13.15

RUN pip install --no-cache-dir "uv==$UV_VERSION"

WORKDIR /app

COPY uv.lock pyproject.toml /app/
COPY alembic.ini /app/
COPY start.sh /app/
COPY api /app/api
COPY migrations /app/migrations

# Install the exact versions of uv.lock, so that the image gets the dependency updates
RUN uv export --frozen --no-dev --no-emit-project --output-file /tmp/requirements.txt \
	&& uv pip install --system --no-cache-dir --requirement /tmp/requirements.txt \
	&& uv pip install --system --no-cache-dir --no-deps -e /app \
	&& rm /tmp/requirements.txt

ENTRYPOINT ["sh", "start.sh"]
