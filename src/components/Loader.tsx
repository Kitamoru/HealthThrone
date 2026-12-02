// components/Loader.tsx
import React, { useEffect } from 'react';

export function Loader() {
  // Блокируем прокрутку страницы при показе лоадера
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div
      className="loader-overlay"
      style={{
        position: 'fixed',
        inset: 0, // Заменяет top, left, width, height и корректно работает в Safari
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        backgroundColor: 'rgba(0, 0, 0, 0.95)',
        zIndex: 9999,
        padding: '20px', // Запас места по краям для анимации увеличения (scale)
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          maxWidth: '350px',
          maxHeight: '350px',
          backgroundImage: 'url(/IMG_0413.png)',
          backgroundSize: 'contain', // Картинка всегда вписывается целиком без обрезки
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          animation: 'pulse 1.5s infinite ease-in-out',
        }}
      />

      <style>{`
        @keyframes pulse {
          0% { 
            transform: scale(0.95); 
            opacity: 0.8; 
          }
          50% { 
            transform: scale(1.0); /* Уменьшили с 1.05 до 1.0, чтобы не вылезало за края */
            opacity: 1; 
          }
          100% { 
            transform: scale(0.95); 
            opacity: 0.8; 
          }
        }
      `}</style>
    </div>
  );
}
