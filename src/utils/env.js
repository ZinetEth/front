export const isTelegramWebApp = () => {
  try {
    return typeof window !== 'undefined' && !!window.Telegram?.WebApp;
  } catch {
    return false;
  }
};
