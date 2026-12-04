import { createRoot } from 'react-dom/client'
import '@fontsource-variable/mona-sans/wdth.css'
import App from './App.tsx'
import './index.css'
import './styles/site.css'

createRoot(document.getElementById("root")!).render(<App />);
