# Wolfi images from Chainguard. The chainguard/python image already ships
# Python 3.15, outside requires-python, so both stages pin Python 3.13 on wolfi-base.

# Build stage: resolve uv.lock into a virtual environment.
FROM cgr.dev/chainguard/wolfi-base AS build

RUN apk add --no-cache python-3.13 uv

ENV UV_COMPILE_BYTECODE=1 \
	UV_LINK_MODE=copy \
	UV_PYTHON=/usr/bin/python3.13 \
	UV_PYTHON_DOWNLOADS=never

WORKDIR /app
COPY uv.lock pyproject.toml /app/
# The venv holds the dependencies only: the run stage copies the code next to it.
RUN uv sync --frozen --no-dev --no-install-project --no-cache

# Run stage: Python and the venv, no uv, no pip, no package manager.
FROM cgr.dev/chainguard/wolfi-base

# The wolfi-base meta-package requires apk-tools: remove both to drop the package manager.
# busybox stays for the shell of the entrypoint. The apk database stays for the scanners.
RUN apk add --no-cache python-3.13 busybox \
	&& apk del --no-cache wolfi-base apk-tools

WORKDIR /app
COPY --from=build /app/.venv /app/.venv
COPY alembic.ini start.sh /app/
COPY api /app/api
COPY migrations /app/migrations

ENV PATH=/app/.venv/bin:$PATH \
	PYTHONDONTWRITEBYTECODE=1 \
	PYTHONUNBUFFERED=1

# root owns the files and the app cannot change them. nonroot (65532) comes with wolfi-base.
USER 65532:65532

EXPOSE 8000
ENTRYPOINT ["sh", "start.sh"]
