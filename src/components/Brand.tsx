import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Brand(){
  const {t}=useTranslation();
  return <Link to="/" className="brand" aria-label={t('appName')}>
    <svg className="brand-mark" viewBox="0 0 54 44" aria-hidden="true">
      <path d="M4 26C8 8 33 3 46 18c-10-2-20 5-27 13-5 5-11 3-15-5Z" fill="var(--coral)"/>
      <path d="M17 25c5-12 21-15 31-6-13 0-18 9-25 13" fill="var(--mint)" opacity=".9"/>
      <circle cx="17" cy="14" r="7" fill="var(--yellow)"/>
    </svg>
    <span>{t('appName')}</span>
  </Link>
}
