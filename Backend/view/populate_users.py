import asyncio
import os
from dotenv import load_dotenv

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from passlib.context import CryptContext

from api.models.users import User
import api.connections.database_connection as db

# password hashing context (bcrypt is strong)
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

load_dotenv()

username = os.getenv('default_username')
password = os.getenv('default_password')

async def create_default_user():
    async with db.async_session() as session:
        # check if admin user already exists
        result = await session.execute(select(User).where(User.username == username))
        existing_user = result.scalars().first()

        if existing_user:
            print("✅ Admin user already exists.")
            return

        # hash password
        hashed_password = pwd_context.hash(password)

        # create new admin
        admin = User(username=username, password=hashed_password)

        session.add(admin)
        await session.commit()
        print(f"🎉 Default admin user created with username={username} and password={password}")

async def populate_users():
    # Setup DB engine + session
    await db.setup_engine_and_session()

    # Ensure all tables exist
    await db.create_all_tables()

    # Create default admin
    await create_default_user()

    # Optional: test connection
    await db.check_connection()


if __name__ == "__main__":
    asyncio.run(populate_users())
