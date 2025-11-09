// Main.tsx
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import "./i18n.ts";
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './components/Theme.tsx';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <div className='bg-white dark:bg-gray-900'>
    <BrowserRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </div>
)
