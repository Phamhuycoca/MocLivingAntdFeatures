import assert from 'node:assert/strict'
import { matchRoutes, type RouteObject } from 'react-router-dom'
import { adminRoutes } from '@/app/routes/adminRoutes'
import { customerRoutes } from '@/app/routes/customerRoutes'
import { groups } from '@/app/navigation/adminMenu'

const routes: RouteObject[] = [customerRoutes, adminRoutes]
for (const [key] of groups.flatMap(g => g.items)) {
  const match = matchRoutes(routes, '/admin/' + key)
  assert.equal(match?.at(-1)?.route.path, key, 'Missing admin route: ' + key)
}
const customerPaths = ['/', '/home', '/catalog', '/detail/1', '/products', '/products/1', '/collection', '/cart', '/checkout', '/wishlist', '/account', '/account/orders', '/design', '/support', '/blog']
for(const path of customerPaths) {
  const match = matchRoutes(routes, path)
  assert.ok(match?.length, 'Missing customer route: ' + path)
}
console.log('PASS: all 23 admin modules and 15 customer routes')
