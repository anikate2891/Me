import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import '../style.css'
// import Stair from './common/Stair.jsx'


createRoot(document.getElementById('root')).render(
<BrowserRouter>
    {/* <Stair> */}
        <App />
    {/* </Stair> */}
</BrowserRouter>
)
