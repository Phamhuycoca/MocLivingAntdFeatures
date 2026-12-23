import { useShop } from '@/app/providers/ShopProvider'
import { ProductGrid } from '@/features/products/components/ProductGrid'
import { Typography } from 'antd'
const { Title } = Typography
export default function RecentlyViewed(){
const {db}=useShop();

return <>{<><Title level={4}>Sản phẩm đã xem</Title><ProductGrid products={db.products.filter(p=>db.viewed.includes(p.id))} columns={3}/></>}</>
}
