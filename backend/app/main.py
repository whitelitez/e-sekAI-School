from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import init_db
from .routers import auth
from .routers import curriculum
from .routers import attendance

app = FastAPI()

# CORS setup
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create the SQLite tables on startup
@app.on_event("startup")
def on_startup():
    init_db()

# 🚀 Register the Auth routes
app.include_router(
    auth.router,
    prefix="/v1/auth",
    tags=["auth"],
)

# 🚀 Register the Curriculum routes
app.include_router(
    curriculum.router,
    prefix="/v1/curriculum",
    tags=["curriculum"],
)

app.include_router(
    attendance.router,
    prefix="/v1/attendance",
    tags=["attendance"],
)

# A simple root endpoint
@app.get("/")
def read_root():
    return {"message": "Hello, e-sekAI School GK!"}
#test