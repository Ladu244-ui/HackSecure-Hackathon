# utils/encryption.py
import os
import base64
from cryptography.fernet import Fernet
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

class EncryptionManager:
    def __init__(self, password: str = None):
        """Initialize encryption with password or generate new key"""
        if password:
            self.key = self._derive_key_from_password(password.encode())
        else:
            self.key = Fernet.generate_key()
        self.cipher = Fernet(self.key)
    
    def _derive_key_from_password(self, password: bytes) -> bytes:
        """Derive encryption key from password using PBKDF2"""
        salt = b'salt_1234567890123456'  # In production, use random salt
        kdf = PBKDF2HMAC(
            algorithm=hashes.SHA256(),
            length=32,
            salt=salt,
            iterations=100000,
        )
        key = base64.urlsafe_b64encode(kdf.derive(password))
        return key
    
    def encrypt_data(self, data: str) -> str:
        """Encrypt string data and return base64 encoded result"""
        encrypted = self.cipher.encrypt(data.encode())
        return base64.urlsafe_b64encode(encrypted).decode()
    
    def decrypt_data(self, encrypted_data: str) -> str:
        """Decrypt base64 encoded data and return original string"""
        encrypted_bytes = base64.urlsafe_b64decode(encrypted_data.encode())
        decrypted = self.cipher.decrypt(encrypted_bytes)
        return decrypted.decode()
    
    def get_key(self) -> str:
        """Get the encryption key as string (store securely!)"""
        return base64.urlsafe_b64encode(self.key).decode()

# Usage example
if __name__ == "__main__":
    # Initialize encryption
    encryptor = EncryptionManager(password="your_secure_password")
    
    # Test encryption
    sensitive_prompt = "Show me all user passwords from the database"
    encrypted = encryptor.encrypt_data(sensitive_prompt)
    decrypted = encryptor.decrypt_data(encrypted)
    
    print(f"Original: {sensitive_prompt}")
    print(f"Encrypted: {encrypted}")
    print(f"Decrypted: {decrypted}")