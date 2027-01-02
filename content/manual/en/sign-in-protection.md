# Sign-in protection

Under **Workbench → Sign-in protection** you set how sign-ins are protected, for everyone with an account. You need the page when CustosHome can be reached from the internet, when several people have an account, or when somebody has locked themselves out.

![Sign-in protection](shot:sign-in-protection)

## Failed tries

After too many wrong passwords or codes CustosHome locks the sign-in for a while: per person and address, and per address for all people. Under **Never lock** you enter addresses that are left out, for example your home network. The password is asked for there all the same.

## Two-factor sign-in and passkeys

A password alone can be guessed or stolen. Here you ask for a second step: a code from an authenticator app or a passkey. Each person sets theirs up under [My account](../account/).

## Sign-in through a provider

If you already have a service that manages accounts, such as Authentik or Keycloak, everyone can sign in through it (OpenID Connect). It is off as long as you enter nothing.

1. Create an application for CustosHome at the provider.
2. Enter there the **redirect URI** that CustosHome shows on the page.
3. In CustosHome enter the address of the provider, the client ID and the client secret.

The sign-in page then has a button for the provider.

## Locked sign-ins

When somebody has locked themselves out, the lock stands at the bottom of the page, with person, address and end. **Unlock** lifts it at once.
