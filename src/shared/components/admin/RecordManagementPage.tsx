import { adminNames } from '@/app/navigation/adminMenu'
import { useShop } from '@/app/providers/ShopProvider'
import { PageHeader,Status } from '@/shared/components'
import { IconAction,opts,pagination,required,Toolbar } from '@/shared/components/admin/ManagementControls'
import type { RecordItem } from '@/shared/types/record.types'
import { makeId,match } from '@/shared/utils/format'
import { DeleteOutlined,EditOutlined,EyeOutlined,PlusOutlined } from '@ant-design/icons'
import { App,Button,Card,Descriptions,Form,Input,Modal,Popconfirm,Select,Space,Table,Typography } from 'antd'
import { useState } from 'react'
const { Text } = Typography
export default function RecordManagementPage({moduleKey:k, statusOptions=['Hoạt động','Ngừng hoạt động']}:{moduleKey:string;statusOptions?:string[]}){
 const {db,update,audit}=useShop();const {message}=App.useApp();const [query,setQuery]=useState('');const [status,setStatus]=useState('');const [edit,setEdit]=useState<RecordItem|null>();const [view,setView]=useState<RecordItem>();const [form]=Form.useForm<RecordItem>();const records=db.modules[k]||[];const statuses=[...new Set([...statusOptions,...records.map(r=>r.status)])]
 const show=(r:RecordItem|null)=>{setEdit(r);form.resetFields();form.setFieldsValue(r||{id:makeId(k.toUpperCase().slice(0,3)),name:'',detail:'',status:statuses[0]})}
 const save=(v:RecordItem)=>{if(records.some(r=>r.id!==edit?.id&&r.id===v.id)){message.error('Mã đã tồn tại');return}update(d=>{if(edit){Object.assign(d.modules[k].find(x=>x.id===edit.id)!,v)}else d.modules[k].unshift(v);audit(d,(edit?'Cập nhật ':'Thêm ')+adminNames[k]+' '+v.id)});setEdit(undefined);message.success('Đã lưu dữ liệu')}
 const remove=(r:RecordItem)=>{update(d=>{d.modules[k]=d.modules[k].filter(x=>x.id!==r.id);audit(d,'Xóa '+adminNames[k]+' '+r.id)});message.success('Đã xóa bản ghi')}
 return <><PageHeader title={adminNames[k]} desc={'Quản lý và cập nhật dữ liệu '+adminNames[k].toLowerCase()+'.'} extra={k!=='audit'&&<Button type="primary" icon={<PlusOutlined/>} onClick={()=>show(null)}>Thêm mới</Button>}/>
 <Card><Toolbar query={query} setQuery={setQuery} status={status} setStatus={setStatus} statuses={statuses}/><Table<RecordItem> rowKey="id" dataSource={records.filter(x=>match(x,query)&&(!status||x.status===status))} pagination={pagination} scroll={{x:690}} columns={[{title:'Mã',dataIndex:'id',width:130},{title:'Tên / Tiêu đề',dataIndex:'name',render:v=><Text strong>{v}</Text>},{title:'Thông tin',dataIndex:'detail',render:v=><span style={{whiteSpace:'normal'}}>{v}</span>},{title:'Trạng thái',render:(_,r)=><Status value={r.status}/>,width:145},{title:'Thao tác',render:(_,r)=><Space size="small"><IconAction title="Chi tiết" icon={<EyeOutlined/>} onClick={()=>setView(r)}/>{k!=='audit'&&<><IconAction title="Chỉnh sửa" icon={<EditOutlined/>} onClick={()=>show(r)}/><Popconfirm title="Xóa bản ghi?" onConfirm={()=>remove(r)}><Button type="text" danger size="small" icon={<DeleteOutlined/>} aria-label="Xóa"/></Popconfirm></>}</Space>}]}/></Card>
 <Modal title={(edit?'Chỉnh sửa':'Thêm mới')+' · '+adminNames[k]} open={edit!==undefined} onCancel={()=>setEdit(undefined)} onOk={()=>form.submit()} okText="Lưu dữ liệu" cancelText="Hủy" forceRender><Form form={form} layout="vertical" onFinish={save}><Form.Item name="id" label="Mã" rules={required}><Input/></Form.Item><Form.Item name="name" label="Tên / Tiêu đề" rules={required}><Input/></Form.Item><Form.Item name="detail" label="Thông tin chi tiết" rules={required}><Input.TextArea rows={4}/></Form.Item><Form.Item name="status" label="Trạng thái" rules={required}><Select options={opts(statuses)}/></Form.Item></Form></Modal>
 <Modal title={view?.id+' · '+adminNames[k]} open={!!view} footer={null} onCancel={()=>setView(undefined)}>{view&&<Descriptions column={1} bordered items={[{key:'1',label:'Tên / Tiêu đề',children:view.name},{key:'2',label:'Thông tin',children:view.detail},{key:'3',label:'Trạng thái',children:<Status value={view.status}/>} ]}/>}</Modal></>
}
