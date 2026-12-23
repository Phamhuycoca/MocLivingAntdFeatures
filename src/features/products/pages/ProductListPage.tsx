import { useShop } from '@/app/providers/ShopProvider'
import { categories } from '@/features/categories/mockData'
import { ProductGrid } from '@/features/products/components/ProductGrid'
import { PageHeader } from '@/shared/components'
import { Breadcrumb,Button,Card,Form,Select,Typography } from 'antd'
import { useState } from 'react'
import { Link,useSearchParams } from 'react-router-dom'
const { Text } = Typography
export default function Catalog(){
 const {db}=useShop();const [params,setParams]=useSearchParams();const [filters,setFilters]=useState<Record<string,string>>({});const [sort,setSort]=useState('featured')
 const current={...filters,category:params.get('category')||filters.category||''};const q=params.get('q')||''
 const allCategories=[...new Set([...categories,...db.modules.categories.map(r=>r.name)])]
 const defs=[['category','Không gian',allCategories],['type','Loại sản phẩm',['Sofa','Ghế','Bàn','Giường','Tủ']],['material','Chất liệu',[...new Set(db.products.map(p=>p.material))]],['color','Màu sắc',[...new Set(db.products.map(p=>p.color))]],['style','Phong cách',[...new Set(db.products.map(p=>p.style))]],['brand','Thương hiệu',[...new Set(db.products.map(p=>p.brand))]],['rating','Đánh giá',['4.5+','4.8+']],['stock','Tình trạng',['Còn hàng','Hết hàng']],['price','Khoảng giá',['Dưới 5 triệu','5 - 10 triệu','Trên 10 triệu']]] as const
 const update=(key:string,val?:string)=>{if(key==='category'){const next=new URLSearchParams(params);next.delete('category');if(val)next.set('category',val);setParams(next)}setFilters(f=>({...f,[key]:val||''}))}
 const reset=()=>{setFilters({});setParams({});setSort('featured')}
 let ps=db.products.filter(p=>!q||[p.name,p.category,p.material,p.style,p.type,p.sku].join(' ').toLowerCase().includes(q.toLowerCase())).filter(p=>Object.entries(current).every(([k,v])=>{if(!v)return true;if(k==='price')return v==='Dưới 5 triệu'?p.price<5000000:v==='5 - 10 triệu'?p.price>=5000000&&p.price<=10000000:p.price>10000000;if(k==='stock')return v==='Còn hàng'?p.stock>0:p.stock===0;if(k==='rating')return p.rating>=parseFloat(v);return p[k as keyof typeof p]===v}))
 if(sort==='price-up')ps.sort((a,b)=>a.price-b.price);if(sort==='price-down')ps.sort((a,b)=>b.price-a.price);if(sort==='rating')ps.sort((a,b)=>b.rating-a.rating);if(sort==='new')ps.sort((a,b)=>b.id-a.id)
 return <div className="wrap page-content"><Breadcrumb items={[{title:<Link to="/">Trang chủ</Link>},{title:'Sản phẩm'}]}/><PageHeader title="Tất cả sản phẩm" desc="Nội thất tinh tế cho từng không gian sống."/><div className="catalog-layout"><Card className="filters" title="Bộ lọc" extra={<Button type="link" size="small" onClick={reset}>Đặt lại</Button>}><Form layout="vertical">{defs.map(([k,label,opts])=><Form.Item label={label} key={k} style={{marginBottom:17}}><Select allowClear placeholder="Tất cả" value={current[k as keyof typeof current]||undefined} onChange={v=>update(k,v)} options={opts.map(o=>({value:o,label:o}))}/></Form.Item>)}</Form></Card><div><div className="catalog-toolbar"><Text type="secondary">{ps.length} sản phẩm{q&&' cho “'+q+'”'}</Text><Select value={sort} onChange={setSort} options={[['featured','Nổi bật'],['new','Mới nhất'],['price-up','Giá thấp đến cao'],['price-down','Giá cao đến thấp'],['rating','Đánh giá cao']].map(([value,label])=>({value,label}))} style={{minWidth:170}}/></div><ProductGrid products={ps} columns={3}/></div></div></div>
}
