import { Typography } from 'antd'
import { Link } from 'react-router-dom'
const { Text } = Typography
export function SectionHead({title,desc,link}:{title:string;desc?:string;link?:string}){return <div className="section-head"><div><h2>{title}</h2>{desc&&<Text type="secondary">{desc}</Text>}</div>{link&&<Link className="text-link" to={link}>Xem tất cả</Link>}</div>}
