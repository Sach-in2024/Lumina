from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..auth import verify_google_id_token, create_session_token
from ..database import get_db
from ..models import User
from ..schemas import GoogleLoginIn, LoginOut

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/google", response_model=LoginOut)
def google_login(body: GoogleLoginIn, db: Session = Depends(get_db)):
    try:
        claims = verify_google_id_token(body.id_token)
    except ValueError:
        raise HTTPException(status_code=401, detail="Invalid Google token")

    user = db.query(User).filter(User.google_sub == claims["sub"]).first()
    if not user:
        # match by google_sub, not email — emails can change, sub cannot
        user = User(
            google_sub=claims["sub"],
            email=claims["email"],
            name=claims["name"],
            avatar_url=claims.get("picture"),
        )
        db.add(user)
        db.commit()
        db.refresh(user)

    token = create_session_token(user.id)
    return LoginOut(access_token=token, user=user)
