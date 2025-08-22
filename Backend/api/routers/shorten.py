import os
from dotenv import load_dotenv
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from api import  schemas, utils
from api.models.urls import URL
from api.connections import get_db
from api.auth.dependency import get_current_user

load_dotenv()

router = APIRouter(prefix="/shorten", tags=["Shorten"])

BASE_URL = os.getenv('BACKEND_URL', "http://localhost:8000")

@router.post("/", response_model=schemas.URLInfo)
async def shorten_url(
    request: schemas.URLCreate,
    user: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)):
    short_key = utils.generate_short_key()

    original_url = str(request.url)

    db_url = URL(
        original_url=original_url,
        short_key=short_key,
        user_id= user.get("user_id"))
    db.add(db_url)
    await db.commit()
    await db.refresh(db_url)

    short_url = f"{BASE_URL}/{short_key}"
    return schemas.URLInfo(
        original_url=db_url.original_url,
        short_url=short_url,
        clicks=db_url.clicks
    )