import asyncio
import os
from dotenv import load_dotenv
from sqlalchemy.future import select

import api.connections.database_connection as db
from api.models.urls import URL

load_dotenv()
BASE_URL = os.getenv('BACKEND_URL', "http://localhost:8000")

async def show_all_users():
    async with db.async_session() as session:
        result = await session.execute(select(URL))
        url_obj = result.scalars().all()

        if not url_obj:
            print("No users found in the database.")
            return

        print("🗂 Users in database:")
        for url in url_obj:
            print(f"- ID: {url.id}, Original: {url.original_url}, Short: {BASE_URL}/{url.short_key}, clicks: {url.clicks}")


async def show_urls():
    # Setup DB engine + session
    await db.setup_engine_and_session()

    # Ensure tables exist (optional, safe)
    await db.create_all_tables()

    # Show all users
    await show_all_users()


if __name__ == "__main__":
    asyncio.run(show_urls())
