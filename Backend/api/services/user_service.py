from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from api.models import User

class UserService:
    def __init__(self, db: AsyncSession):
        self.db = db
    
    async def get_user_by_username(self, username: str):
        stmt = select(User).filter(User.username == username)
        result = await self.db.execute(stmt)
        user = result.scalar_one_or_none()
        return user