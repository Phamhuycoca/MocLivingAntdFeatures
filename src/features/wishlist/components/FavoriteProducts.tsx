import { useShop } from '@/app/providers/ShopProvider'
import { ProductGrid } from '@/features/products/components/ProductGrid'
import { Typography } from 'antd'
const { Title } = Typography
export default function FavoriteProducts(){
const {db}=useShop();

return <>{<><Title level={4}>Sản phẩm yêu thích</Title><ProductGrid products={db.products.filter(p=>db.wishes.includes(p.id))} columns={3}/></>}</>
}
