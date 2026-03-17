import datetime

# Audit logging utility
def log_audit(action: str, user: str, details: dict):
    with open('audit.log', 'a', encoding='utf-8') as f:
        f.write(f"{datetime.datetime.now()} | {user} | {action} | {details}\n")
