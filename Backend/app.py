import uvicorn

from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware

from api.connections.database_connection import (
    setup_engine_and_session,
    create_all_tables,
    async_disconnect,
)

from api.routers import authentication ,shorten, redirect, list_urls

# for authentication
from api.auth.dependency import get_current_user

async def lifespan(app: FastAPI):
    await setup_engine_and_session()
    await create_all_tables()
    yield
    await async_disconnect()

app = FastAPI(title="SalesAgent",lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(authentication.router)
app.include_router(redirect.router)
app.include_router(shorten.router, dependencies=[Depends(get_current_user)])
app.include_router(list_urls.router)

@app.get("/")
def read_root():
    return {"message": "You are admin"}

if __name__ == "__main__":
    uvicorn.run(app="app:app",host="0.0.0.0", port=8000, reload=False)