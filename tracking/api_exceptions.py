from rest_framework.views import exception_handler

from tracking.auditing import record_audit


def api_exception_handler(exc, context):
    response = exception_handler(exc, context)
    if response is None or response.status_code != 403:
        return response

    request = context.get("request")
    view = context.get("view")
    record_audit(
        request=request,
        action="access.denied",
        object_type=view.__class__.__name__ if view else "API",
        object_id=request.path[:64] if request else "",
        before=None,
        after=None,
        details={
            "method": request.method if request else "",
            "path": request.path if request else "",
            "status_code": response.status_code,
        },
    )
    return response
