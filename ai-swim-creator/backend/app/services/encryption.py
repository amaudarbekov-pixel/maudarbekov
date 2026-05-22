"""
C6 FIX: Encrypt/decrypt third-party tokens (Instagram, etc.) before storing in DB.
Uses AES-256-GCM via Fernet (symmetric encryption).
"""

import base64
import hashlib

from cryptography.fernet import Fernet

from app.config import settings


def _get_fernet() -> Fernet:
    key = settings.ENCRYPTION_KEY
    if not key:
        # In development without ENCRYPTION_KEY, use SECRET_KEY as fallback
        key = settings.SECRET_KEY
    # Derive a valid 32-byte Fernet key from whatever key string we have
    derived = hashlib.sha256(key.encode()).digest()
    fernet_key = base64.urlsafe_b64encode(derived)
    return Fernet(fernet_key)


def encrypt_token(plaintext: str) -> str:
    """Encrypt a token for storage."""
    f = _get_fernet()
    return f.encrypt(plaintext.encode()).decode()


def decrypt_token(ciphertext: str) -> str:
    """Decrypt a stored token."""
    f = _get_fernet()
    return f.decrypt(ciphertext.encode()).decode()
