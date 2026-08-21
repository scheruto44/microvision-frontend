import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navigation from "./components/Navigation"
import Footer from "./components/Footer"
import WhatsAppButton from "./components/WhatsAppButton"
import { CartProvider } from "./context/CartContext"

// Public pages
import HomePage from "./pages/HomePage"
import EquipmentPage from "./pages/EquipmentPage"
import CategoryPage from "./pages/CategoryPage"
import ProductPage from "./pages/ProductPage"
import SolutionsPage from "./pages/SolutionsPage"
import IndustriesPage from "./pages/IndustriesPage"
import BrandsPage from "./pages/BrandsPage"
import ResourcesPage from "./pages/ResourcesPage"
import AboutPage from "./pages/AboutPage"
import ContactPage from "./pages/ContactPage"
import RequestQuotePage from "./pages/RequestQuotePage"

// Admin pages
import AdminLogin from "./pages/admin/AdminLogin"
import AdminDashboard from "./pages/admin/AdminDashboard"
import AdminProducts from "./pages/admin/AdminProducts"
import AdminProductForm from "./pages/admin/AdminProductForm"
import AdminCategories from "./pages/admin/AdminCategories"
import AdminBrands from "./pages/admin/AdminBrands"
import AdminQuotes from "./pages/admin/AdminQuotes"
import AdminMedia from "./pages/admin/AdminMedia"
import AdminUsers from "./pages/admin/AdminUsers"
import AdminActivity from "./pages/admin/AdminActivity"
import AdminSettings from "./pages/admin/AdminSettings"
import AdminCustomers from "./pages/admin/AdminCustomers"
import AdminContent from "./pages/admin/AdminContent"
import AdminResources from "./pages/admin/AdminResources"
import AdminReports from "./pages/admin/AdminReports"

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton variant="fab" />
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
        {/* Admin routes - no public layout */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/products/new" element={<AdminProductForm />} />
        <Route path="/admin/products/:productId" element={<AdminProductForm />} />
        <Route path="/admin/categories" element={<AdminCategories />} />
        <Route path="/admin/brands" element={<AdminBrands />} />
        <Route path="/admin/quotes" element={<AdminQuotes />} />
        <Route path="/admin/media" element={<AdminMedia />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/activity" element={<AdminActivity />} />
        <Route path="/admin/settings" element={<AdminSettings />} />
        <Route path="/admin/customers" element={<AdminCustomers />} />
        <Route path="/admin/content" element={<AdminContent />} />
        <Route path="/admin/content/:section" element={<AdminContent />} />
        <Route path="/admin/resources" element={<AdminResources />} />
        <Route path="/admin/reports" element={<AdminReports />} />

        {/* Public routes */}
        <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
        <Route path="/solutions" element={<PublicLayout><SolutionsPage /></PublicLayout>} />
        <Route path="/solutions/:solutionId" element={<PublicLayout><SolutionsPage /></PublicLayout>} />
        <Route path="/industries" element={<PublicLayout><IndustriesPage /></PublicLayout>} />
        <Route path="/industries/:industryId" element={<PublicLayout><IndustriesPage /></PublicLayout>} />
        <Route path="/equipment" element={<PublicLayout><EquipmentPage /></PublicLayout>} />
        <Route path="/equipment/:categoryId" element={<PublicLayout><CategoryPage /></PublicLayout>} />
        <Route path="/equipment/:categoryId/:productId" element={<PublicLayout><ProductPage /></PublicLayout>} />
        <Route path="/brands" element={<PublicLayout><BrandsPage /></PublicLayout>} />
        <Route path="/resources" element={<PublicLayout><ResourcesPage /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />
        <Route path="/request-quote" element={<PublicLayout><RequestQuotePage /></PublicLayout>} />

        {/* 404 */}
        <Route path="*" element={
          <PublicLayout>
            <div className="min-h-screen flex items-center justify-center text-center py-24 px-4">
              <div>
                <div className="text-8xl font-bold text-slate-100 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>404</div>
                <h1 className="text-2xl font-bold text-navy-900 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Page not found</h1>
                <p className="text-slate-500 mb-8">The page you are looking for does not exist or has been moved.</p>
                <a href="/" className="bg-navy-900 text-white font-semibold px-6 py-3 rounded-xl hover:bg-navy-800 transition-colors">
                  Back to Home
                </a>
              </div>
            </div>
          </PublicLayout>
        } />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}
