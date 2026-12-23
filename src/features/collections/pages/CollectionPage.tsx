import { useShop } from '@/app/providers/ShopProvider'
import { CategoryGrid } from '@/features/categories/components/CategoryGrid'
import { ProductGrid } from '@/features/products/components/ProductGrid'
import { SectionHead } from '@/shared/components/SectionHead'
export default function Collection(){const {db}=useShop();return <div className="wrap page-content"><SectionHead title="Bộ sưu tập" desc="Cảm hứng từ những không gian được chăm chút."/><CategoryGrid/><section className="store-section"><SectionHead title="Natural Living"/><ProductGrid products={db.products}/></section></div>}
