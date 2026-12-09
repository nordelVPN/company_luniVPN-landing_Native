import '../styles/base.scss';
import '../styles/pages/legal.scss';
import '../styles/pages/auth.scss';
import { initI18n } from '../modules/i18n';
import { initNavigation } from '../modules/navigation';
import { initPortalSdkBridge } from '../modules/portal-sdk-bridge';
import supportWidget from '../modules/support-widget';

document.documentElement.classList.add('js');
initI18n();
initNavigation();
initPortalSdkBridge();
supportWidget.initSupportWidget({ brandSlug: 'luni' });
