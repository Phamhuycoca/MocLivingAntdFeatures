import { useShop } from '@/app/providers/ShopProvider'
import { PageHeader,Status } from '@/shared/components'
import { Button,List } from 'antd'
import { Link } from 'react-router-dom'
export default function MyWarrantyRequests(){
const {db}=useShop();const p=db.profile;

return <>{<><PageHeader title="Yêu cầu bảo hành" extra={<Link to="/support"><Button type="primary">Tạo yêu cầu</Button></Link>}/><List dataSource={db.modules.warranties.filter(r=>r.mine||r.owner===p.email&&p.email)} renderItem={r=><List.Item extra={<Status value={r.status}/> }><List.Item.Meta title={r.id+' · '+r.name} description={r.detail}/></List.Item>}/></>}</>
}
