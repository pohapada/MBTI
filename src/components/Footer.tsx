import { useTranslation } from 'react-i18next';
import Brand from './Brand';
export default function Footer(){const {t}=useTranslation();return <footer><div className="footer-inner"><div><Brand/><p>{t('footer.tagline')}</p></div><p className="footer-note">{t('footer.privacy')}<br/>{t('footer.copyright',{year:new Date().getFullYear()})}</p></div></footer>}
