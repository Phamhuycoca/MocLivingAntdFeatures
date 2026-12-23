import { useShop } from '@/app/providers/ShopProvider'
import { ProductGrid } from '@/features/products/components/ProductGrid'
import { EmptyAction,PageHeader } from '@/shared/components'
export default function Wishlist(){const {db}=useShop();return <div className="wrap page-content"><PageHeader title="Sản phẩm yêu thích"/>{db.wishes.length?<ProductGrid products={db.products.filter(p=>db.wishes.includes(p.id))}/>:<EmptyAction description="Chưa có sản phẩm yêu thích" to="/products"/>}</div>}
