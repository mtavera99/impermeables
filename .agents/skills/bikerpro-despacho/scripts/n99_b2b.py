#!/usr/bin/env python3
"""Cliente B2B de 99 Envíos (Developer API) con firma HMAC. Solo stdlib.

Lee N99_API_KEY y N99_HMAC_SECRET del entorno o del .env del repo.
Base: https://api.99envios.co/api/dev/v1 — firma: HMAC_SHA256(secret, "{ts}.{METHOD}.{path}.{body}").
"""
import hashlib
import hmac
import json
import os
import ssl
import time
import urllib.error
import urllib.parse
import urllib.request


def _load_dotenv():
    here = os.path.dirname(os.path.abspath(__file__))
    env_path = os.path.abspath(os.path.join(here, "..", "..", "..", "..", ".env"))
    if os.path.isfile(env_path):
        for line in open(env_path, encoding="utf-8"):
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


_load_dotenv()
BASE = "https://api.99envios.co"
API_KEY = os.environ.get("N99_API_KEY", "").strip()
SECRET = os.environ.get("N99_HMAC_SECRET", "").strip()
SSL_CTX = ssl._create_unverified_context()


def call(method, path, payload=None, query=None, env="production", timeout=30):
    """Devuelve (http_status, dict_json). `path` sin query, ej. /api/dev/v1/quotes."""
    if not API_KEY or not SECRET:
        raise RuntimeError("Faltan N99_API_KEY y/o N99_HMAC_SECRET en el .env")
    body = json.dumps(payload, separators=(",", ":"), ensure_ascii=False) if payload is not None else ""
    ts = str(int(time.time()))
    msg = "{}.{}.{}.{}".format(ts, method.upper(), path, body).encode("utf-8")
    sig = hmac.new(SECRET.encode("utf-8"), msg, hashlib.sha256).hexdigest()
    url = BASE + path + (("?" + urllib.parse.urlencode(query)) if query else "")
    headers = {
        "X-API-Key": API_KEY,
        "X-Timestamp": ts,
        "X-Signature": sig,
        "X-Environment": env,
    }
    if body:
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=body.encode("utf-8") if body else None, method=method.upper(), headers=headers)
    try:
        with urllib.request.urlopen(req, context=SSL_CTX, timeout=timeout) as r:
            return r.status, json.loads(r.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        raw = e.read().decode("utf-8", errors="replace")
        try:
            return e.code, json.loads(raw)
        except ValueError:
            return e.code, {"raw": raw[:300]}
