import ProfileForm from '@/features/account/components/ProfileForm'
import AddressBook from '@/features/addresses/components/AddressBook'
import MyDesignRequests from '@/features/designs/components/MyDesignRequests'
import MyNotifications from '@/features/notifications/components/MyNotifications'
import MyOrders from '@/features/orders/components/MyOrders'
import MyVouchers from '@/features/promotions/components/MyVouchers'
import AccountSecurity from '@/features/security/components/AccountSecurity'
import RecentlyViewed from '@/features/viewed/components/RecentlyViewed'
import MyWarrantyRequests from '@/features/warranties/components/MyWarrantyRequests'
import FavoriteProducts from '@/features/wishlist/components/FavoriteProducts'
import { PageHeader } from '@/shared/components'
import { BellOutlined,EnvironmentOutlined,EyeOutlined,GiftOutlined,HeartOutlined,SafetyOutlined,SettingOutlined,ShoppingOutlined,ToolOutlined,UserOutlined } from '@ant-design/icons'
import { Card,Menu } from 'antd'
import { useNavigate,useParams } from 'react-router-dom'
const nav=[['profile','Hồ sơ cá nhân',<UserOutlined/>],['orders','Đơn hàng của tôi',<ShoppingOutlined/>],['addresses','Sổ địa chỉ',<EnvironmentOutlined/>],['wishlist','Yêu thích',<HeartOutlined/>],['viewed','Đã xem',<EyeOutlined/>],['vouchers','Ưu đãi của tôi',<GiftOutlined/>],['designs','Yêu cầu thiết kế',<ToolOutlined/>],['warranties','Bảo hành',<SafetyOutlined/>],['notifications','Thông báo',<BellOutlined/>],['security','Bảo mật',<SettingOutlined/>]] as const
const tabs: Record<string,React.ComponentType> = {
  profile: ProfileForm,
  orders: MyOrders,
  addresses: AddressBook,
  wishlist: FavoriteProducts,
  viewed: RecentlyViewed,
  vouchers: MyVouchers,
  designs: MyDesignRequests,
  warranties: MyWarrantyRequests,
  notifications: MyNotifications,
  security: AccountSecurity,
}
export default function AccountPage(){
 const {tab='profile'}=useParams();const navigate=useNavigate();const CurrentTab=Object.hasOwn(tabs,tab)?tabs[tab]:ProfileForm;
 return <div className="wrap page-content"><PageHeader title="Tài khoản của tôi"/><div className="account-layout"><Card className="account-menu" styles={{body:{padding:10}}}><Menu mode="inline" selectedKeys={[tab]} items={nav.map(([key,label,icon])=>({key,label,icon}))} onClick={({key})=>navigate('/account/'+key)}/></Card><Card><CurrentTab key={tab}/></Card></div>
 </div>
}
