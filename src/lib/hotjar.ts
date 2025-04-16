
import hotjar from '@hotjar/browser';

// Hotjar configuration
const hotjarSiteId = 6374566;
const hotjarVersion = 6;

// Initialize Hotjar
export const initHotjar = () => {
  hotjar.init(hotjarSiteId, hotjarVersion);
};
