import os
import base64
from cryptography.fernet import Fernet
from dotenv import load_dotenv

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY")
if not SECRET_KEY:
    raise ValueError("❌ SECRET_KEY is missing in .env")

SECRET_KEY = SECRET_KEY.encode() 
key = base64.urlsafe_b64encode(SECRET_KEY.ljust(32, b'0'))
fernet = Fernet(key)

def encrypt_text(text: str) -> str:
    """เข้ารหัสข้อความ"""
    return fernet.encrypt(text.encode()).decode()

def decrypt_text(encrypted_text: str) -> str:
    """ถอดรหัสข้อความ"""
    try:
        return fernet.decrypt(encrypted_text.encode()).decode()
    except Exception as e:
        raise ValueError(f"Decrypt failed: {e}")
