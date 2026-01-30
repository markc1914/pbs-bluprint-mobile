import PortalWebView from '../../src/components/PortalWebView';
import { Portals } from '../../src/constants/theme';

export default function MemberScreen() {
  return (
    <PortalWebView
      url={Portals.member.url}
      title={Portals.member.description}
    />
  );
}
