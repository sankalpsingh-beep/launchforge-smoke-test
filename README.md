LaunchForge webhook test..
LaunchForge AI deployment verification - December 2026
 # LaunchForge Smoke Test

A dependency-free static website for testing HTML, CSS, and vanilla JavaScript.

## Run locally

Run from the repository root:

```powershell
py -m http.server 8000
```

Open http://127.0.0.1:8000. Stop with Ctrl+C.

## Health endpoint

This sample contains only static files. It does not implement a server-side /health endpoint. Its browser-side health indicator only confirms that JavaScript loaded successfully.
