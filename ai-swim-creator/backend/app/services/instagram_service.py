"""
Instagram Graph API integration service.

MOCK_MODE = True: Returns simulated responses for development/testing.
When MOCK_MODE = False, each function contains TODO comments showing
what the real Instagram Graph API calls would look like.
"""

import asyncio
import random
from datetime import datetime, timedelta, timezone

MOCK_MODE = True

# Instagram Graph API base URL (used when MOCK_MODE is False)
# GRAPH_API_URL = "https://graph.instagram.com"
# GRAPH_API_VERSION = "v18.0"


async def get_auth_url(app_id: str, redirect_uri: str) -> str:
    """
    Generate the Instagram OAuth authorization URL.

    In production, this constructs the real OAuth URL:
    TODO: return (
        f"https://api.instagram.com/oauth/authorize"
        f"?client_id={app_id}"
        f"&redirect_uri={redirect_uri}"
        f"&scope=instagram_basic,instagram_content_publish,instagram_manage_insights"
        f"&response_type=code"
    )
    """
    await asyncio.sleep(0.1)
    return (
        f"https://api.instagram.com/oauth/authorize"
        f"?client_id={app_id}"
        f"&redirect_uri={redirect_uri}"
        f"&scope=instagram_basic,instagram_content_publish"
        f"&response_type=code"
        f"&mock=true"
    )


async def exchange_code(code: str) -> dict:
    """
    Exchange the OAuth authorization code for an access token.

    TODO (real implementation):
        async with httpx.AsyncClient() as client:
            # Step 1: Exchange code for short-lived token
            resp = await client.post("https://api.instagram.com/oauth/access_token", data={
                "client_id": settings.INSTAGRAM_APP_ID,
                "client_secret": settings.INSTAGRAM_APP_SECRET,
                "grant_type": "authorization_code",
                "redirect_uri": settings.INSTAGRAM_REDIRECT_URI,
                "code": code,
            })
            short_lived = resp.json()

            # Step 2: Exchange short-lived token for long-lived token
            resp = await client.get(
                f"https://graph.instagram.com/access_token"
                f"?grant_type=ig_exchange_token"
                f"&client_secret={settings.INSTAGRAM_APP_SECRET}"
                f"&access_token={short_lived['access_token']}"
            )
            long_lived = resp.json()
            return {
                "access_token": long_lived["access_token"],
                "user_id": short_lived["user_id"],
                "username": <fetched from profile>,
            }
    """
    await asyncio.sleep(0.8)

    if MOCK_MODE:
        return {
            "access_token": f"IGQVJ{code[:8]}mock_token_{''.join(random.choices('abcdefghijklmnop0123456789', k=32))}",
            "user_id": f"1789569566{random.randint(1000, 9999)}",
            "username": "swim_creator_athlete",
            "expires_in": 5184000,  # 60 days
        }

    raise NotImplementedError("Real Instagram API integration not yet implemented")


async def get_instagram_profile(access_token: str) -> dict:
    """
    Fetch the Instagram user profile.

    TODO (real implementation):
        async with httpx.AsyncClient() as client:
            resp = await client.get(
                f"{GRAPH_API_URL}/me",
                params={
                    "fields": "id,username,account_type,media_count,followers_count,profile_picture_url",
                    "access_token": access_token,
                }
            )
            return resp.json()
    """
    await asyncio.sleep(0.5)

    if MOCK_MODE:
        return {
            "username": "swim_creator_athlete",
            "followers_count": 12450,
            "media_count": 342,
            "profile_picture_url": "https://placehold.co/150x150/1a1a2e/00d4ff?text=SC",
            "account_type": "BUSINESS",
        }

    raise NotImplementedError("Real Instagram API integration not yet implemented")


async def publish_photo(access_token: str, ig_user_id: str, image_url: str, caption: str) -> dict:
    """
    Publish a photo to Instagram.

    TODO (real implementation):
        async with httpx.AsyncClient() as client:
            # Step 1: Create media container
            resp = await client.post(
                f"{GRAPH_API_URL}/{ig_user_id}/media",
                params={
                    "image_url": image_url,
                    "caption": caption,
                    "access_token": access_token,
                }
            )
            creation_id = resp.json()["id"]

            # Step 2: Publish the container
            resp = await client.post(
                f"{GRAPH_API_URL}/{ig_user_id}/media_publish",
                params={
                    "creation_id": creation_id,
                    "access_token": access_token,
                }
            )
            media_id = resp.json()["id"]

            # Step 3: Get permalink
            resp = await client.get(
                f"{GRAPH_API_URL}/{media_id}",
                params={"fields": "permalink", "access_token": access_token}
            )
            return {"id": media_id, "permalink": resp.json()["permalink"]}
    """
    await asyncio.sleep(1.0)

    if MOCK_MODE:
        mock_id = f"1789569566{random.randint(100000, 999999)}"
        mock_shortcode = "".join(random.choices("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-", k=11))
        return {
            "id": mock_id,
            "permalink": f"https://www.instagram.com/p/{mock_shortcode}/",
        }

    raise NotImplementedError("Real Instagram API integration not yet implemented")


async def publish_reel(access_token: str, ig_user_id: str, video_url: str, caption: str) -> dict:
    """
    Publish a reel (video) to Instagram.

    TODO (real implementation):
        async with httpx.AsyncClient() as client:
            # Step 1: Create reel container
            resp = await client.post(
                f"{GRAPH_API_URL}/{ig_user_id}/media",
                params={
                    "video_url": video_url,
                    "caption": caption,
                    "media_type": "REELS",
                    "access_token": access_token,
                }
            )
            creation_id = resp.json()["id"]

            # Step 2: Poll until processing is complete
            # while status != "FINISHED": await asyncio.sleep(5); check status

            # Step 3: Publish the container
            resp = await client.post(
                f"{GRAPH_API_URL}/{ig_user_id}/media_publish",
                params={"creation_id": creation_id, "access_token": access_token}
            )
            return {"id": resp.json()["id"], "permalink": ...}
    """
    await asyncio.sleep(1.0)

    if MOCK_MODE:
        mock_id = f"1789569566{random.randint(100000, 999999)}"
        mock_shortcode = "".join(random.choices("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-", k=11))
        return {
            "id": mock_id,
            "permalink": f"https://www.instagram.com/reel/{mock_shortcode}/",
        }

    raise NotImplementedError("Real Instagram API integration not yet implemented")


async def get_media_insights(access_token: str, media_id: str) -> dict:
    """
    Fetch insights/analytics for a specific media post.

    TODO (real implementation):
        async with httpx.AsyncClient() as client:
            resp = await client.get(
                f"{GRAPH_API_URL}/{media_id}/insights",
                params={
                    "metric": "reach,impressions,engagement,saved,shares",
                    "access_token": access_token,
                }
            )
            data = resp.json()["data"]
            return {item["name"]: item["values"][0]["value"] for item in data}
    """
    await asyncio.sleep(0.5)

    if MOCK_MODE:
        return {
            "reach": random.randint(800, 2500),
            "impressions": random.randint(2000, 5000),
            "engagement": random.randint(80, 300),
            "saves": random.randint(20, 100),
            "shares": random.randint(10, 60),
        }

    raise NotImplementedError("Real Instagram API integration not yet implemented")


async def refresh_token(access_token: str) -> dict:
    """
    Refresh a long-lived Instagram access token.

    TODO (real implementation):
        async with httpx.AsyncClient() as client:
            resp = await client.get(
                f"{GRAPH_API_URL}/refresh_access_token",
                params={
                    "grant_type": "ig_refresh_token",
                    "access_token": access_token,
                }
            )
            return resp.json()  # {"access_token": "...", "token_type": "bearer", "expires_in": 5184000}
    """
    await asyncio.sleep(0.5)

    if MOCK_MODE:
        new_token = f"IGQVJ_refreshed_{''.join(random.choices('abcdefghijklmnop0123456789', k=32))}"
        return {
            "access_token": new_token,
            "token_type": "bearer",
            "expires_in": 5184000,  # 60 days
            "expires_at": (datetime.now(timezone.utc) + timedelta(days=60)).isoformat(),
        }

    raise NotImplementedError("Real Instagram API integration not yet implemented")
