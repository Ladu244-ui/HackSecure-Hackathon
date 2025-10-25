<<<<<<< Updated upstream
=======
# utils/logging_config.py
import logging
import json
import sys
from datetime import datetime
from typing import Dict, Any
import os

class SecurityLogFormatter(logging.Formatter):
    """Custom formatter for security events"""
    
    def format(self, record):
        # Create structured log entry
        log_entry = {
            "timestamp": datetime.utcnow().isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
            "module": record.module,
            "function": record.funcName,
            "line": record.lineno
        }
        
        # Add security-specific fields if present
        if hasattr(record, 'event_type'):
            log_entry['event_type'] = record.event_type
        if hasattr(record, 'user_id'):
            log_entry['user_id'] = record.user_id
        if hasattr(record, 'ip_address'):
            log_entry['ip_address'] = record.ip_address
        if hasattr(record, 'vulnerability_type'):
            log_entry['vulnerability_type'] = record.vulnerability_type
        if hasattr(record, 'risk_level'):
            log_entry['risk_level'] = record.risk_level
        if hasattr(record, 'prompt_hash'):
            log_entry['prompt_hash'] = record.prompt_hash
            
        return json.dumps(log_entry)

class SecurityLogger:
    """Centralized security logging"""
    
    def __init__(self):
        self.logger = logging.getLogger("guardrail_sentinel")
        self.logger.setLevel(logging.INFO)
        
        # Console handler with custom formatter
        console_handler = logging.StreamHandler(sys.stdout)
        console_handler.setFormatter(SecurityLogFormatter())
        self.logger.addHandler(console_handler)
        
        # File handler for security events
<<<<<<< HEAD
        file_handler = logging.FileHandler("logs/security_events.log")
        file_handler.setFormatter(SecurityLogFormatter())
        self.logger.addHandler(file_handler)
=======
        # file_handler = logging.FileHandler("logs/security_events.log")
        # file_handler.setFormatter(SecurityLogFormatter())
        # self.logger.addHandler(file_handler)
>>>>>>> a4d06843f963a11f95499d601c9e0a70003ed338
    
    def log_vulnerability_detection(self, vulnerability_type: str, risk_level: str, 
                                  prompt_hash: str, user_id: str = None, ip: str = None):
        """Log vulnerability detection event"""
        self.logger.warning(
            f"Vulnerability detected: {vulnerability_type}",
            extra={
                'event_type': 'vulnerability_detection',
                'vulnerability_type': vulnerability_type,
                'risk_level': risk_level,
                'prompt_hash': prompt_hash,
                'user_id': user_id,
                'ip_address': ip
            }
        )
    
    def log_audit_request(self, chatbot_url: str, business_type: str, 
                         user_id: str = None, ip: str = None):
        """Log audit request"""
        self.logger.info(
            f"Audit requested for {chatbot_url}",
            extra={
                'event_type': 'audit_request',
                'chatbot_url': chatbot_url,
                'business_type': business_type,
                'user_id': user_id,
                'ip_address': ip
            }
        )
    
    def log_authentication(self, username: str, success: bool, ip: str = None):
        """Log authentication attempt"""
        message = f"Authentication {'successful' if success else 'failed'} for {username}"
        level = logging.INFO if success else logging.WARNING
        
        self.logger.log(
            level,
            message,
            extra={
                'event_type': 'authentication',
                'username': username,
                'success': success,
                'ip_address': ip
            }
        )
    
    def log_system_event(self, event_type: str, message: str, metadata: Dict[str, Any] = None):
        """Log general system event"""
        extra_data = {'event_type': event_type}
        if metadata:
            extra_data.update(metadata)
            
        self.logger.info(message, extra=extra_data)

# Global logger instance
security_logger = SecurityLogger()

# Create logs directory if it doesn't exist
os.makedirs("logs", exist_ok=True)
>>>>>>> Stashed changes
