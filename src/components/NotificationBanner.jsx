import React from 'react';
import { X, Info, CheckCircle, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';

export function NotificationBanner({ 
  type = 'informational', 
  message, 
  onDismiss,
  className 
}) {
  const getNotificationStyles = () => {
    switch (type) {
      case 'urgent':
        return {
          bg: 'bg-red-50 border-red-200',
          text: 'text-red-800',
          icon: AlertTriangle,
          iconColor: 'text-red-500'
        };
      case 'positive':
        return {
          bg: 'bg-green-50 border-green-200',
          text: 'text-green-800',
          icon: CheckCircle,
          iconColor: 'text-green-500'
        };
      case 'informational':
      default:
        return {
          bg: 'bg-blue-50 border-blue-200',
          text: 'text-blue-800',
          icon: Info,
          iconColor: 'text-blue-500'
        };
    }
  };

  const styles = getNotificationStyles();
  const Icon = styles.icon;

  return (
    <div className={clsx(
      'flex items-start space-x-3 p-4 border rounded-lg mb-4 animate-fade-in',
      styles.bg,
      className
    )}>
      <Icon className={clsx('w-5 h-5 mt-0.5 flex-shrink-0', styles.iconColor)} />
      
      <div className="flex-1">
        <p className={clsx('body-text', styles.text)}>
          {message}
        </p>
      </div>
      
      {onDismiss && (
        <button
          onClick={onDismiss}
          className={clsx(
            'flex-shrink-0 p-1 rounded-md hover:bg-black/5 transition-colors',
            styles.text
          )}
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}