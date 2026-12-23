import { Rate,Space,Typography } from 'antd'
const { Text } = Typography
export function StarRating({rating}:{rating:number}){return <Space><Rate disabled allowHalf value={Math.round(rating*2)/2}/><Text type="secondary">{rating.toFixed(1)} / 5</Text></Space>}
