import { useShop } from '@/app/providers/ShopProvider'
import type { Product } from '@/features/products/types'
import { Photo } from '@/shared/components/Photo'
import { money } from '@/shared/utils/format'
import { HeartFilled,HeartOutlined,PlusOutlined } from '@ant-design/icons'
import { Button,Card,Space,Tag,Tooltip,Typography } from 'antd'
import { Link,useNavigate } from 'react-router-dom'
const { Text } = Typography
export function ProductCard({product:p}:{product:Product}){
 const {db,toggleWish,addCart}=useShop();const navigate=useNavigate();const liked=db.wishes.includes(p.id)
 return <Card bordered={false} className="product-card" styles={{body:{padding:'14px 0 0'}}} cover={<div className="product-picture"><Link to={'/products/'+p.id}><Photo img={p.img} name={p.name}/></Link>{p.tag&&<Tag color={p.tag.startsWith('-')?'volcano':'default'} className="product-tag">{p.tag}</Tag>}<Tooltip title={liked?'Bỏ yêu thích':'Yêu thích'}><Button shape="circle" className="product-heart" aria-label="Yêu thích" icon={liked?<HeartFilled style={{color:'#a55545'}}/>:<HeartOutlined/>} onClick={()=>toggleWish(p.id)}/></Tooltip></div>}>
  <div className="product-overline"><Text type="secondary">{p.category}</Text><span className="rating">★ {p.rating}</span></div>
  <Link to={'/products/'+p.id} className="product-name">{p.name}</Link>
  <div className="product-bottom"><div><Space wrap size={6}><Text strong>{money(p.price)}</Text>{p.old>0&&<Text type="secondary" delete style={{fontSize:12}}>{money(p.old)}</Text>}</Space><div className="swatches"><i style={{background:'#d6cbb9'}}/><i style={{background:'#ab8966'}}/><i style={{background:'#878777'}}/></div></div><Button shape="circle" aria-label="Thêm giỏ hàng" disabled={!p.stock} icon={<PlusOutlined/>} onClick={()=>addCart(p.id)}/></div>
  {!p.stock&&<Tag color="error" style={{marginTop:8}}>Hết hàng</Tag>}
 </Card>
}
