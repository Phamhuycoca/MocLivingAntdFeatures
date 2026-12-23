import { ApartmentOutlined,AppstoreOutlined,BarChartOutlined,BellOutlined,CalendarOutlined,CarOutlined,CreditCardOutlined,DatabaseOutlined,FileTextOutlined,GiftOutlined,HistoryOutlined,SafetyOutlined,ShoppingCartOutlined,ShoppingOutlined,SlidersOutlined,StarOutlined,TagsOutlined,TeamOutlined,ToolOutlined,UnlockOutlined,UserOutlined } from '@ant-design/icons';
export const groups=[
 {title:'Tổng quan',items:[['dashboard','Dashboard',<AppstoreOutlined/>],['reports','Báo cáo thống kê',<BarChartOutlined/>]]},
 {title:'Quản lý bán hàng',items:[['products','Sản phẩm',<ShoppingOutlined/>],['orders','Đơn hàng',<ShoppingCartOutlined/>],['customers','Khách hàng',<TeamOutlined/>],['promotions','Khuyến mãi',<GiftOutlined/>],['payments','Thanh toán',<CreditCardOutlined/>],['shipping','Vận chuyển & lắp đặt',<CarOutlined/>],['reviews','Đánh giá',<StarOutlined/>]]},
 {title:'Danh mục & kho',items:[['categories','Danh mục',<ApartmentOutlined/>],['attributes','Thuộc tính',<SlidersOutlined/>],['variants','Biến thể',<TagsOutlined/>],['brands','Thương hiệu',<TagsOutlined/>],['inventory','Quản lý kho',<DatabaseOutlined/>],['suppliers','Nhà cung cấp',<CarOutlined/>]]},
 {title:'Dịch vụ nội thất',items:[['designs','Yêu cầu thiết kế',<ToolOutlined/>],['projects','Thi công công trình',<CalendarOutlined/>],['warranties','Bảo hành & đổi trả',<SafetyOutlined/>]]},
 {title:'Hệ thống',items:[['users','Tài khoản nhân viên',<UserOutlined/>],['roles','Role & Permission',<UnlockOutlined/>],['content','Nội dung website',<FileTextOutlined/>],['notifications','Thông báo',<BellOutlined/>],['audit','Nhật ký hệ thống',<HistoryOutlined/>]]}
] as {title:string;items:[string,string,React.ReactNode][]}[]
export const adminNames=Object.fromEntries(groups.flatMap(g=>g.items.map(([key,label])=>[key,label])))
