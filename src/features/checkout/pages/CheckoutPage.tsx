import { useShop } from '@/app/providers/ShopProvider'
import OrderSummary from '@/features/cart/components/OrderSummary'
import type { CheckoutForm } from '@/features/checkout/types'
import { EmptyAction,PageHeader } from '@/shared/components'
import { Alert,App,Card,Checkbox,Form,Input,Radio,Select,Steps,Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
const { Title } = Typography
export default function Checkout(){
 const {db,placeOrder}=useShop();const [form]=Form.useForm<CheckoutForm>();const nav=useNavigate();const {modal}=App.useApp()
 const finish=(v:CheckoutForm)=>{const o=placeOrder(v);if(!o)return;nav('/account/orders');modal.success({title:'Đặt hàng thành công',content:<>Mã đơn hàng: <strong>{o.id}</strong><br/>Đây là đơn hàng mô phỏng. Không có giao dịch thanh toán thật.</>,okText:'Xem đơn hàng'})}
 if(!db.cart.length)return <div className="wrap page-content"><PageHeader title="Thanh toán"/><EmptyAction description="Chưa có sản phẩm trong giỏ" to="/products"/></div>
 return <div className="wrap page-content"><PageHeader title="Thanh toán"/><Steps className="checkout-steps" current={1} items={[{title:'Giỏ hàng'},{title:'Giao hàng & thanh toán'},{title:'Hoàn tất'}]}/>
 <div className="split"><Card title="Thông tin nhận hàng"><Form id="checkoutForm" form={form} layout="vertical" initialValues={{...db.profile,name:db.profile.name==='Khách hàng'?'':db.profile.name,method:'COD',install:false,invoice:false}} onFinish={finish}>
 {db.addresses.length>0&&<Form.Item label="Chọn địa chỉ đã lưu"><Select placeholder="Chọn địa chỉ" options={db.addresses.map((a,i)=>({label:a.detail,value:i}))} onChange={i=>{const a=db.addresses[i];form.setFieldsValue({name:a.name,phone:a.phone,address:a.detail})}}/></Form.Item>}
 <div className="form-grid"><Form.Item name="name" label="Họ và tên" rules={[{required:true}]}><Input/></Form.Item><Form.Item name="phone" label="Số điện thoại" rules={[{required:true}]}><Input/></Form.Item><Form.Item name="email" label="Email" rules={[{required:true,type:'email'}]}><Input/></Form.Item><Form.Item name="city" label="Tỉnh / Thành phố" rules={[{required:true}]}><Input/></Form.Item></div>
 <Form.Item name="address" label="Địa chỉ giao hàng" rules={[{required:true}]}><Input/></Form.Item><Form.Item name="note" label="Ghi chú giao hàng"><Input.TextArea rows={3}/></Form.Item>
 <Title level={5}>Dịch vụ</Title><Form.Item name="install" valuePropName="checked" style={{marginBottom:10}}><Checkbox>Yêu cầu lắp đặt nội thất tại nhà</Checkbox></Form.Item><Form.Item name="invoice" valuePropName="checked"><Checkbox>Yêu cầu hóa đơn</Checkbox></Form.Item><Title level={5}>Phương thức thanh toán</Title>
 <Form.Item name="method" rules={[{required:true}]}><Radio.Group className="payment-methods">{['COD','VNPay (demo)','MoMo (demo)','Chuyển khoản (demo)'].map(s=><Radio value={s} key={s}>{s}</Radio>)}</Radio.Group></Form.Item><Alert type="info" showIcon message="Chỉ mô phỏng thanh toán, không nhập thông tin ngân hàng thật."/>
 </Form></Card><OrderSummary checkout/></div></div>
}
