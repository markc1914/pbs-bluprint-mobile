import PortalWebView from '../../src/components/PortalWebView';
import { Portals } from '../../src/constants/theme';

export default function TestPortalScreen() {
  return (
    <PortalWebView
      url={Portals.memberTest.url}
      title={Portals.memberTest.description}
      refreshOnFocus={true}
    />
  );
}
