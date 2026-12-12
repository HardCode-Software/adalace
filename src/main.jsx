import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import PrivacyPage from './components/PrivacyPage.jsx'
import TermsPage from './components/TermsPage.jsx'
import TeamPage from './components/TeamPage.jsx'
import './styles.css'
import { initializeAnalytics } from "./lib/analytics";

const route = window.location.pathname.replace(/\/+$/, '')
const Page = route === '/privacy'
  ? PrivacyPage
  : route === '/terms'
    ? TermsPage
    : route === '/team'
      ? TeamPage
      : App

initializeAnalytics();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
