// Mensagem de estado reutilizável: erro da API ou lista vazia.
// Quando recebe onRetry, mostra o botão "Tentar novamente".

import type { ReactNode } from 'react';
import styles from './StatusMessage.module.css';

interface StatusMessageProps {
  variant: 'error' | 'empty';
  title: string;
  message: string;
  onRetry?: () => void;
  children?: ReactNode;
}

export default function StatusMessage({ variant, title, message, onRetry, children }: StatusMessageProps) {
  return (
    <div
      className={`${styles.box} ${variant === 'error' ? styles.error : styles.empty}`}
      role={variant === 'error' ? 'alert' : 'status'}
    >
      <span className={styles.icon} aria-hidden="true">
        {variant === 'error' ? '!' : '?'}
      </span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>
      <div className={styles.actions}>
        {onRetry && (
          <button type="button" className={styles.button} onClick={onRetry}>
            Tentar novamente
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
