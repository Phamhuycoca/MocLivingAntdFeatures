import AttributesManagementPage from '@/features/attributes/pages/AttributesManagementPage'
import AuditManagementPage from '@/features/audit/pages/AuditManagementPage'
import BrandsManagementPage from '@/features/brands/pages/BrandsManagementPage'
import CategoriesManagementPage from '@/features/categories/pages/CategoriesManagementPage'
import ContentManagementPage from '@/features/content/pages/ContentManagementPage'
import CustomersManagementPage from '@/features/customers/pages/CustomersManagementPage'
import DashboardPage from '@/features/dashboard/pages/DashboardPage'
import DesignsManagementPage from '@/features/designs/pages/DesignsManagementPage'
import InventoryPage from '@/features/inventory/pages/InventoryPage'
import NotificationsManagementPage from '@/features/notifications/pages/NotificationsManagementPage'
import OrderManagementPage from '@/features/orders/pages/OrderManagementPage'
import PaymentManagementPage from '@/features/payments/pages/PaymentManagementPage'
import ProductManagementPage from '@/features/products/pages/ProductManagementPage'
import ProjectsManagementPage from '@/features/projects/pages/ProjectsManagementPage'
import PromotionsManagementPage from '@/features/promotions/pages/PromotionsManagementPage'
import ReportsPage from '@/features/reports/pages/ReportsPage'
import ReviewsManagementPage from '@/features/reviews/pages/ReviewsManagementPage'
import RolesManagementPage from '@/features/roles/pages/RolesManagementPage'
import ShippingManagementPage from '@/features/shipping/pages/ShippingManagementPage'
import SuppliersManagementPage from '@/features/suppliers/pages/SuppliersManagementPage'
import UsersManagementPage from '@/features/users/pages/UsersManagementPage'
import VariantsManagementPage from '@/features/variants/pages/VariantsManagementPage'
import WarrantiesManagementPage from '@/features/warranties/pages/WarrantiesManagementPage'
import AdminLayout from '@/layouts/AdminLayout'
import { Navigate, type RouteObject } from 'react-router-dom'
import NotFound from './NotFound'

export const adminRoutes: RouteObject = {
  path: 'admin',
  element: <AdminLayout/>,
  children: [
    { index: true, element: <Navigate to="/admin/dashboard" replace/> },
    { path: 'dashboard', element: <DashboardPage/> },
    { path: 'reports', element: <ReportsPage/> },
    { path: 'products', element: <ProductManagementPage/> },
    { path: 'orders', element: <OrderManagementPage/> },
    { path: 'inventory', element: <InventoryPage/> },
    { path: 'payments', element: <PaymentManagementPage/> },
    { path: 'shipping', element: <ShippingManagementPage/> },
    { path: 'categories', element: <CategoriesManagementPage/> },
    { path: 'attributes', element: <AttributesManagementPage/> },
    { path: 'variants', element: <VariantsManagementPage/> },
    { path: 'brands', element: <BrandsManagementPage/> },
    { path: 'suppliers', element: <SuppliersManagementPage/> },
    { path: 'customers', element: <CustomersManagementPage/> },
    { path: 'users', element: <UsersManagementPage/> },
    { path: 'roles', element: <RolesManagementPage/> },
    { path: 'promotions', element: <PromotionsManagementPage/> },
    { path: 'reviews', element: <ReviewsManagementPage/> },
    { path: 'designs', element: <DesignsManagementPage/> },
    { path: 'projects', element: <ProjectsManagementPage/> },
    { path: 'warranties', element: <WarrantiesManagementPage/> },
    { path: 'content', element: <ContentManagementPage/> },
    { path: 'notifications', element: <NotificationsManagementPage/> },
    { path: 'audit', element: <AuditManagementPage/> },
    { path: '*', element: <NotFound/> },
  ],
}
