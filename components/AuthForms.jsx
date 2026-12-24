'use client';
// Login and sign-up. Both hand off to Shopify's customer accounts (account.himalayandrop.com):
// the customer enters their email there, gets a 6-digit code and is signed in. No passwords.
// On the Shopify storefront the theme passes Shopify's own login link (routes.account_login_url)
// in window.HD.loginUrl, so customers come back to the store signed in.
import { useEffect, useState } from 'react';
import { useT, useLang } from './LangProvider';

const ACCOUNT = 'https://account.himalayandrop.com/';

const T = {
  en: {
    login: 'Continue with email',
    create: 'Create account with email',
    steps: ['Enter your email', 'Type the 6-digit code we send you', 'You are signed in'],
    stepsLabel: 'How it works',
    noPass: 'No password to remember. Each sign-in uses a new code sent to your inbox.',
    newAcc: 'New here? The same step creates your account.',
    secure: 'Secure sign-in by Shopify',
  },
  da: {
    login: 'Fortsæt med e-mail',
    create: 'Opret konto med e-mail',
    steps: ['Skriv din e-mail', 'Indtast den 6-cifrede kode, vi sender dig', 'Du er logget ind'],
    stepsLabel: 'Sådan virker det',
    noPass: 'Ingen adgangskode at huske. Hver gang du logger ind, får du en ny kode i din indbakke.',
    newAcc: 'Ny her? Samme trin opretter din konto.',
    secure: 'Sikker login via Shopify',
  },
};

function useLoginHref() {
  const lang = useLang();
  const fallback = ACCOUNT + (lang === 'da' ? '?locale=da' : '');
  const [href, setHref] = useState(fallback);
  useEffect(() => {
    const url = typeof window !== 'undefined' && window.HD && window.HD.loginUrl;
    if (url) setHref(url);
  }, []);
  return href;
}

function Lock() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
    </svg>
  );
}

function Mail() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 6h17v12h-17zM3.5 6.5l8.5 6.5 8.5-6.5" />
    </svg>
  );
}

function ShopifySignIn({ label, note }) {
  const t = useT(T);
  const href = useLoginHref();
  return (
    <div className="auth-sso">
      <a className="btn gold block auth-cta" href={href}>
        <Mail /> {label} <span className="arrow" aria-hidden="true">→</span>
      </a>
      <p className="auth-note">{note}</p>
      <ol className="auth-steps" aria-label={t.stepsLabel}>
        {t.steps.map((s, i) => (
          <li key={i}><span>{i + 1}</span>{s}</li>
        ))}
      </ol>
      <p className="auth-secure"><Lock /> {t.secure}</p>
    </div>
  );
}

export function LoginForm() {
  const t = useT(T);
  return <ShopifySignIn label={t.login} note={t.noPass} />;
}

export function RegisterForm() {
  const t = useT(T);
  return <ShopifySignIn label={t.create} note={t.newAcc} />;
}
