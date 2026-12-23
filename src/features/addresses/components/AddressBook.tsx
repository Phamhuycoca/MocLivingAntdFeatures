import { useShop } from '@/app/providers/ShopProvider'
import type { Address } from '@/features/addresses/types'
import { PageHeader } from '@/shared/components'
import { makeId } from '@/shared/utils/format'
import { PlusOutlined } from '@ant-design/icons'
import { App,Button,Form,Input,List,Modal,Popconfirm } from 'antd'
import { useState } from 'react'
export default function AddressBook(){
const {db,update}=useShop();const {message}=App.useApp();const [addr,setAddr]=useState(false);const p=db.profile;

return <>{<><PageHeader title="Sổ địa chỉ" extra={<Button type="primary" icon={<PlusOutlined/>} onClick={()=>setAddr(true)}>Thêm địa chỉ</Button>}/><List dataSource={db.addresses} locale={{emptyText:'Chưa có địa chỉ'}} renderItem={(a,i)=><List.Item actions={[<Popconfirm key="del" title="Xóa địa chỉ?" onConfirm={()=>update(d=>{d.addresses.splice(i,1)})}><Button danger type="link">Xóa</Button></Popconfirm>]}><List.Item.Meta title={a.name+' · '+a.phone} description={a.detail}/></List.Item>}/></>} <Modal title="Thêm địa chỉ" open={addr} footer={null} onCancel={()=>setAddr(false)} destroyOnClose><Form<Address> layout="vertical" initialValues={{name:p.name,phone:p.phone}} onFinish={v=>{update(d=>d.addresses.push({...v,id:makeId('DC')}));setAddr(false);message.success('Đã lưu địa chỉ')}}>{(['name','phone','detail'] as const).map((n,i)=><Form.Item name={n} key={n} label={['Người nhận','Điện thoại','Địa chỉ đầy đủ'][i]} rules={[{required:true}]}><Input/></Form.Item>)}<Button type="primary" htmlType="submit" block>Lưu địa chỉ</Button></Form></Modal>
</>
}
