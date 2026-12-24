'use client';
// Login and sign-up. Both hand off to Shopify's customer accounts (account.himalayandrop.com):
// the customer enters their email there, gets a 6-digit code and is signed in. No passwords.
// On the Shopify storefront the theme passes Shopify's own login link (routes.account_login_url)
// in window.HD.loginUrl, so customers come back to the store signed in.
import { useEffect, useState } from 'react';
import { useT, useLang } from './LangProvider';

const ACCOUNT = 'https://account.himalayandrop.com/';

const T = {
  en: { login: 'Continue with email', create: 'Create account', note: 'We will email you a one-time code.' },
  da: { login: 'Fortsæt med e-mail', create: 'Opret konto', note: 'Vi sender dig en engangskode på e-mail.' },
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

function Mail() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 6h17v12h-17zM3.5 6.5l8.5 6.5 8.5-6.5" />
    </svg>
  );
}

function ShopifySignIn({ label }) {
  const t = useT(T);
  const href = useLoginHref();
  return (
    <div className="auth-sso">
      <a className="btn gold block auth-cta" href={href}>
        <Mail /> {label}
      </a>
      <p className="auth-note">{t.note}</p>
    </div>
  );
}

export function LoginForm() {
  const t = useT(T);
  return <ShopifySignIn label={t.login} />;
}

export function RegisterForm() {
  const t = useT(T);
  return <ShopifySignIn label={t.create} />;
}
