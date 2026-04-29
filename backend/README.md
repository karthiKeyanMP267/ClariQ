# AI Interview Assistant Backend

## Setup

1. Create a virtual environment and install dependencies:

```bash
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
```

2. Install FFmpeg and make sure `ffmpeg.exe` is available in your PATH:

```powershell
winget install --id Gyan.FFmpeg -e
```

Close and reopen PowerShell after installing, then verify:

```powershell
ffmpeg -version
```

3. Configure environment variables (copy `.env.example` to `.env`).

4. Run the API server:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## Notes

- Whisper and transformer models download on first run.
- `pydub` requires FFmpeg available in your PATH to read webm audio.
