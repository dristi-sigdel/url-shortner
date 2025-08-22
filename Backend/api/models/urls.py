from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from api.connections.database_creation import Base

class URL(Base):
    __tablename__ = "urls"

    id = Column(Integer, primary_key=True, index=True)
    original_url = Column(String, nullable=False)
    short_key = Column(String, unique=True, index=True)
    clicks = Column(Integer, default=0)

    # ForeignKey linking to User
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)

    # Relationship back to User
    user = relationship("User", back_populates="urls")
