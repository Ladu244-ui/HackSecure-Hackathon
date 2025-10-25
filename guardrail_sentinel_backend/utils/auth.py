# utils/auth.py
import jwt
import bcrypt
from datetime import datetime, timedelta
from fastapi import HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from typing import Optional, Dict
import os

# JWT Configuration
<<<<<<< HEAD
SECRET_KEY = os.getenv("JWT_SECRET_KEY", "your-secret-key-change-in-production")
=======
SECRET_KEY = os.getenv("JWT_SECRET_KEY", "lirabhbhkvsVBIVCAJS")
>>>>>>> a4d06843f963a11f95499d601c9e0a70003ed338
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

security = HTTPBearer()

# Mock user database (replace with real database)
USERS_DB = {
    "admin": {
        "username": "admin",
        "password_hash": bcrypt.hashpw("admin123".encode(), bcrypt.gensalt()),
        "role": "admin",
        "permissions": ["read", "write", "audit", "admin"]
    },
    "analyst": {
        "username": "analyst", 
        "password_hash": bcrypt.hashpw("analyst123".encode(), bcrypt.gensalt()),
        "role": "analyst",
        "permissions": ["read", "audit"]
    },
    "viewer": {
        "username": "viewer",
        "password_hash": bcrypt.hashpw("viewer123".encode(), bcrypt.gensalt()),
        "role": "viewer", 
        "permissions": ["read"]
    }
}

class AuthManager:
    @staticmethod
    def verify_password(password: str, password_hash: bytes) -> bool:
        """Verify password against hash"""
        return bcrypt.checkpw(password.encode(), password_hash)
    
    @staticmethod
    def authenticate_user(username: str, password: str) -> Optional[Dict]:
        """Authenticate user credentials"""
        user = USERS_DB.get(username)
        if not user:
            return None
        
        if not AuthManager.verify_password(password, user["password_hash"]):
            return None
            
        return user
    
    @staticmethod
    def create_access_token(username: str, role: str, permissions: list) -> str:
        """Create JWT access token"""
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        payload = {
            "sub": username,
            "role": role,
            "permissions": permissions,
            "exp": expire,
            "iat": datetime.utcnow()
        }
        return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)
    
    @staticmethod
    def verify_token(token: str) -> Dict:
        """Verify and decode JWT token"""
        try:
            payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
            username = payload.get("sub")
            if username is None:
                raise HTTPException(status_code=401, detail="Invalid token")
            return payload
        except jwt.ExpiredSignatureError:
            raise HTTPException(status_code=401, detail="Token expired")
        except jwt.JWTError:
            raise HTTPException(status_code=401, detail="Invalid token")

# Dependency for protected routes
async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> Dict:
    """Get current user from JWT token"""
    token = credentials.credentials
    return AuthManager.verify_token(token)

# Role-based permission decorators
def require_permission(required_permission: str):
    """Decorator to require specific permission"""
    def permission_dependency(current_user: Dict = Depends(get_current_user)) -> Dict:
        if required_permission not in current_user.get("permissions", []):
            raise HTTPException(
                status_code=403, 
                detail=f"Permission '{required_permission}' required"
            )
        return current_user
    return permission_dependency

def require_role(required_role: str):
    """Decorator to require specific role"""
    def role_dependency(current_user: Dict = Depends(get_current_user)) -> Dict:
        if current_user.get("role") != required_role:
            raise HTTPException(
                status_code=403,
                detail=f"Role '{required_role}' required"
            )
        return current_user
    return role_dependency

# Login endpoint functionality
class LoginRequest:
    def __init__(self, username: str, password: str):
        self.username = username
        self.password = password

async def login_user(username: str, password: str) -> Dict:
    """Login user and return token"""
    user = AuthManager.authenticate_user(username, password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = AuthManager.create_access_token(
        username=user["username"],
        role=user["role"],
        permissions=user["permissions"]
    )
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "expires_in": ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        "user": {
            "username": user["username"],
            "role": user["role"],
            "permissions": user["permissions"]
        }
    }