import { InputNumber } from 'antd'
export function Quantity({value,max,onChange}:{value:number;max:number;onChange:(n:number)=>void}){return <InputNumber min={1} max={Math.max(max,1)} value={value} onChange={n=>n&&onChange(n)} style={{width:90}} aria-label="Số lượng"/>}
