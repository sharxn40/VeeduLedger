# Tenant portal invitations

Tenant portal invitations use Firebase Authentication email-link sign-in. The owner adds the tenant's email, and the invitation link verifies that address before linking the Firebase account to the tenant record.

## Firebase setup

1. In Firebase Authentication, enable both **Email/Password** and **Email link (passwordless sign-in)**.
2. Add the production app domain (`veedu-ledger.vercel.app`) and any local development host to Firebase Authentication's authorized domains.
3. Set `VITE_APP_URL` to the public app origin in each deployed environment. The invite link returns to `/accept-invite` on this origin. For local-only work, leaving it unset uses the current origin.
4. Review and deploy the Firestore and Storage rules in `firestore.rules` and `storage.rules`. `firebase.json` points the Firebase CLI at those rule files. Do not enable tenant invites in production until the rules are deployed.

## Data notes

- New tenant records require a normalized email address.
- Accepting an invite writes the tenant ID and role to `users/{uid}`, then stores the linked UID on the tenant record.
- New bills link to the tenant assigned to their selected unit. Existing bill records have no `tenantId` until migrated, so they will not appear in the tenant portal automatically.
- Existing tenant records need an email address before the owner can send or resend an invitation.
- The Firebase email-link provider must be enabled before the owner can send invites. If it is disabled, the tenant record is still saved and the owner can retry after setup.
