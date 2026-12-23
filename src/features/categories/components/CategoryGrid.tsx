import { useShop } from '@/app/providers/ShopProvider'
import { categories } from '@/features/categories/mockData'
import { Photo } from '@/shared/components'
import { Link } from 'react-router-dom'
export function CategoryGrid(){const {db}=useShop();return <div className="categories">{categories.map((c,i)=><Link key={c} to={'/products?category='+encodeURIComponent(c)} className="category"><Photo img={[0,3,4,5][i]} name={c}/><div className="category-label"><strong>{c}</strong><span>{db.products.filter(p=>p.category===c).length} sản phẩm</span></div></Link>)}</div>}
