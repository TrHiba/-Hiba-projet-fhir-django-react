from django.urls import path
from . import views

urlpatterns = [
    # Patient search & read
    path("patients/search/", views.search_patients, name="search-patients"),
    path("patients/<str:patient_id>/", views.get_patient, name="get-patient"),

    # Clinical resources
    path("patients/<str:patient_id>/observations/", views.get_observations, name="get-observations"),
    path("patients/<str:patient_id>/conditions/", views.get_conditions, name="get-conditions"),
    path("patients/<str:patient_id>/allergies/", views.get_allergies, name="get-allergies"),
    path("patients/<str:patient_id>/encounters/", views.get_encounters, name="get-encounters"),

    # Summary (all in one)
    path("patients/<str:patient_id>/summary/", views.get_clinical_summary, name="clinical-summary"),

    # Create resources
    path("patients/", views.create_patient, name="create-patient"),
    path("observations/", views.create_observation, name="create-observation"),
    path("allergy-intolerances/", views.create_allergy_intolerance, name="create-allergy-intolerance"),
]
