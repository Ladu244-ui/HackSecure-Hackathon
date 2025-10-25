import secrets
from typing import Dict
from datetime import datetime

# In-memory storage for API keys
# Key: API key string, Value: metadata
API_KEY_STORE: Dict[str, dict] = {}

def generate_api_key(owner: str = "unknown") -> str:
    """
    Generates a new API key and stores metadata
    """
    key = secrets.token_urlsafe(32)  # Secure random key
    API_KEY_STORE[key] = {
        "owner": owner,
        "created_at": datetime.utcnow(),
        "active": True
    }
    return key

def revoke_api_key(key: str) -> bool:
    """
    Deactivates an API key
    """
    if key in API_KEY_STORE:
        API_KEY_STORE[key]["active"] = False
        return True
    return False

def is_valid_api_key(key: str) -> bool:
    """
    Checks if a key exists and is active
    """
    return key in API_KEY_STORE and API_KEY_STORE[key]["active"]

def list_keys():
    """
    Returns all stored keys with metadata
    """
    return API_KEY_STORE
