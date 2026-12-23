import { useShop } from '@/app/providers/ShopProvider'
import { App,Button,List,Tag,Typography } from 'antd'
const { Title } = Typography
export default function MyVouchers(){
const {db}=useShop();const {message}=App.useApp();

return <>{<><Title level={4}>Ưu đãi của tôi</Title><Tag color="gold">Silver · 120 điểm</Tag><List style={{marginTop:16}} dataSource={db.modules.promotions.filter(x=>x.status==='Hoạt động')} renderItem={r=><List.Item actions={[<Button key="copy" onClick={()=>{navigator.clipboard?.writeText(r.id).catch(()=>{});message.info('Mã: '+r.id)}}>Sao chép</Button>]}><List.Item.Meta title={r.id} description={r.detail}/></List.Item>}/></>}</>
}
