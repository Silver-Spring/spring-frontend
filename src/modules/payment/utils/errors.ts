/** The backend refuses a second payment for a result that is already open. */
export const isAlreadyUnlockedError = (error: Error): boolean =>
  error.message.includes('Report already unlocked');

export const PAYMENT_UNCONFIRMED_MESSAGE =
  'Payment received but not confirmed yet. Refresh in a minute; do not pay again.';
