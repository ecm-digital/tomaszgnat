
import Hotjar from '@hotjar/browser';

const siteId = 6374566;
const hotjarVersion = 6;

export const initHotjar = () => {
  Hotjar.init(siteId, hotjarVersion);
};
