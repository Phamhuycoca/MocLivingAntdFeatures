import { useShop } from '@/app/providers/ShopProvider'
import { Alert,App,Button,Form,Input,Typography } from 'antd'
const { Title } = Typography
export default function AccountSecurity(){
const {setProfile}=useShop();const {message}=App.useApp();

return <>{<><Title level={4}>Bảo mật (demo)</Title><Alert type="info" message="Không nhập mật khẩu thật. Đây chỉ là giao diện mô phỏng." showIcon style={{marginBottom:20}}/><Form layout="vertical" onFinish={()=>message.success('Đã mô phỏng đổi mật khẩu')}><Form.Item name="old" label="Mật khẩu hiện tại" rules={[{required:true}]}><Input.Password/></Form.Item><Form.Item name="password" label="Mật khẩu mới" rules={[{required:true,min:6}]}><Input.Password/></Form.Item><Form.Item name="confirm" label="Xác nhận mật khẩu" dependencies={['password']} rules={[{required:true},({getFieldValue})=>({validator:(_,v)=>v===getFieldValue('password')?Promise.resolve():Promise.reject(new Error('Không khớp'))})]}><Input.Password/></Form.Item><Button type="primary" htmlType="submit">Đổi mật khẩu</Button></Form><Button style={{marginTop:20}} onClick={()=>{setProfile({name:'Khách hàng',email:'',phone:''});message.success('Đã đăng xuất demo')}}>Đăng xuất</Button></>}</>
}
