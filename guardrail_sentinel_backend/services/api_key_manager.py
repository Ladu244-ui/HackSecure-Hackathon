import os
import json
import secrets
from typing import Dict
from datetime import datetime

# ============================================================
# ✅ Memory Store (in runtime) + Persistent JSON file backup
# ============================================================
API_KEY_STORE: Dict[str, dict] = {}

DATA_DIR = os.path.join(os.getcwd(), "data")
API_KEY_FILE = os.path.join(DATA_DIR, "api_keys.json")
os.makedirs(DATA_DIR, exist_ok=True)

# ============================================================
# 🧠 Utility Functions for File Handling
# ============================================================

def _save_to_file():
    """Persist API keys to disk (local & deployed environments)."""
    try:
        with open(API_KEY_FILE, "w", encoding="utf-8") as f:
            json.dump(API_KEY_STORE, f, default=str, indent=4)
    except Exception as e:
        print(f"⚠️ Error saving API keys: {e}")

def _load_from_file():
    """Load API keys from persistent storage into memory."""
    global API_KEY_STORE
    if os.path.exists(API_KEY_FILE):
        try:
            with open(API_KEY_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
                API_KEY_STORE.update(data)
                print(f"🔑 Loaded {len(data)} API keys from {API_KEY_FILE}")
        except Exception as e:
            print(f"⚠️ Error loading API keys: {e}")
    else:
        print("📁 No existing API key file found. Starting fresh.")

# ============================================================
# 🔑 Core API Key Management
# ============================================================

def generate_api_key(owner: str = "unknown", description: str = "") -> str:
    """
    Generates a new secure API key and stores metadata.
    """
    key = secrets.token_urlsafe(32)
    now = datetime.utcnow()
    API_KEY_STORE[key] = {
        "owner": owner,
        "description": description,
        "created_at": now.isoformat(),
        "last_used_at": None,
        "revoked_at": None,
        "active": True
    }
    _save_to_file()
    print(f"✅ Generated new API key for {owner} at {now.isoformat()}")
    return key

def revoke_api_key(key: str, reason: str = "manual revocation") -> bool:
    """
    Deactivates an API key and logs revocation details.
    """
    if key in API_KEY_STORE:
        now = datetime.utcnow()
        API_KEY_STORE[key]["active"] = False
        API_KEY_STORE[key]["revoked_at"] = now.isoformat()
        API_KEY_STORE[key]["revocation_reason"] = reason
        _save_to_file()
        print(f"🚫 Revoked API key ({key[:6]}...) at {now.isoformat()} — Reason: {reason}")
        return True
    return False

def is_valid_api_key(key: str) -> bool:
    """
    Checks if a key exists, is active, and updates its last_used_at timestamp.
    """
    if key in API_KEY_STORE and API_KEY_STORE[key]["active"]:
        API_KEY_STORE[key]["last_used_at"] = datetime.utcnow().isoformat()
        _save_to_file()
        return True
    return False

def list_keys(include_inactive: bool = True):
    """
    Returns all stored keys and metadata (optionally filtering inactive ones).
    """
    if include_inactive:
        return API_KEY_STORE
    return {k: v for k, v in API_KEY_STORE.items() if v.get("active", False)}

# ============================================================
# 🚀 Load stored keys at startup
# ============================================================
_load_from_file()
