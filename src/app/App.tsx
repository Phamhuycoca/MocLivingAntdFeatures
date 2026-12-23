import { App as AntApp,ConfigProvider } from 'antd'
import viVN from 'antd/locale/vi_VN'
import { HashRouter } from 'react-router-dom'
import { ShopProvider } from './providers/ShopProvider'
import AppRoutes from './routes'
import { appTheme } from './theme'

export default function App(){
  return <ConfigProvider locale={viVN} theme={appTheme}>
    <AntApp><ShopProvider><HashRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}>
      <AppRoutes/>
    </HashRouter></ShopProvider></AntApp>
  </ConfigProvider>
}
