from django.contrib.auth.signals import user_logged_in, user_login_failed
from django.dispatch import receiver

from tracking.auditing import record_login_failure, record_login_success


@receiver(user_login_failed, dispatch_uid="tracking.record_login_failure")
def login_failed(sender, credentials, request, **kwargs):
    username = credentials.get("username") or credentials.get("email") or ""
    record_login_failure(request, str(username))


@receiver(user_logged_in, dispatch_uid="tracking.record_login_success")
def login_succeeded(sender, request, user, **kwargs):
    record_login_success(request, user)
