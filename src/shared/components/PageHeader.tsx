import { Typography } from 'antd'
const { Text, Title } = Typography
export function PageHeader({title,desc,extra}:{title:string;desc?:string;extra?:React.ReactNode}){return <div className="page-head"><div><Title level={2} className="page-title">{title}</Title>{desc&&<Text type="secondary">{desc}</Text>}</div>{extra}</div>}
