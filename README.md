# Mộc Living - React + TypeScript + Ant Design

Frontend mô phỏng hệ thống bán và quản lý nội thất, gồm **Customer Website** và **Admin Dashboard**.
Không cần ASP.NET Core, Web API, database hoặc Docker để chạy bản này.

## Công nghệ
- React 18 + TypeScript
- Ant Design 5, Ant Design Icons, locale tiếng Việt
- Vite 6 + React Router 6 (HashRouter)
- Context API + localStorage
- CSS responsive, ảnh nội thất mẫu có sẵn trong public/

## Cài đặt và chạy (Windows / VS Code)

Yêu cầu Node.js 20 trở lên (khuyến nghị Node.js 22 LTS hoặc mới hơn).

```powershell
npm ci
npm run dev
```

Mở địa chỉ Vite in tại Terminal (thường là http://localhost:5173).

- Customer: http://localhost:5173/#/
- Admin: http://localhost:5173/#/admin/dashboard
- Có nút chuyển nhanh "Trang quản trị" / "Xem cửa hàng".
- Chưa cần đăng nhập thật, không dùng mật khẩu thật khi thử.

Build và kiểm tra TypeScript:

```powershell
npm run typecheck
npm run build
npm run preview
```

Có thể triển khai thư mục dist/ lên static hosting. Dùng server HTTP để mở bản build.

## Cấu trúc theo feature

Mỗi thư mục con của `src/features/` là một nghiệp vụ. Màn hình quản trị và khách hàng thuộc cùng nghiệp vụ được giữ chung feature để dùng chung kiểu dữ liệu và logic.

```
src/
├── app/
│   ├── App.tsx                  # ConfigProvider, HashRouter
│   ├── theme.ts                 # Theme Ant Design
│   ├── routes/
│   │   ├── customerRoutes.tsx   # Routes cửa hàng
│   │   ├── adminRoutes.tsx      # Routes quản trị
│   │   └── index.tsx
│   ├── navigation/adminMenu.tsx
│   ├── providers/ShopProvider.tsx
│   └── store/
│       ├── database.types.ts    # Kiểu dữ liệu tổng hợp
│       ├── mockDatabase.ts       # Ghép các array khởi tạo
│       └── storage.ts           # Đọc và lưu localStorage
├── layouts/
│   ├── CustomerLayout.tsx
│   └── AdminLayout.tsx
├── features/                    # 33 module chức năng
│   ├── home/
│   ├── products/
│   ├── categories/
│   ├── attributes/
│   ├── variants/
│   ├── brands/
│   ├── collections/
│   ├── cart/
│   ├── checkout/
│   ├── orders/
│   ├── inventory/
│   ├── payments/
│   ├── shipping/
│   ├── customers/
│   ├── suppliers/
│   ├── promotions/
│   ├── reviews/
│   ├── account/
│   ├── addresses/
│   ├── wishlist/
│   ├── viewed/
│   ├── security/
│   ├── designs/
│   ├── projects/
│   ├── warranties/
│   ├── blog/
│   ├── dashboard/
│   ├── reports/
│   ├── users/
│   ├── roles/
│   ├── content/
│   ├── notifications/
│   └── audit/
├── shared/
│   ├── components/             # Logo, Photo, Status, PageHeader...
│   │   └── admin/              # CRUD, lọc, phân trang dùng chung
│   ├── types/record.types.ts
│   └── utils/format.ts
├── main.tsx
└── style.css
```

Ví dụ, feature sản phẩm gồm:

```
features/products/
├── pages/
│   ├── ProductListPage.tsx        # Danh sách sản phẩm (khách)
│   ├── ProductDetailPage.tsx      # Chi tiết sản phẩm (khách)
│   └── ProductManagementPage.tsx  # CRUD sản phẩm (admin)
├── components/
│   ├── ProductCard.tsx
│   ├── ProductGrid.tsx
│   └── StarRating.tsx
├── mockData.ts                   # Array sản phẩm
└── types.ts                      # Product
```

Các feature có cấu trúc tùy theo nhu cầu: `pages/` là màn hình, `components/` là UI riêng, `services/` là xử lý dữ liệu/nghiệp vụ, `types.ts` là kiểu TypeScript, `mockData.ts` là array, `config.ts` là cấu hình module. Không tạo file hoặc thư mục rỗng.

- Đơn hàng, giỏ hàng, thanh toán đặt hàng và khuyến mãi có service riêng; ShopProvider điều phối cập nhật dữ liệu giữa các module.
- Mỗi phần trong tài khoản (hồ sơ, đơn hàng, địa chỉ, yêu thích, đã xem, ưu đãi, thiết kế, bảo hành, thông báo, bảo mật) có component trong feature tương ứng.
- Các module CRUD dùng bảng/Form/Modal Ant Design chung tại `shared/components/admin/RecordManagementPage.tsx`, mỗi module có page, seed và trạng thái riêng. Báo cáo, vận chuyển và thanh toán tái sử dụng màn hình nền chung tương ứng, thay vì nhân bản logic.
- Alias `@/` trỏ tới `src/`, cấu hình trong TypeScript và Vite.

## Thêm một module mới

1. Tạo folder `src/features/ten-module/`, sau đó thêm page, component, type và mock data cần thiết.
2. Nếu dùng dữ liệu chung, đăng ký seed trong `app/store/mockDatabase.ts` và cập nhật type.
3. Thêm route trong `app/routes/customerRoutes.tsx` hoặc `app/routes/adminRoutes.tsx`.
4. Nếu là chức năng quản trị, thêm menu tương ứng trong `app/navigation/adminMenu.tsx`.
5. Khi dùng API thật, đặt API client/service trong feature; thay dần các thao tác mock bằng API. Giữ frontend thuần cho đến khi có backend.

## Các component Ant Design chính
Layout, Menu, Card, Row, Col, Statistic, Table (sort, filter, pagination), Form, Input,
InputNumber, Select, Modal, Popconfirm, Drawer, Steps, Tabs, Descriptions, DatePicker,
Upload, Rate, Badge, Tag, Alert, Avatar, ConfigProvider, App/message.

## Luồng demo
1. Customer: vào Sản phẩm, chọn sản phẩm, chọn màu/kích thước, thêm giỏ, sử dụng mã WELCOME10 hoặc MOC100, đặt hàng COD hoặc thanh toán demo.
2. Admin: vào Đơn hàng để thấy đơn mới và cập nhật trạng thái; Customer xem trạng thái trong Tài khoản.
3. Admin: Quản lý sản phẩm, nhập/xuất/kiểm kê tồn kho; dữ liệu tự cập nhật ở cả hai phía.
4. Khách gửi yêu cầu thiết kế hoặc bảo hành; Admin mở module tương ứng để xử lý trạng thái.
5. Các nhóm CRUD danh mục, thuộc tính, biến thể, thương hiệu, nhà cung cấp, khách hàng, khuyến mãi, đánh giá, thiết kế, thi công, bảo hành, tài khoản, quyền, nội dung, thông báo và audit.
6. Báo cáo CSV, dashboard thống kê, biểu đồ minh họa.

## Dữ liệu
- Array khởi tạo trong `src/features/<feature>/mockData.ts`, được tổng hợp tại `src/app/store/mockDatabase.ts`.
- Store sử dụng khóa localStorage `moc-living-antd-v2`; nếu chưa có, có thể lấy dữ liệu từ bản HTML cũ (`moc-living-v1`).
- Để khôi phục dữ liệu mẫu: vào Admin, bấm avatar Quản trị viên > Khôi phục dữ liệu mẫu.
- Khi có backend, thay các thao tác trong service và ShopProvider bằng gọi API có typed DTO, token và error handling. Không dùng localStorage làm nguồn dữ liệu chính cho hệ thống sản xuất.

## Giới hạn
Dự án frontend demo chưa có xác thực, xác minh email, OAuth, JWT, phân quyền thực tế, thanh toán, chat realtime, tải tệp hoặc thông báo từ server. Chỉ lưu tên tệp thiết kế. Một số module thiết kế/thi công, công nợ, CMS, quyền và thông báo là CRUD/trạng thái mẫu; chưa có quy trình nghiệp vụ sâu. Voucher chỉ hỗ trợ hai mã mẫu. Biểu đồ doanh thu và phân bổ danh mục là dữ liệu minh họa, KPI và bảng đơn hàng lấy dữ liệu trong store. Chưa có 3D/AR. Hình ảnh minh họa do AI tạo, không đại diện hàng hóa thật. Dữ liệu trên mỗi trình duyệt được lưu độc lập.

## Kiểm tra regression

Sau khi cài dependencies, có thể chạy các test nghiệp vụ mock và khớp route bằng esbuild (đã có trong lockfile của Vite):

```powershell
npx --no-install esbuild tests/mock-flow.test.ts --bundle --platform=node --format=cjs --outfile=.test-build/mock-flow.cjs
node .test-build/mock-flow.cjs
npx --no-install esbuild tests/routes.test.ts --bundle --platform=node --format=cjs --outfile=.test-build/routes.cjs
node .test-build/routes.cjs
```

Test kiểm tra giỏ hàng, voucher, đặt hàng, tồn kho, hủy đơn, localStorage và route; chưa thay thế kiểm thử giao diện trên trình duyệt.
