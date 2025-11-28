import React, { memo } from 'react';
import { Alert } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faExclamationTriangle, 
  faCheckCircle, 
  faInfoCircle,
  faExclamationCircle 
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

interface StatusMessageProps {
  type: 'error' | 'success' | 'info' | 'warning';
  message: string;
  className?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
}

const iconMap: Record<StatusMessageProps['type'], IconDefinition> = {
  error: faExclamationTriangle,
  success: faCheckCircle,
  info: faInfoCircle,
  warning: faExclamationCircle,
};

const variantMap: Record<StatusMessageProps['type'], string> = {
  error: 'danger',
  success: 'success',
  info: 'info',
  warning: 'warning',
};

export const StatusMessage: React.FC<StatusMessageProps> = memo(({
  type,
  message,
  className = '',
  dismissible = false,
  onDismiss,
}) => {
  const icon = iconMap[type];
  const variant = variantMap[type];

  return (
    <Alert 
      variant={variant} 
      className={`fade-in ${className}`}
      dismissible={dismissible}
      onClose={onDismiss}
    >
      <FontAwesomeIcon icon={icon} className="me-2" />
      {message}
    </Alert>
  );
});

StatusMessage.displayName = 'StatusMessage';
