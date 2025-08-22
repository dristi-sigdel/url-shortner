import os
from typing import Optional
from fastapi import APIRouter, Depends, Query

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, outerjoin

from api.models.urls import URL
from api.models.users import User
from api.connections import get_db
from api.auth.dependency import get_current_user

router = APIRouter(prefix="/urls",tags=["List Urls"])

@router.get("/")
async def list_urls(
    skip: int = 0,
    limit: int = Query(100, le=1000),
    short_key: Optional[str] = None,
    user: int = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    join_condition = outerjoin(User, URL, User.id == URL.user_id)
    stmt = (select(URL)
            .select_from(join_condition)
            .offset(skip)
            .limit(limit)
        )
    count_stmt = select(func.count()).select_from(join_condition)


    def apply_filters(q):
        q = q.where(URL.user_id == user.get("user_id"))
        if short_key:
            q = q.where(URL.short_key == short_key)
        return q
    
    stmt = apply_filters(stmt)
    count_stmt = apply_filters(count_stmt)

    result = await db.execute(stmt)
    items = result.scalars().all()
    total = (await db.execute(count_stmt)).scalar_one()

    return {
        "code": "SUCCESS",
        "data": {
            "total": total,
            "items": items,
        },
        "message": "Documents fetched successfully"
    }