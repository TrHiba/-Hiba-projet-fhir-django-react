import requests
from django.conf import settings

FHIR_BASE = settings.FHIR_BASE_URL
HEADERS = {"Accept": "application/fhir+json"}
TIMEOUT = 15


def _get(path: str, params: dict = None):
    url = f"{FHIR_BASE}/{path}"
    resp = requests.get(url, headers=HEADERS, params=params, timeout=TIMEOUT)
    resp.raise_for_status()
    return resp.json()


def _post(resource_type: str, data: dict):
    url = f"{FHIR_BASE}/{resource_type}"
    resp = requests.post(url, headers=HEADERS, json=data, timeout=TIMEOUT)
    resp.raise_for_status()
    return resp.json()

def create_resource(resource_type: str, data: dict):
    return _post(resource_type, data)

# ── Patient ────────────────────────────────────────────────
def search_patients(params: dict):
    """GET /Patient?name=...  or ?identifier=...  or ?birthdate=..."""
    return _get("Patient", params)


def get_patient(patient_id: str):
    return _get(f"Patient/{patient_id}")


# ── Clinical resources ─────────────────────────────────────
def get_observations(patient_id: str, page: int = 1, count: int = 20):
    offset = (page - 1) * count
    return _get("Observation", {
        "subject": f"Patient/{patient_id}",
        "_count": count,
        "_offset": offset,
        "_sort": "-date",
    })


def get_conditions(patient_id: str):
    return _get("Condition", {"subject": f"Patient/{patient_id}", "_sort": "-onset-date"})


def get_allergies(patient_id: str):
    return _get("AllergyIntolerance", {"patient": f"Patient/{patient_id}"})


def get_encounters(patient_id: str, page: int = 1, count: int = 10):
    offset = (page - 1) * count
    return _get("Encounter", {
        "subject": f"Patient/{patient_id}",
        "_count": count,
        "_offset": offset,
        "_sort": "-date",
    })


def get_clinical_summary(patient_id: str):
    """Return everything needed for the dashboard in one shot."""
    patient = get_patient(patient_id)
    observations = get_observations(patient_id, count=50)
    conditions = get_conditions(patient_id)
    allergies = get_allergies(patient_id)
    encounters = get_encounters(patient_id, count=10)
    return {
        "patient": patient,
        "observations": observations,
        "conditions": conditions,
        "allergies": allergies,
        "encounters": encounters,
    }
