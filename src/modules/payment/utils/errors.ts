/** The backend refuses a second payment for a result that is already open. */
export const isAlreadyUnlockedError = (error: Error): boolean =>
  error.message.includes('Report already unlocked');

export const PAYMENT_UNCONFIRMED_MESSAGE =
  'We could not confirm your payment yet. If money left your account, do not pay again; refresh in a minute.';
