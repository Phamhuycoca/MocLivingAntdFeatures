import type { Product } from '@/features/products/types'
import { Empty } from 'antd'
import { ProductCard } from './ProductCard'
export function ProductGrid({products,columns=4}:{products:Product[];columns?:number}){
 return products.length?<div className={'product-grid columns-'+columns}>{products.map(p=><ProductCard product={p} key={p.id}/>)}</div>:<Empty description="Không tìm thấy sản phẩm"/>
}
