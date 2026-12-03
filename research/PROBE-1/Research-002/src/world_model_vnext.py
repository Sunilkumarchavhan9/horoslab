"""Quarantine checks for contaminated Stage 3 holdout artifacts."""

from __future__ import annotations

from pathlib import Path
from typing import Union

import numpy as np


_COMPROMISED_HOLDOUT_MARKERS = (
    "final_holdout",
    "compromised_holdout",
)


def _contains_compromised_marker(value: object) -> bool:
    if isinstance(value, bytes):
        text = value.decode("utf-8", errors="replace")
    else:
        text = str(value)
    normalized = text.casefold()
    return any(marker in normalized for marker in _COMPROMISED_HOLDOUT_MARKERS)


def is_compromised_holdout_path(path: Union[str, Path]) -> bool:
    return _contains_compromised_marker(str(path).replace("\\", "/"))


def is_compromised_holdout_sample_id(sample_id: object) -> bool:
    return _contains_compromised_marker(sample_id)


def is_compromised_holdout_file_content(path: Union[str, Path]) -> bool:
    with np.load(path, allow_pickle=False) as archive:
        for key in archive.files:
            if _contains_compromised_marker(key):
                return True
            values = np.asarray(archive[key])
            if values.dtype.kind in {"S", "U"}:
                if any(_contains_compromised_marker(value) for value in values.reshape(-1)):
                    return True
    return False
