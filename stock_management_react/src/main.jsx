
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'
import {AppProvider} from './Context/AppContext.jsx'
import {CategoryProvider} from './Context/CategoryContext.jsx'
import {ProductProvider} from './Context/ProductContext.jsx'
import {SupplierProvider} from './Context/SupplierContext.jsx'
createRoot(document.getElementById('root')).render(
    <AppProvider>
     <CategoryProvider>
        <ProductProvider>
          <SupplierProvider>
            <App />
          </SupplierProvider>
        </ProductProvider>
     </CategoryProvider>
    </AppProvider>
)
