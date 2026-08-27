import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { ChevronRight, Download, FileText, Check, MessageCircle, ShoppingBag } from "lucide-react"
import { COMPANY } from "../data"
import ProductCard from "../components/ProductCard"
import { fetchProduct, fetchProducts, fetchCategories, fetchBrands, getImageUrl } from "../api"
import { useCart } from "../context/CartContext"

export default function ProductPage() {
  const { categoryId, productId } = useParams<{ categoryId: string; productId: string }>()
  const [product, setProduct] = useState<any>(null)
  const [category, setCategory] = useState<any>(null)
  const [brand, setBrand] = useState<any>(null)
  const [relatedProducts, setRelatedProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [brands, setBrands] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const [activeTab, setActiveTab] = useState("overview")
  const { addToCart, isInCart } = useCart()
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    setLoading(true)
    Promise.all([
      fetchProduct(productId!),
      fetchCategories(),
      fetchBrands(),
      fetchProducts()
    ]).then(([p, c, b, allP]) => {
      setProduct(p)
      setCategory(c.find((cat: any) => cat.id === p.category_id || cat.id === p.categoryId))
      setBrand(b.find((br: any) => br.id === p.brand_id || br.id === p.brandId))
      setRelatedProducts(allP.filter(
        (rp: any) => (rp.category_id || rp.categoryId) === (p.category_id || p.categoryId) && rp.id !== p.id && rp.published
      ).slice(0, 4))
      setCategories(c)
      setBrands(b)
      setLoading(false)
      setActiveImage(0)
      setActiveTab("overview")
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }, [productId])

  if (loading) {
    return <div className="pt-16 min-h-screen flex items-center justify-center text-slate-500">Loading product details...</div>
  }

  if (!product) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy-900 mb-2">Product not found</h1>
          <Link to="/equipment" className="text-red-600 hover:underline text-sm">Back to Equipment</Link>
        </div>
      </div>
    )
  }

  const waMessage = `Hello Microvision, I am interested in the ${product.name}. I would like to receive more information and a quotation.`
  const productImages = product.images?.length > 0 ? product.images.map((img: any) => getImageUrl(img.url || img)) : [getImageUrl(product.image)]
  const tabs = ["overview", "specifications", "applications", "benefits"]

  return (
    <div className="pt-16 min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-3">
          <nav className="flex items-center gap-2 text-slate-400 text-sm">
            <Link to="/" className="hover:text-navy-900 transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/equipment" className="hover:text-navy-900 transition-colors">Equipment</Link>
            <ChevronRight size={14} />
            <Link to={`/equipment/${categoryId}`} className="hover:text-navy-900 transition-colors">
              {category?.name || categoryId}
            </Link>
            <ChevronRight size={14} />
            <span className="text-navy-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-10">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-100 overflow-hidden aspect-[4/3]">
              <img
                src={productImages[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {productImages.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {productImages.map((img: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-colors ${activeImage === idx ? "border-red-500" : "border-transparent hover:border-slate-200"
                      }`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            {brand && (
              <p className="text-navy-600 text-xs font-semibold tracking-widest uppercase mb-2">{brand.name}</p>
            )}
            {category && (
              <Link
                to={`/equipment/${categoryId}`}
                className="inline-block bg-slate-100 text-slate-600 text-xs px-2.5 py-1 rounded-full mb-3 hover:bg-slate-200 transition-colors"
              >
                {category.name}
              </Link>
            )}
            <h1
              className="text-3xl sm:text-4xl font-bold text-navy-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
              {product.price && product.price > 0 ? (
                <span className="text-2xl font-bold text-red-600">KES {product.price.toLocaleString()}</span>
              ) : (
                <span className="text-lg font-medium text-slate-500">Price on request</span>
              )}
              
              <div className="h-6 w-px bg-slate-200"></div>
              
              {(product.inventory_quantity || 0) > 0 ? (
                <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                  In Stock: {product.inventory_quantity}
                </span>
              ) : (
                <span className="text-sm font-medium text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-100">
                  Out of Stock
                </span>
              )}
            </div>

            <p className="text-slate-600 leading-relaxed mb-8">{product.description}</p>

            {/* Quick specs preview */}
            {product.specifications && product.specifications.length > 0 && (
              <div className="bg-slate-50 rounded-xl p-4 mb-8 space-y-2">
                {product.specifications.slice(0, 4).map((spec: any) => (
                  <div key={spec.key} className="flex justify-between text-sm">
                    <span className="text-slate-500">{spec.key}</span>
                    <span className="text-navy-900 font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            )}

            {/* CTAs */}
            <div className="space-y-3">
              <Link
                to="/request-quote"
                className="block w-full bg-navy-900 hover:bg-navy-800 text-white font-semibold text-center py-3.5 rounded-xl transition-colors"
              >
                Request a Quote
              </Link>
              <button
                disabled={(product.inventory_quantity || 0) <= 0}
                onClick={() => {
                  addToCart({
                    id: product.id,
                    slug: product.slug,
                    name: product.name,
                    image: product.image,
                    categoryId: product.category_id || product.categoryId || "",
                    price: product.price || 0,
                    inventory_quantity: product.inventory_quantity || 0
                  })
                  setJustAdded(true)
                  setTimeout(() => setJustAdded(false), 2000)
                }}
                className={`flex items-center justify-center gap-2 w-full font-semibold py-3.5 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                  justAdded || isInCart(product.id)
                    ? "bg-red-50 border-2 border-red-500 text-red-700"
                    : "border-2 border-slate-200 hover:border-red-400 text-slate-700 hover:text-navy-800"
                }`}
              >
                {(product.inventory_quantity || 0) <= 0 ? (
                  <><ShoppingBag size={18} /> Out of Stock</>
                ) : justAdded ? (
                  <><Check size={18} /> Added to Cart</>
                ) : isInCart(product.id) ? (
                  <><ShoppingBag size={18} /> In Cart - Add Another</>
                ) : (
                  <><ShoppingBag size={18} /> Add to Quote Cart</>
                )}
              </button>
              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full border border-slate-200 hover:border-green-300 hover:bg-green-50 text-slate-700 hover:text-green-700 font-medium py-3.5 rounded-xl transition-colors"
              >
                <MessageCircle size={18} />
                Ask on WhatsApp
              </a>
              {product.hasBrochure && (
                <button className="flex items-center justify-center gap-2 w-full border border-slate-200 hover:border-slate-300 text-slate-600 font-medium py-3.5 rounded-xl transition-colors">
                  <Download size={18} />
                  Download Brochure
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-slate-100 overflow-hidden mb-12">
          <div className="border-b border-slate-100 flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap capitalize transition-colors border-b-2 ${
                  activeTab === tab
                    ? "border-red-500 text-red-600 bg-red-50"
                    : "border-transparent text-slate-500 hover:text-navy-900"
                }`}
              >
                {tab === "overview" ? "Overview" : tab === "specifications" ? "Specifications" : tab === "applications" ? "Applications" : "Benefits"}
              </button>
            ))}
          </div>

          <div className="p-8">
            {activeTab === "overview" && (
              <div>
                <h2 className="text-xl font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Product Overview
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">{product.description}</p>
                {product.features && product.features.length > 0 && (
                  <>
                    <h3 className="text-base font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      Key Features
                    </h3>
                    <ul className="space-y-2.5">
                      {product.features.map((feature: any, i: number) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-red-600/8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check size={11} className="text-red-600" />
                          </div>
                          <span className="text-slate-600 text-sm">{feature.feature || feature}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}
            {activeTab === "specifications" && (
              <div>
                <h2 className="text-xl font-bold text-navy-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Technical Specifications
                </h2>
                {product.specifications && product.specifications.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="text-left py-3 text-sm font-semibold text-slate-500 w-1/2">Specification</th>
                          <th className="text-left py-3 text-sm font-semibold text-slate-500">Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        {product.specifications.map((spec: any, i: number) => (
                          <tr key={i} className={`border-b border-slate-50 ${i % 2 === 0 ? "bg-slate-50/50" : ""}`}>
                            <td className="py-3 pr-4 text-sm text-slate-500">{spec.key}</td>
                            <td className="py-3 text-sm font-medium text-navy-900">{spec.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-slate-500 text-sm italic">Specifications pending verification. Contact us for complete technical information.</p>
                )}
              </div>
            )}
            {activeTab === "applications" && (
              <div>
                <h2 className="text-xl font-bold text-navy-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Applications
                </h2>
                {product.applications && product.applications.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {product.applications.map((app: any, i: number) => (
                      <div key={i} className="bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-sm text-red-800 font-medium">
                        {app.application || app}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-sm italic">Application information pending verification.</p>
                )}
              </div>
            )}
            {activeTab === "benefits" && (
              <div>
                <h2 className="text-xl font-bold text-navy-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Benefits
                </h2>
                {product.benefits && product.benefits.length > 0 ? (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {product.benefits.map((benefit: any, i: number) => (
                      <div key={i} className="flex items-start gap-3 bg-slate-50 rounded-xl p-4">
                        <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check size={12} className="text-white" />
                        </div>
                        <p className="text-slate-700 text-sm">{benefit.benefit || benefit}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-sm italic">Benefit information pending verification.</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Downloads */}
        {product.hasBrochure && (
          <div className="bg-white rounded-xl border border-slate-100 p-6 mb-12">
            <h2 className="text-lg font-bold text-navy-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Downloads
            </h2>
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
              <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                <FileText size={20} className="text-red-500" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-navy-900 text-sm">{product.name} - Product Brochure</p>
                <p className="text-slate-500 text-xs">PDF Document</p>
              </div>
              <button className="flex items-center gap-1.5 bg-navy-900 hover:bg-navy-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
                <Download size={14} />
                Download
              </button>
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-navy-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Related Equipment
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((rp) => (
                <ProductCard
                  key={rp.id}
                  product={rp}
                  categoryName={category?.name}
                  brandName={brands.find((b) => b.id === rp.brand_id || b.id === rp.brandId)?.name}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
