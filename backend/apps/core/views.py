import csv

from django.db.models import Count
from django.http import HttpResponse
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from apps.activities.models import Activity
from apps.chatbot.models import QueryLog
from apps.inscriptions.models import Inscription

from .permissions import IsAdmin


class ReportViewSet(viewsets.ViewSet):
    """Administrative reporting endpoints."""

    permission_classes = (IsAdmin,)

    @action(detail=False, methods=["get"], url_path="queries")
    def queries(self, request):
        total = QueryLog.objects.count()
        by_intent = list(QueryLog.objects.values("intent").annotate(count=Count("id")).order_by("-count"))
        return Response({"total_queries": total, "by_intent": by_intent})

    @action(detail=False, methods=["get"], url_path="activities")
    def activities(self, request):
        data = (
            Activity.objects.annotate(inscriptions_count=Count("inscriptions"))
            .order_by("-inscriptions_count")
            .values("id", "title", "inscriptions_count", "max_capacity", "current_cupo")
        )
        return Response({"results": list(data)})

    @action(detail=False, methods=["get"], url_path="inscriptions")
    def inscriptions(self, request):
        by_status = list(Inscription.objects.values("status").annotate(count=Count("id")).order_by("-count"))
        return Response({"total": Inscription.objects.count(), "by_status": by_status})

    @action(detail=False, methods=["get"], url_path="export")
    def export(self, request):
        export_format = request.query_params.get("format", "csv")
        if export_format != "csv":
            return Response({"detail": "Formato no soportado. Usa format=csv."}, status=400)

        response = HttpResponse(content_type="text/csv")
        response["Content-Disposition"] = 'attachment; filename="inscriptions_report.csv"'
        writer = csv.writer(response)
        writer.writerow(["id", "user", "activity", "status", "inscription_date"])
        for inscription in Inscription.objects.select_related("user", "activity"):
            writer.writerow(
                [
                    inscription.id,
                    inscription.user.username,
                    inscription.activity.title,
                    inscription.status,
                    inscription.inscription_date,
                ]
            )
        return response
