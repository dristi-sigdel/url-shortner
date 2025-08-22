from fastapi import APIRouter, Depends, HTTPException
from typing import Annotated

from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.ext.asyncio import AsyncSession

from api.connections.database_connection import get_async_db_session
from api.services.user_service import UserService
from api.auth.security import verify_password
from api.auth.jwt_token import create_access_token

router = APIRouter(tags=["Authentication"])


@router.post("/login",include_in_schema=True)
async def login_for_access_token(
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()], 
    db: AsyncSession = Depends(get_async_db_session)      ):

    user_service = UserService(db)
    user = await user_service.get_user_by_username(form_data.username)

    if not user or not verify_password(form_data.password, user.password):
        raise HTTPException(status_code=400, detail="Incorrect username or password")

    access_token = create_access_token(data={"sub": user.username,"user_id":str(user.id)})
    return {"access_token": access_token, "token_type": "bearer"}