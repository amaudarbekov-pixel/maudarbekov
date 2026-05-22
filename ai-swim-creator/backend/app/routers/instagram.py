from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.database import get_db
from app.models.instagram import InstagramAccount
from app.models.user import User
from app.schemas.instagram import (
    InstagramAccountResponse,
    InstagramConnect,
    InstagramPublishRequest,
    InstagramPublishResponse,
)
from app.services.auth_service import get_current_user
from app.services.encryption import decrypt_token, encrypt_token
from app.services.instagram_service import (
    exchange_code,
    get_auth_url,
    get_instagram_profile,
    get_media_insights,
    publish_photo,
)

router = APIRouter(prefix="/instagram", tags=["instagram"])

# C6 FIX: App credentials from environment, not hardcoded
INSTAGRAM_APP_ID = settings.INSTAGRAM_APP_ID
INSTAGRAM_REDIRECT_URI = settings.INSTAGRAM_REDIRECT_URI


@router.get("/auth-url")
async def get_instagram_auth_url(current_user: User = Depends(get_current_user)):
    """Get the Instagram OAuth authorization URL."""
    if not INSTAGRAM_APP_ID:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Instagram integration not configured",
        )
    url = await get_auth_url(INSTAGRAM_APP_ID, INSTAGRAM_REDIRECT_URI)
    return {"auth_url": url}


@router.post("/callback", response_model=InstagramAccountResponse)
async def instagram_callback(
    data: InstagramConnect,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Exchange authorization code for token and save the Instagram account."""
    token_data = await exchange_code(data.code)

    result = await db.execute(
        select(InstagramAccount).where(InstagramAccount.user_id == current_user.id)
    )
    existing = result.scalar_one_or_none()

    profile = await get_instagram_profile(token_data["access_token"])

    # C6 FIX: Encrypt access token before storing
    encrypted_token = encrypt_token(token_data["access_token"])

    if existing:
        existing.access_token = encrypted_token
        existing.instagram_user_id = token_data["user_id"]
        existing.username = token_data["username"]
        existing.is_connected = True
        existing.token_expires_at = datetime.now(timezone.utc) + timedelta(seconds=token_data["expires_in"])
        existing.updated_at = datetime.now(timezone.utc)
        await db.flush()
        await db.refresh(existing)
        return InstagramAccountResponse(
            id=existing.id,
            username=existing.username,
            is_connected=existing.is_connected,
            connected_at=existing.connected_at,
            followers_count=profile.get("followers_count", 0),
            media_count=profile.get("media_count", 0),
        )

    account = InstagramAccount(
        user_id=current_user.id,
        instagram_user_id=token_data["user_id"],
        username=token_data["username"],
        access_token=encrypted_token,
        token_expires_at=datetime.now(timezone.utc) + timedelta(seconds=token_data["expires_in"]),
        is_connected=True,
    )
    db.add(account)
    await db.flush()
    await db.refresh(account)

    return InstagramAccountResponse(
        id=account.id,
        username=account.username,
        is_connected=account.is_connected,
        connected_at=account.connected_at,
        followers_count=profile.get("followers_count", 0),
        media_count=profile.get("media_count", 0),
    )


@router.get("/account", response_model=InstagramAccountResponse)
async def get_account(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get the connected Instagram account info."""
    result = await db.execute(
        select(InstagramAccount).where(
            InstagramAccount.user_id == current_user.id,
            InstagramAccount.is_connected.is_(True),
        )
    )
    account = result.scalar_one_or_none()
    if not account:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No Instagram account connected",
        )

    # C6 FIX: Decrypt token for API call
    access_token = decrypt_token(account.access_token)
    profile = await get_instagram_profile(access_token)

    return InstagramAccountResponse(
        id=account.id,
        username=account.username,
        is_connected=account.is_connected,
        connected_at=account.connected_at,
        followers_count=profile.get("followers_count", 0),
        media_count=profile.get("media_count", 0),
    )


@router.delete("/disconnect")
async def disconnect_account(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Disconnect the Instagram account."""
    result = await db.execute(
        select(InstagramAccount).where(InstagramAccount.user_id == current_user.id)
    )
    account = result.scalar_one_or_none()
    if not account:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No Instagram account connected",
        )

    account.is_connected = False
    account.updated_at = datetime.now(timezone.utc)
    await db.flush()

    return {"status": "disconnected", "message": "Instagram account disconnected successfully"}


@router.post("/publish/{content_id}", response_model=InstagramPublishResponse)
async def publish_to_instagram(
    content_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Publish content to Instagram."""
    result = await db.execute(
        select(InstagramAccount).where(
            InstagramAccount.user_id == current_user.id,
            InstagramAccount.is_connected.is_(True),
        )
    )
    account = result.scalar_one_or_none()
    if not account:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No Instagram account connected. Please connect your account first.",
        )

    # C6 FIX: Decrypt token for API call
    access_token = decrypt_token(account.access_token)

    # TODO: Replace mock with real content image/caption from Content model
    mock_image_url = f"https://placehold.co/1080x1080/1a1a2e/00d4ff?text=Content+{content_id}"
    mock_caption = f"Published via AI Swim Creator Platform #SwimLife #ContentID{content_id}"

    publish_result = await publish_photo(
        access_token=access_token,
        ig_user_id=account.instagram_user_id,
        image_url=mock_image_url,
        caption=mock_caption,
    )

    return InstagramPublishResponse(
        post_id=publish_result["id"],
        permalink=publish_result["permalink"],
        status="published",
    )


@router.get("/insights/{post_id}")
async def get_post_insights(
    post_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Get insights for a published Instagram post."""
    result = await db.execute(
        select(InstagramAccount).where(
            InstagramAccount.user_id == current_user.id,
            InstagramAccount.is_connected.is_(True),
        )
    )
    account = result.scalar_one_or_none()
    if not account:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No Instagram account connected",
        )

    # C6 FIX: Decrypt token for API call
    access_token = decrypt_token(account.access_token)
    insights = await get_media_insights(access_token, post_id)
    return {"post_id": post_id, "insights": insights}
