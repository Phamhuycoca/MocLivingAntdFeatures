import { SearchOutlined } from '@ant-design/icons'
import { Button,Input,Select,Tooltip } from 'antd'
export const required=[{required:true,message:'Vui lòng nhập thông tin'}]
export const opts=(vals:string[])=>vals.map(value=>({label:value,value}))
export const pagination={pageSize:8,showSizeChanger:true,pageSizeOptions:[8,16,32],showTotal:(total:number)=>total+' bản ghi'}
export function Toolbar({query,setQuery,status,setStatus,statuses=[]}:{query:string;setQuery:(v:string)=>void;status?:string;setStatus?:(v:string)=>void;statuses?:string[]}){return <div className="table-toolbar"><Input allowClear prefix={<SearchOutlined/>} placeholder="Tìm kiếm..." value={query} onChange={e=>setQuery(e.target.value)} style={{maxWidth:320}}/>{statuses.length>0&&<Select allowClear placeholder="Tất cả trạng thái" value={status||undefined} onChange={v=>setStatus?.(v||'')} options={opts(statuses)} style={{minWidth:190}}/>}</div>}
export function IconAction({title,icon,onClick,danger=false}:{title:string;icon:React.ReactNode;onClick:()=>void;danger?:boolean}){return <Tooltip title={title}><Button type="text" size="small" danger={danger} onClick={onClick} icon={icon} aria-label={title}/></Tooltip>}
