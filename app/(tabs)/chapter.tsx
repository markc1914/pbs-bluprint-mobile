import PortalWebView from '../../src/components/PortalWebView';
import { Portals } from '../../src/constants/theme';

export default function ChapterScreen() {
  return (
    <PortalWebView
      url={Portals.chapter.url}
      title={Portals.chapter.description}
    />
  );
}
