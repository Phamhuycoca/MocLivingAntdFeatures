import Account from '@/features/account/pages/AccountPage'
import Blog from '@/features/blog/pages/BlogPage'
import Cart from '@/features/cart/pages/CartPage'
import Checkout from '@/features/checkout/pages/CheckoutPage'
import Collection from '@/features/collections/pages/CollectionPage'
import Design from '@/features/designs/pages/DesignPage'
import Home from '@/features/home/pages/HomePage'
import ProductDetail from '@/features/products/pages/ProductDetailPage'
import Catalog from '@/features/products/pages/ProductListPage'
import Support from '@/features/warranties/pages/SupportPage'
import Wishlist from '@/features/wishlist/pages/WishlistPage'
import CustomerLayout from '@/layouts/CustomerLayout'
import { Navigate, useParams, type RouteObject } from 'react-router-dom'

function LegacyDetail() {
  const { id } = useParams()
  return <Navigate to={'/products/'+id} replace/>
}

export const customerRoutes: RouteObject = {
  element: <CustomerLayout/>,
  children: [
    { index: true, element: <Home/> },
    { path: 'home', element: <Navigate to="/" replace/> },
    { path: 'catalog', element: <Navigate to="/products" replace/> },
    { path: 'detail/:id', element: <LegacyDetail/> },
    { path: 'products', element: <Catalog/> },
    { path: 'products/:id', element: <ProductDetail/> },
    { path: 'collection', element: <Collection/> },
    { path: 'cart', element: <Cart/> },
    { path: 'checkout', element: <Checkout/> },
    { path: 'wishlist', element: <Wishlist/> },
    { path: 'account', element: <Account/> },
    { path: 'account/:tab', element: <Account/> },
    { path: 'design', element: <Design/> },
    { path: 'support', element: <Support/> },
    { path: 'blog', element: <Blog/> },
  ],
}
