from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


if __name__=='__main__':
    password = 'admin@123'
    hashpw = get_password_hash(password)
    print(f"Plain: {password}, hashed: ", hashpw)
