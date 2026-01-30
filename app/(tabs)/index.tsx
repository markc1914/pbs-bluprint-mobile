import PortalWebView from '../../src/components/PortalWebView';
import { Portals } from '../../src/constants/theme';

export default function InternationalScreen() {
  return (
    <PortalWebView
      url={Portals.international.url}
      title={Portals.international.description}
    />
  );
}
