import psycopg2
from psycopg2.extras import RealDictCursor

# PostgreSQL connection utility
def get_connection():
    return psycopg2.connect(
        dbname="hospital_db",
        user="Postgresql",
        password="Ppvijr*1824*",
        host="localhost",
        port=5432
    )

def fetch_data(query: str):
    with get_connection() as conn:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(query)
            return cur.fetchall()
import psycopg2
from psycopg2.extras import RealDictCursor

# PostgreSQL connection utility

def get_connection():
    return psycopg2.connect(
        dbname="hospital_db",
        user="Postgresql",
        password="Ppvijr*1824*",
        host="localhost",
        port=5432
    )

def fetch_data(query: str):
    with get_connection() as conn:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(query)
            return cur.fetchall()
