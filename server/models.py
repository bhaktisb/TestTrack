# server/models.py
from db import get_db_connection

def insert_bug(title, description, priority, status="Open"):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO bugs (title, description, priority, status) VALUES (%s, %s, %s, %s)",
        (title, description, priority, status)
    )
    conn.commit()
    conn.close()

def get_all_bugs():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM bugs ORDER BY created_at DESC")
    bugs = cursor.fetchall()
    conn.close()
    return bugs
