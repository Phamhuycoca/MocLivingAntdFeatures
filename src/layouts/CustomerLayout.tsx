import { useShop } from '@/app/providers/ShopProvider'
import { Logo } from '@/shared/components'
import { ArrowRightOutlined,HeartOutlined,MenuOutlined,SearchOutlined,SettingOutlined,ShoppingOutlined,UserOutlined } from '@ant-design/icons'
import { App,Badge,Button,Drawer,Form,Input,Layout,Menu,Space } from 'antd'
import { useState } from 'react'
import { Link,Outlet,useLocation,useNavigate } from 'react-router-dom'
const {Header,Content,Footer}=Layout
const navItems=[{key:'/',label:'Trang chủ'},{key:'/products',label:'Sản phẩm'},{key:'/collection',label:'Bộ sưu tập'},{key:'/design',label:'Thiết kế nội thất'},{key:'/blog',label:'Cảm hứng sống'}]
export default function CustomerLayout(){
 const {db}=useShop();const navigate=useNavigate();const {pathname}=useLocation();const {message}=App.useApp();const [search,setSearch]=useState(false);const [menu,setMenu]=useState(false);const [q,setQ]=useState('')
 const selected=pathname.startsWith('/products')?'/products':pathname
 const submit=(value:string)=>{setSearch(false);navigate('/products?q='+encodeURIComponent(value))}
 return <Layout className="customer-layout">
  <div className="topbar"><span>Miễn phí vận chuyển đơn hàng từ 5.000.000 ₫</span><Link to="/admin"><SettingOutlined/> Trang quản trị</Link></div>
  <Header className="store-header"><div className="wrap store-nav"><Logo/><Menu className="desktop-menu" selectedKeys={[selected]} mode="horizontal" items={navItems} onClick={({key})=>navigate(key)}/><Space size="middle" className="nav-icons">
  <Button type="text" aria-label="Tìm kiếm" icon={<SearchOutlined/>} onClick={()=>setSearch(true)}/>
  <Button type="text" aria-label="Tài khoản" className="desktop-icon" icon={<UserOutlined/>} onClick={()=>navigate('/account')}/>
  <Badge count={db.wishes.length} size="small"><Button type="text" aria-label="Yêu thích" className="desktop-icon" icon={<HeartOutlined/>} onClick={()=>navigate('/wishlist')}/></Badge>
  <Badge count={db.cart.reduce((s,r)=>s+r.qty,0)} size="small"><Button type="text" aria-label="Giỏ hàng" icon={<ShoppingOutlined/>} onClick={()=>navigate('/cart')}/></Badge>
  <Button type="text" className="mobile-menu" aria-label="Menu" icon={<MenuOutlined/>} onClick={()=>setMenu(true)}/>
  </Space></div></Header>
  <Drawer title="Tìm kiếm sản phẩm" open={search} onClose={()=>setSearch(false)} placement="top" height={200}><div className="wrap"><Input.Search placeholder="Tìm sofa, bàn ăn, giường..." size="large" value={q} onChange={e=>setQ(e.target.value)} onSearch={submit} enterButton="Tìm kiếm"/><div className="search-suggestions">{['Sofa','Gỗ sồi','Japandi'].map(v=><Button key={v} size="small" onClick={()=>submit(v)}>{v}</Button>)}</div></div></Drawer>
  <Drawer title={<Logo/>} open={menu} onClose={()=>setMenu(false)} placement="left"><Menu items={[...navItems,{key:'/account',label:'Tài khoản'},{key:'/wishlist',label:'Yêu thích'},{key:'/support',label:'Hỗ trợ'},{key:'/admin',label:'Quản trị'}]} onClick={({key})=>{navigate(key);setMenu(false)}}/></Drawer>
  <Content className="store-content"><Outlet/></Content>
  <Footer className="store-footer"><div className="wrap footer-grid"><div><h2>MỘC LIVING</h2><p>Nội thất tinh tế, cảm hứng từ thiên nhiên. Đem sự bình yên trở về không gian sống.</p></div><div><h4>Khám phá</h4>{navItems.slice(1).map(i=><Link key={i.key} to={i.key}>{i.label}</Link>)}</div><div><h4>Chăm sóc khách hàng</h4><Link to="/support">Bảo hành &amp; hỗ trợ</Link><Link to="/account/orders">Theo dõi đơn hàng</Link><Link to="/account">Tài khoản</Link></div><div><h4>Nhận ưu đãi từ Mộc</h4><p>Đăng ký nhận tin và cảm hứng mới.</p><Form onFinish={()=>message.success('Đã đăng ký (demo)')}><Space.Compact block><Form.Item name="email" rules={[{required:true,type:'email'}]} style={{flex:1,marginBottom:0}}><Input placeholder="Email của bạn"/></Form.Item><Button htmlType="submit" type="primary" icon={<ArrowRightOutlined/>}/></Space.Compact></Form></div></div><div className="wrap footer-copy">© 2026 Mộc Living · Giao diện Ant Design · Dữ liệu minh họa</div></Footer>
 </Layout>
}
