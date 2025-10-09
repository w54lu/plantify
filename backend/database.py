from sqlmodel import create_engine, Session
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE_URL = f"sqlite:///{os.path.join(BASE_DIR, 'database.db')}"

# Add connect_args={"check_same_thread": False} for SQLite
engine = create_engine(
    DATABASE_URL, 
    echo=True, 
    connect_args={"check_same_thread": False}
)

def get_session():
    with Session(engine) as session:
        yield session
