import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { UserApp } from './user/UserApp'
import { MerchantApp } from './merchant/MerchantApp'
import { AdminApp } from './admin/AdminApp'
import { Landing } from './components/Landing'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/user/*" element={<UserApp />} />
        <Route path="/merchant/*" element={<MerchantApp />} />
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
    </Router>
  )
}

export default App