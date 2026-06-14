from django.urls import path

from .views import ChatMessageView, ConversationHistoryView, MyConversationsView

app_name = "chatbot"

urlpatterns = [
    path("message/", ChatMessageView.as_view(), name="message"),
    path("conversations/", MyConversationsView.as_view(), name="conversations"),
    path("conversations/<str:session_key>/", ConversationHistoryView.as_view(), name="conversation-detail"),
]
