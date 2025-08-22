from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from fastapi.responses import RedirectResponse

from api import models
from api.connections import get_db

router = APIRouter(tags=["Redirect"])

@router.get("/{short_key}")
async def redirect_url(short_key: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(models.URL).filter(models.URL.short_key == short_key))
    db_url = result.scalar_one_or_none()

    if not db_url:
        raise HTTPException(status_code=404, detail="URL not found")

    db_url.clicks += 1
    await db.commit()

    return RedirectResponse(db_url.original_url)