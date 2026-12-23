import { Button,Card,Empty } from 'antd'
import { useNavigate } from 'react-router-dom'
export function EmptyAction({description,to='/' ,label='Khám phá ngay'}:{description:string;to?:string;label?:string}){const navigate=useNavigate();return <Card><Empty description={description}><Button type="primary" onClick={()=>navigate(to)}>{label}</Button></Empty></Card>}
