"""
AES Encryption utility for securing sensitive data in the database.
"""
import os
from cryptography.fernet import Fernet
from dotenv import load_dotenv

load_dotenv()


class DataEncryption:
    """Handles encryption and decryption of sensitive data using AES."""
    
    def __init__(self):
        """Initialize encryption with a secret key from environment variables."""
        # Get encryption key from .env or generate one
        encryption_key = os.getenv('ENCRYPTION_KEY')
        
        if not encryption_key:
            # Generate a new key if not found
            encryption_key = Fernet.generate_key().decode()
            print(f"⚠️ WARNING: No ENCRYPTION_KEY found in .env file.")
            print(f"Generated new key: {encryption_key}")
            print("Add this to your .env file: ENCRYPTION_KEY={encryption_key}")
        
        # Convert string key to bytes if needed
        if isinstance(encryption_key, str):
            encryption_key = encryption_key.encode()
            
        self.cipher = Fernet(encryption_key)
    
    def encrypt(self, plaintext: str) -> str:
        """
        Encrypt a plaintext string.
        
        Args:
            plaintext: The text to encrypt
            
        Returns:
            Encrypted text as a string
        """
        if not plaintext:
            return ""
        
        # Convert to bytes, encrypt, then convert back to string
        encrypted_bytes = self.cipher.encrypt(plaintext.encode('utf-8'))
        return encrypted_bytes.decode('utf-8')
    
    def decrypt(self, encrypted_text: str) -> str:
        """
        Decrypt an encrypted string.
        
        Args:
            encrypted_text: The encrypted text
            
        Returns:
            Decrypted plaintext string
        """
        if not encrypted_text:
            return ""
        
        try:
            # Convert to bytes, decrypt, then convert back to string
            decrypted_bytes = self.cipher.decrypt(encrypted_text.encode('utf-8'))
            return decrypted_bytes.decode('utf-8')
        except Exception as e:
            print(f"❌ Decryption error: {e}")
            return ""
    
    def encrypt_dict(self, data: dict, fields_to_encrypt: list) -> dict:
        """
        Encrypt specific fields in a dictionary.
        
        Args:
            data: Dictionary containing data
            fields_to_encrypt: List of field names to encrypt
            
        Returns:
            Dictionary with encrypted fields
        """
        encrypted_data = data.copy()
        for field in fields_to_encrypt:
            if field in encrypted_data and encrypted_data[field]:
                encrypted_data[field] = self.encrypt(str(encrypted_data[field]))
        return encrypted_data
    
    def decrypt_dict(self, data: dict, fields_to_decrypt: list) -> dict:
        """
        Decrypt specific fields in a dictionary.
        
        Args:
            data: Dictionary containing encrypted data
            fields_to_decrypt: List of field names to decrypt
            
        Returns:
            Dictionary with decrypted fields
        """
        decrypted_data = data.copy()
        for field in fields_to_decrypt:
            if field in decrypted_data and decrypted_data[field]:
                decrypted_data[field] = self.decrypt(decrypted_data[field])
        return decrypted_data


# Example usage
if __name__ == "__main__":
    encryptor = DataEncryption()
    
    # Test encryption
    sensitive_data = "This is a sensitive prompt with PII data"
    encrypted = encryptor.encrypt(sensitive_data)
    decrypted = encryptor.decrypt(encrypted)
    
    print(f"Original: {sensitive_data}")
    print(f"Encrypted: {encrypted}")
    print(f"Decrypted: {decrypted}")
    print(f"Match: {sensitive_data == decrypted}")
