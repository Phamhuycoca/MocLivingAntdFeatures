import { useShop } from '@/app/providers/ShopProvider'
import { CategoryGrid } from '@/features/categories/components/CategoryGrid'
import { ProductGrid } from '@/features/products/components/ProductGrid'
import { Photo } from '@/shared/components'
import { SectionHead } from '@/shared/components/SectionHead'
import { CarOutlined,CustomerServiceOutlined,SafetyCertificateOutlined,ToolOutlined } from '@ant-design/icons'
import { Typography } from 'antd'
import { Link } from 'react-router-dom'
const { Text } = Typography
const benefits=[{icon:<CarOutlined/>,title:'Giao hàng toàn quốc',desc:'Miễn phí từ 5 triệu'},{icon:<SafetyCertificateOutlined/>,title:'Bảo hành 24 tháng',desc:'An tâm sử dụng'},{icon:<ToolOutlined/>,title:'Lắp đặt tận nhà',desc:'Dịch vụ chuyên nghiệp'},{icon:<CustomerServiceOutlined/>,title:'Tư vấn tận tâm',desc:'Hỗ trợ 7 ngày/tuần'}]
export default function Home(){const {db}=useShop();return <div className="wrap">
  <section className="hero"><div className="hero-copy"><span className="eyebrow">Bộ sưu tập mới · 2026</span><h1>Không gian sống,<br/>theo cách của bạn.</h1><p>Khám phá nội thất tối giản, chất liệu tự nhiên và thiết kế hài hòa cho mọi khoảnh khắc ở nhà.</p><Link to="/collection" className="hero-cta">Khám phá bộ sưu tập</Link></div><div className="hero-image" role="img" aria-label="Phòng khách Japandi"/></section>
  <div className="benefits">{benefits.map(b=><div key={b.title} className="benefit">{b.icon}<div><strong>{b.title}</strong><Text type="secondary">{b.desc}</Text></div></div>)}</div>
  <section className="store-section"><SectionHead title="Khám phá theo không gian" desc="Chọn những món đồ phù hợp với ngôi nhà của bạn." link="/products"/><CategoryGrid/></section>
  <section className="store-section"><SectionHead title="Sản phẩm được yêu thích" desc="Những lựa chọn được khách hàng Mộc Living tin yêu." link="/products"/><ProductGrid products={db.products.slice(0,4)}/></section>
  <section className="design-banner"><div><span className="eyebrow">Dịch vụ thiết kế &amp; thi công</span><h2>Kiến tạo không gian của riêng bạn</h2><p>Lắng nghe phong cách sống và biến ngôi nhà mơ ước thành hiện thực.</p><Link to="/design" className="hero-cta">Đặt lịch tư vấn</Link></div><Photo img={4}/></section>
  <section className="store-section"><SectionHead title="Vừa về tại Mộc" desc="Các lựa chọn mới cho ngôi nhà."/><ProductGrid products={db.products.slice(4,8)}/></section>
 </div>}
