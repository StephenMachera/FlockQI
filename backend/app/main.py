import os
from datetime import datetime, timezone
from typing import Literal, Optional

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

from .data import AGROVETS, PRODUCTS, VETS

app = FastAPI(
    title="FlockIQ API",
    description="MVP API for FlockIQ: vet and agrovet marketplace, contact and provider sign-up.",
    version="0.1.0",
)

origins = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in origins],
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory stores for the MVP. Data is lost on restart.
CONTACT_MESSAGES: list[dict] = []
PROVIDER_APPLICATIONS: list[dict] = []


class ContactIn(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=30)
    role: Literal["farmer", "vet", "agrovet", "partner", "other"] = "farmer"
    message: str = Field(min_length=5, max_length=2000)


class ProviderIn(BaseModel):
    type: Literal["vet", "agrovet"]
    name: str = Field(min_length=2, max_length=120)
    phone: str = Field(min_length=7, max_length=30)
    email: Optional[EmailStr] = None
    location: str = Field(min_length=2, max_length=120)
    details: Optional[str] = Field(default=None, max_length=1000)


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


@app.get("/api/health")
def health():
    return {"status": "ok", "time": _now()}


@app.get("/api/vets")
def list_vets(
    q: Optional[str] = Query(default=None, description="Search name, specialty or location"),
    county: Optional[str] = None,
    available: Optional[bool] = None,
):
    results = VETS
    if q:
        ql = q.lower()
        results = [
            v for v in results
            if ql in v["name"].lower() or ql in v["specialty"].lower() or ql in v["location"].lower()
        ]
    if county:
        results = [v for v in results if v["county"].lower() == county.lower()]
    if available is not None:
        results = [v for v in results if v["available"] == available]
    return results


@app.get("/api/vets/{vet_id}")
def get_vet(vet_id: int):
    for v in VETS:
        if v["id"] == vet_id:
            return v
    raise HTTPException(status_code=404, detail="Vet not found")


@app.get("/api/agrovets")
def list_agrovets(county: Optional[str] = None):
    results = AGROVETS
    if county:
        results = [a for a in results if a["county"].lower() == county.lower()]
    return [
        {**a, "products": [p for p in PRODUCTS if p["agrovet_id"] == a["id"]]}
        for a in results
    ]


@app.get("/api/products")
def list_products(q: Optional[str] = None, category: Optional[str] = None):
    agrovets = {a["id"]: a for a in AGROVETS}
    results = PRODUCTS
    if q:
        results = [p for p in results if q.lower() in p["name"].lower()]
    if category:
        results = [p for p in results if p["category"].lower() == category.lower()]
    return [
        {**p, "agrovet": {k: agrovets[p["agrovet_id"]][k] for k in ("id", "name", "location", "phone", "whatsapp")}}
        for p in results
    ]


@app.get("/api/counties")
def list_counties():
    return sorted({v["county"] for v in VETS} | {a["county"] for a in AGROVETS})


@app.post("/api/contact", status_code=201)
def create_contact(body: ContactIn):
    record = {"id": len(CONTACT_MESSAGES) + 1, **body.model_dump(), "created_at": _now()}
    CONTACT_MESSAGES.append(record)
    return {"ok": True, "id": record["id"], "message": "Thanks, we will get back to you soon."}


@app.post("/api/providers/apply", status_code=201)
def apply_provider(body: ProviderIn):
    record = {
        "id": len(PROVIDER_APPLICATIONS) + 1,
        **body.model_dump(),
        "status": "pending_review",
        "created_at": _now(),
    }
    PROVIDER_APPLICATIONS.append(record)
    return {"ok": True, "id": record["id"], "status": record["status"]}
