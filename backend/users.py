import pymysql
from dotenv import load_dotenv
import os

def get_connection():
    #  LOAD FILE ENC
    load_dotenv()
    # PARAMETER CONFIG CONNECTED
    DB_CONFIG = {
    "host": os.getenv("host"),
    "user": os.getenv("user"),
    "password": os.getenv("password"),
    "database": os.getenv("database"),
    "port": int(os.getenv("port", 3306)),
    }

    conn = pymysql.connect(**DB_CONFIG)
    return conn
    

# -----------------------------
# ✅ SELECT
# -----------------------------
def get_email(email):
    try:
        conn = get_connection()
        cursor = conn.cursor()
        sql = "SELECT * FROM users WHERE EMAIL= %s;"
        cursor.execute(sql,(email))
        data = cursor.fetchall()
        if data:
            return True, data 
        else:
            return True, None
    except Exception as e:
        return False, str(e)
    finally:
        cursor.close()
        conn.close()
        
        
        
# -----------------------------
# ✅ INSERT
# -----------------------------
def add_users(name, email, password):
    try:
        conn = get_connection()
        cursor = conn.cursor()
        sql = """INSERT INTO users 
        (`NAME`, `EMAIL`, `PASSWORD`, `ROLE`)
        VALUES (%s,%s,%s,%s)
        """
        cursor.execute(sql,(name, email, password, 1))
        conn.commit()
        return True, "register success"
    except Exception as e:
        return False, str(e)
    finally:
        cursor.close()
        conn.close()
