import { adminNames,groups } from '@/app/navigation/adminMenu'
import { useShop } from '@/app/providers/ShopProvider'
import { Logo } from '@/shared/components'
import { BellOutlined,LogoutOutlined,MenuFoldOutlined,MenuUnfoldOutlined,ReloadOutlined,SearchOutlined,ShopOutlined } from '@ant-design/icons'
import { App,AutoComplete,Avatar,Button,Drawer,Dropdown,Grid,Input,Layout,Menu,Space,Typography } from 'antd'
import { useState } from 'react'
import { Outlet,useLocation,useNavigate } from 'react-router-dom'
const {Sider,Header,Content}=Layout
export default function AdminLayout(){
 const [collapsed,setCollapsed]=useState(false);const [drawer,setDrawer]=useState(false);const nav=useNavigate();const {pathname}=useLocation();const key=pathname.split('/')[2]||'dashboard';const screen=Grid.useBreakpoint();const {reset}=useShop();const {modal}=App.useApp();const menuItems=groups.map(g=>({type:'group' as const,label:g.title,children:g.items.map(([k,label,icon])=>({key:k,label,icon}))}))
 const resetData=()=>modal.confirm({title:'Khôi phục dữ liệu mẫu?',content:'Mọi thay đổi trong bản demo trên trình duyệt sẽ bị xóa.',okText:'Khôi phục',cancelText:'Hủy',onOk:reset})
 const menu=<Menu mode="inline" selectedKeys={[key]} items={menuItems} onClick={({key})=>{nav('/admin/'+key);setDrawer(false)}}/>
 return <Layout className="admin-layout"><Sider width={248} collapsedWidth={76} theme="light" collapsed={collapsed} className={'admin-sider '+(!screen.lg?'mobile-hide':'')}><div className="side-brand"><Logo/></div>{menu}<div className="side-foot"><Button block type="text" icon={<LogoutOutlined/>} onClick={()=>nav('/')}>{!collapsed&&'Về cửa hàng'}</Button></div></Sider>
 <Drawer placement="left" width={270} open={drawer} onClose={()=>setDrawer(false)} title={<Logo/>} styles={{body:{padding:0}}}>{menu}</Drawer>
 <Layout className="admin-main"><Header className="admin-header"><Space><Button type="text" aria-label="Thu gọn menu" icon={collapsed?<MenuUnfoldOutlined/>:<MenuFoldOutlined/>} onClick={()=>screen.lg?setCollapsed(!collapsed):setDrawer(true)}/><AutoComplete className="admin-search" style={{width:260}} placeholder="Tìm kiếm chức năng..." options={Object.entries(adminNames).map(([value,label])=>({value,label}))} filterOption={(input,o)=>String(o?.label??'').toLowerCase().includes(input.toLowerCase())} onSelect={v=>nav('/admin/'+v)}><Input prefix={<SearchOutlined/>}/></AutoComplete></Space><Space size="middle"><Button icon={<ShopOutlined/>} onClick={()=>nav('/')} className="store-button">Xem cửa hàng</Button><Button type="text" icon={<BellOutlined/>} aria-label="Thông báo" onClick={()=>nav('/admin/notifications')}/><Dropdown menu={{items:[{key:'reset',label:'Khôi phục dữ liệu mẫu',icon:<ReloadOutlined/>},{key:'store',label:'Về cửa hàng',icon:<LogoutOutlined/>}],onClick:({key})=>key==='reset'?resetData():nav('/')}} trigger={['click']}><Space className="admin-profile"><Avatar style={{background:'#e5ecdf',color:'#526449'}}>AD</Avatar><div className="profile-text"><strong>Quản trị viên</strong><Typography.Text type="secondary">Administrator</Typography.Text></div></Space></Dropdown></Space></Header>
 <Content className="admin-content"><Outlet/></Content></Layout></Layout>
}
