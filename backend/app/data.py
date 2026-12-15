"""In-memory seed data for the MVP.

These are sample listings for demonstration only. They are not real vets,
agrovets or prices. Replace with a database once providers register.
"""

VETS = [
    {
        "id": 1,
        "name": "Dr. Achieng Otieno",
        "specialty": "Poultry health and biosecurity",
        "location": "Kiambu",
        "county": "Kiambu",
        "phone": "+254 700 000 001",
        "whatsapp": "+254700000001",
        "rating": 4.8,
        "available": True,
        "farm_visits": True,
        "consult_fee_kes": 1000,
    },
    {
        "id": 2,
        "name": "Dr. Peter Kamau",
        "specialty": "Layers and broilers, vaccination programmes",
        "location": "Thika",
        "county": "Kiambu",
        "phone": "+254 700 000 002",
        "whatsapp": "+254700000002",
        "rating": 4.6,
        "available": True,
        "farm_visits": True,
        "consult_fee_kes": 800,
    },
    {
        "id": 3,
        "name": "Dr. Fatuma Hassan",
        "specialty": "Kienyeji and improved indigenous breeds",
        "location": "Nakuru",
        "county": "Nakuru",
        "phone": "+254 700 000 003",
        "whatsapp": "+254700000003",
        "rating": 4.9,
        "available": False,
        "farm_visits": False,
        "consult_fee_kes": 700,
    },
    {
        "id": 4,
        "name": "Dr. Brian Wekesa",
        "specialty": "Disease diagnosis and post-mortem",
        "location": "Eldoret",
        "county": "Uasin Gishu",
        "phone": "+254 700 000 004",
        "whatsapp": "+254700000004",
        "rating": 4.5,
        "available": True,
        "farm_visits": True,
        "consult_fee_kes": 1200,
    },
]

AGROVETS = [
    {
        "id": 1,
        "name": "Green Pasture Agrovet",
        "location": "Ruiru",
        "county": "Kiambu",
        "phone": "+254 711 000 101",
        "whatsapp": "+254711000101",
        "delivers": True,
    },
    {
        "id": 2,
        "name": "Shamba Bora Supplies",
        "location": "Nakuru Town",
        "county": "Nakuru",
        "phone": "+254 711 000 102",
        "whatsapp": "+254711000102",
        "delivers": False,
    },
    {
        "id": 3,
        "name": "Mkulima Vet Centre",
        "location": "Eldoret",
        "county": "Uasin Gishu",
        "phone": "+254 711 000 103",
        "whatsapp": "+254711000103",
        "delivers": True,
    },
]

PRODUCTS = [
    {"id": 1, "agrovet_id": 1, "name": "Newcastle disease vaccine (LaSota)", "category": "Vaccine", "unit": "1000 doses", "price_kes": 450, "in_stock": True},
    {"id": 2, "agrovet_id": 1, "name": "Gumboro vaccine", "category": "Vaccine", "unit": "1000 doses", "price_kes": 500, "in_stock": True},
    {"id": 3, "agrovet_id": 1, "name": "Poultry multivitamin", "category": "Supplement", "unit": "100 g", "price_kes": 250, "in_stock": True},
    {"id": 4, "agrovet_id": 2, "name": "Coccidiostat (amprolium)", "category": "Treatment", "unit": "100 g", "price_kes": 350, "in_stock": True},
    {"id": 5, "agrovet_id": 2, "name": "Dewormer (piperazine)", "category": "Treatment", "unit": "100 g", "price_kes": 200, "in_stock": False},
    {"id": 6, "agrovet_id": 2, "name": "Farm disinfectant", "category": "Biosecurity", "unit": "1 L", "price_kes": 650, "in_stock": True},
    {"id": 7, "agrovet_id": 3, "name": "Fowl pox vaccine", "category": "Vaccine", "unit": "500 doses", "price_kes": 600, "in_stock": True},
    {"id": 8, "agrovet_id": 3, "name": "Electrolytes and glucose", "category": "Supplement", "unit": "200 g", "price_kes": 180, "in_stock": True},
]
