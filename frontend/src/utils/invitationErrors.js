export const getInvitationErrorMessage = (error) => {
  switch (error?.code) {
    case 'auth/quota-exceeded':
      return "Firebase's daily email sign-in quota has been reached. The invitation was not sent. Try again after the quota resets.";
    case 'auth/invalid-email':
      return 'The tenant email address is invalid. Update it and try again.';
    case 'auth/unauthorized-continue-uri':
    case 'auth/invalid-continue-uri':
      return 'Firebase rejected the invitation link address. Check the authorized domains in Firebase Authentication settings.';
    default:
      return 'Could not send the invitation. Check the tenant email and Firebase email-link settings.';
  }
};
