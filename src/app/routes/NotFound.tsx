import { Button, Result } from 'antd'
import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()
  return <Result status="404" title="Không tìm thấy trang" extra={<Button type="primary" onClick={()=>navigate('/')}>Trang chủ</Button>}/>
}
