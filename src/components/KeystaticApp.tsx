import { Keystatic } from '@keystatic/core/ui';
import config from '../../keystatic.config';

if (typeof window !== 'undefined') {
  if (
    window.location.pathname.startsWith('/keystatic/') &&
    window.location.pathname.length > '/keystatic/'.length &&
    window.location.pathname.endsWith('/')
  ) {
    const cleanPath = window.location.pathname.replace(/\/+$/, '');
    const cleanUrl = window.location.origin + cleanPath + window.location.search + window.location.hash;
    window.history.replaceState(null, '', cleanUrl);
  }
}

export default function KeystaticApp() {
  return <Keystatic config={config} />;
}
