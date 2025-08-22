import os
from dotenv import load_dotenv

load_dotenv()

class DatabaseConfig:
    NAME = os.getenv("DB_NAME", "shortener.db")
    ENGINE = "sqlite+aiosqlite"

    @classmethod
    def build_url(cls) -> str:
        # SQLite connection URL
        return f"{cls.ENGINE}:///{cls.NAME}"
