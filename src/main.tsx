
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { initHotjar } from './lib/hotjar'
import { initGoogleAnalytics } from './lib/googleAnalytics'

// Initialize tracking
initHotjar();
initGoogleAnalytics();

createRoot(document.getElementById("root")!).render(<App />);
