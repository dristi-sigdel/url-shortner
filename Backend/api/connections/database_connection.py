import os
from dotenv import load_dotenv

from typing import Any, AsyncGenerator, Optional
from sqlalchemy.ext.asyncio import (
    create_async_engine,
    async_sessionmaker,
)
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from api.connections.database_creation import Base
from api.configs.database_config import DatabaseConfig

load_dotenv()

# Globals
engine: Optional[Any] = None
async_session: Optional[async_sessionmaker] = None

async def setup_engine_and_session() -> None:

    global engine, async_session

    db_url = DatabaseConfig.build_url()

    try:
        engine = create_async_engine(db_url, echo=False, future=True)
        async_session = async_sessionmaker(bind=engine, expire_on_commit=False)
        print("Connected to SQLite database.")

    except Exception as e:
        print(f"Error setting up engine: {e}")
        raise

async def create_all_tables() -> None:

    if not engine:
        raise ConnectionError("Engine not set up. Call setup_engine_and_session() first.")

    try:
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        print("Tables ensured/created.")
    except Exception as e:
        print(f"Error creating tables: {e}")
        raise

async def check_connection() -> None:

    if not engine:
        raise ConnectionError("Engine not set up.")

    try:
        async with engine.connect() as conn:
            await conn.execute(text("SELECT 1"))
            print("Connection check passed.")
    except Exception as e:
        print(f"DB connection check failed: {e}")
        raise

async def get_async_db_session() -> AsyncGenerator[Any, None]:

    if not async_session:
        raise ConnectionError("Not connected to database. Call setup_engine_and_session() first.")

    async with async_session() as session:
        try:
            yield session
        except SQLAlchemyError as e:
            await session.rollback()
            raise ConnectionError(f"Database session error: {str(e)}") from e
        except Exception:
            raise

async def async_disconnect() -> bool:

    global engine

    try:
        if engine:
            await engine.dispose()
            engine = None

        print("Disconnected from database.")
        return True
    except Exception as e:
        print(f"Async disconnection error: {e}")
        return False