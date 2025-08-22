from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from api.connections.database_creation import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    password = Column(String, nullable=False)

    # Relationship to URLs (one-to-many)
    urls = relationship("URL", back_populates="user", cascade="all, delete-orphan")
