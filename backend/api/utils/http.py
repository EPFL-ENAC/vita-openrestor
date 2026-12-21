from collections.abc import Mapping
from typing import TypeVar

import httpx2
from pydantic import BaseModel, ValidationError

ResponseModelT = TypeVar("ResponseModelT", bound=BaseModel)
RequestParamValue = str | int | float


def fetch_validated_json(
    url: str,
    model: type[ResponseModelT],
    *,
    timeout_seconds: float,
    malformed_payload_message: str,
    params: Mapping[str, RequestParamValue] | None = None,
    headers: Mapping[str, str] | None = None,
) -> ResponseModelT:
    response = httpx2.get(
        url,
        params=params,
        headers=headers,
        timeout=timeout_seconds,
        follow_redirects=True,
    )
    response.raise_for_status()
    try:
        return model.model_validate(response.json())
    except (ValueError, ValidationError) as exc:
        raise ValueError(malformed_payload_message) from exc


def post_validated_json(
    url: str,
    model: type[ResponseModelT],
    *,
    json_body: Mapping[str, object],
    timeout_seconds: float,
    malformed_payload_message: str,
    headers: Mapping[str, str] | None = None,
) -> ResponseModelT:
    response = httpx2.post(
        url,
        json=json_body,
        headers=headers,
        timeout=timeout_seconds,
        follow_redirects=True,
    )
    response.raise_for_status()
    try:
        return model.model_validate(response.json())
    except (ValueError, ValidationError) as exc:
        raise ValueError(malformed_payload_message) from exc
