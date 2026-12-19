import agustin from '../assets/agustin.jpg'
import david from '../assets/david.jpg'
import leon from '../assets/leon.jpg'

// Names and photos are language-independent; roles and bios live in content.js.
export const team = [
  { id: 'david', name: 'David Alfonso', photo: david },
  { id: 'leon', name: 'Leon Dellafiore', photo: leon },
  { id: 'agustin', name: 'Agustin Algeri', photo: agustin },
]

// Product showcase: screenshots in tab order (labels live in content.js).
import moodProducts from '../assets/products/mood-products.jpg'
import moodSales from '../assets/products/mood-sales.jpg'
import moodStock from '../assets/products/mood-stock.jpg'
import moodClients from '../assets/products/mood-clients.png'
import moodSuppliers from '../assets/products/mood-suppliers.png'
import moodPurchases from '../assets/products/mood-purchases.png'
import moodFinance from '../assets/products/mood-finance.png'
import moodImports from '../assets/products/mood-imports.png'
import moodExports from '../assets/products/mood-exports.png'
import appvetHome from '../assets/products/appvet-home.jpg'
import appvetAppointments from '../assets/products/appvet-appointments.jpg'
import appvetVaccines from '../assets/products/appvet-vaccines.jpg'
import appvetHistory from '../assets/products/appvet-history.jpg'

export const showcase = [
  { id: 'mood', name: 'MOOD', href: 'https://mood.adalace.com.ar', shots: [moodProducts, moodSales, moodStock, moodClients, moodSuppliers, moodPurchases, moodFinance, moodImports, moodExports] },
  { id: 'appvet', name: 'AppVet', shots: [appvetHome, appvetAppointments, appvetVaccines, appvetHistory] },
]
