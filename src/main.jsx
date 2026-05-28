import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google'
import SearchContextShare from './context/SearchContextShare.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId="314292645478-ae01i6dd1ag7f1btdevgbke79cg6pluc.apps.googleusercontent.com"><SearchContextShare><App/>
    </SearchContextShare>
    </GoogleOAuthProvider>
   
    </BrowserRouter>
  </StrictMode>,
)
