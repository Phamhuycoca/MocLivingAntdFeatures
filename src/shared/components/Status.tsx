import { statusColor } from '@/shared/utils/format'
import { Tag } from 'antd'
export function Status({value}:{value:string}){return <Tag color={statusColor(value)}>{value}</Tag>}
