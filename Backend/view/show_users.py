import asyncio
from sqlalchemy.future import select

import api.connections.database_connection as db
from api.models.users import User


async def show_all_users():
    async with db.async_session() as session:
        result = await session.execute(select(User))
        users = result.scalars().all()

        if not users:
            print("No users found in the database.")
            return

        print("🗂 Users in database:")
        for user in users:
            print(f"- ID: {user.id}, Username: {user.username}, Password Hash: {user.password}")


async def show_users():
    # Setup DB engine + session
    await db.setup_engine_and_session()

    # Ensure tables exist (optional, safe)
    await db.create_all_tables()

    # Show all users
    await show_all_users()


if __name__ == "__main__":
    asyncio.run(show_users())
