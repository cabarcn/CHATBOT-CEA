import django_filters

from .models import Activity


class ActivityFilter(django_filters.FilterSet):
    type = django_filters.CharFilter(field_name="type", lookup_expr="iexact")
    target_audience = django_filters.CharFilter(field_name="target_audience", lookup_expr="iexact")
    date_start = django_filters.DateFilter(field_name="date_start", lookup_expr="exact")
    date_after = django_filters.DateFilter(field_name="date_start", lookup_expr="gte")
    date_before = django_filters.DateFilter(field_name="date_start", lookup_expr="lte")

    class Meta:
        model = Activity
        fields = ("type", "target_audience", "date_start", "date_after", "date_before")
