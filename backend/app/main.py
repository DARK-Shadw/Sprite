from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import sprite_routes, palette_routes

app = FastAPI(
    title="Pixel Art Sprite Editor API",
    description="Backend API for creating, editing, and visualizing pixel art sprites",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(sprite_routes.router)
app.include_router(palette_routes.router)


@app.get("/health")
def health_check():
    """Health check endpoint."""
    return {"status": "ok", "version": "1.0.0"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
