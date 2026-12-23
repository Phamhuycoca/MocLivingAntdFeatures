import { useShop } from '@/app/providers/ShopProvider'
import { PageHeader,Status } from '@/shared/components'
import { Button,List } from 'antd'
import { Link } from 'react-router-dom'
export default function MyDesignRequests(){
const {db}=useShop();const p=db.profile;

return <>{<><PageHeader title="Yêu cầu thiết kế" extra={<Link to="/design"><Button type="primary">Tạo yêu cầu</Button></Link>}/><List dataSource={db.modules.designs.filter(r=>r.mine||r.owner===p.email&&p.email)} renderItem={r=><List.Item extra={<Status value={r.status}/> }><List.Item.Meta title={r.id+' · '+r.name} description={r.detail}/></List.Item>}/></>}</>
}
