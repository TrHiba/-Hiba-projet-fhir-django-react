from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
import requests
from . import fhir_service


import logging

# Get an instance of a logger
logger = logging.getLogger(__name__)

def _fhir_error(exc):
    if isinstance(exc, requests.HTTPError):
        # Log the detailed error from the FHIR server
        error_details = exc.response.text if exc.response else "No response body"
        logger.error(f"FHIR server returned an error: {exc.response.status_code} - {error_details}")
        return Response(
            {"error": str(exc), "detail": error_details},
            status=exc.response.status_code,
        )
    logger.error(f"An unexpected error occurred: {str(exc)}")
    return Response({"error": str(exc)}, status=status.HTTP_502_BAD_GATEWAY)


# ── Search ──────────────────────────────────────────────────
@api_view(["GET"])
def search_patients(request):
    """
    Supported query params: name, identifier, birthdate, _count, _offset
    """
    params = {k: v for k, v in request.query_params.items()}
    if not params:
        return Response({"error": "Au moins un paramètre de recherche requis."}, status=400)
    try:
        data = fhir_service.search_patients(params)
        return Response(data)
    except Exception as exc:
        return _fhir_error(exc)


# ── Patient ─────────────────────────────────────────────────
@api_view(["GET"])
def get_patient(request, patient_id):
    try:
        return Response(fhir_service.get_patient(patient_id))
    except Exception as exc:
        return _fhir_error(exc)


# ── Clinical ─────────────────────────────────────────────────
@api_view(["GET"])
def get_observations(request, patient_id):
    page = int(request.query_params.get("page", 1))
    count = int(request.query_params.get("count", 20))
    try:
        return Response(fhir_service.get_observations(patient_id, page, count))
    except Exception as exc:
        return _fhir_error(exc)


@api_view(["GET"])
def get_conditions(request, patient_id):
    try:
        return Response(fhir_service.get_conditions(patient_id))
    except Exception as exc:
        return _fhir_error(exc)


@api_view(["GET"])
def get_allergies(request, patient_id):
    try:
        return Response(fhir_service.get_allergies(patient_id))
    except Exception as exc:
        return _fhir_error(exc)


@api_view(["GET"])
def get_encounters(request, patient_id):
    page = int(request.query_params.get("page", 1))
    count = int(request.query_params.get("count", 10))
    try:
        return Response(fhir_service.get_encounters(patient_id, page, count))
    except Exception as exc:
        return _fhir_error(exc)


@api_view(["GET"])
def get_clinical_summary(request, patient_id):
    try:
        return Response(fhir_service.get_clinical_summary(patient_id))
    except Exception as exc:
        return _fhir_error(exc)

# ── Create ──────────────────────────────────────────────────
@api_view(["POST"])
def create_patient(request):
    try:
        result = fhir_service.create_resource("Patient", request.data)
        return Response(result, status=status.HTTP_201_CREATED)
    except Exception as exc:
        return _fhir_error(exc)

@api_view(["POST"])
def create_observation(request):
    try:
        result = fhir_service.create_resource("Observation", request.data)
        return Response(result, status=status.HTTP_201_CREATED)
    except Exception as exc:
        return _fhir_error(exc)

@api_view(["POST"])
def create_allergy_intolerance(request):
    try:
        result = fhir_service.create_resource("AllergyIntolerance", request.data)
        return Response(result, status=status.HTTP_201_CREATED)
    except Exception as exc:
        return _fhir_error(exc)

