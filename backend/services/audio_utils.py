from __future__ import annotations

import os
import shutil
import tempfile
from pathlib import Path

from fastapi import UploadFile


class MissingAudioDependencyError(RuntimeError):
    pass


def ensure_ffmpeg_available() -> None:
    if shutil.which("ffmpeg"):
        return
    ffmpeg_path = find_winget_ffmpeg()
    if ffmpeg_path:
        ffmpeg_dir = str(ffmpeg_path.parent)
        path_entries = os.environ.get("PATH", "").split(os.pathsep)
        if ffmpeg_dir not in path_entries:
            os.environ["PATH"] = os.pathsep.join([ffmpeg_dir, *path_entries])
        return
    raise MissingAudioDependencyError(
        "FFmpeg is required to analyze audio. Install FFmpeg and make sure "
        "ffmpeg.exe is available on PATH."
    )


def find_winget_ffmpeg() -> Path | None:
    local_appdata = os.environ.get("LOCALAPPDATA")
    if not local_appdata:
        return None

    package_root = Path(local_appdata) / "Microsoft" / "WinGet" / "Packages"
    if not package_root.exists():
        return None

    return next(package_root.glob("**/ffmpeg.exe"), None)


async def save_upload_file(upload: UploadFile) -> str:
    suffix = Path(upload.filename or "audio.webm").suffix
    fd, path = tempfile.mkstemp(suffix=suffix)
    with os.fdopen(fd, "wb") as buffer:
        while True:
            chunk = await upload.read(1024 * 1024)
            if not chunk:
                break
            buffer.write(chunk)
    await upload.close()
    return path


def get_audio_duration_seconds(path: str) -> float:
    ensure_ffmpeg_available()
    from pydub import AudioSegment

    audio = AudioSegment.from_file(path)
    return audio.duration_seconds
