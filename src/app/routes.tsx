import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import { Permission } from "@/config/rolePermissions";

export interface AppRoute {
  path: string;
  /** Omit for pages every signed-in user may open. */
  permission?: Permission;
  Component: LazyExoticComponent<ComponentType>;
}

// Pages are code-split: each is downloaded the first time it is opened.
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const BranchPage = lazy(() => import("@/pages/Branch/BranchPage"));
const CreateBranch = lazy(() => import("@/pages/Branch/CreateBranchPage"));
const EditBranchPage = lazy(() => import("@/pages/Branch/EditBranchPage"));
const AssignBranch = lazy(() => import("@/pages/Branch/AssignManagerPage"));
const RevokeManager = lazy(() => import("@/pages/Branch/RevokeManagerPage"));
const BranchDetailsPage = lazy(() => import("@/pages/Branch/BranchDetailsPage"));
const StaffPage = lazy(() => import("@/pages/Staff/StaffPage"));
const CreateStaffPage = lazy(() => import("@/pages/Staff/CreateStaffPage"));
const EditStaffPage = lazy(() => import("@/pages/Staff/EditStaffPage"));
const StaffDetailsPage = lazy(() => import("@/pages/Staff/StaffDetailsPage"));
const OrdersPage = lazy(() => import("@/pages/orders/OrdersPage"));
const OrderItemCategoriesPage = lazy(() => import("@/pages/orders/OrderItemCategoriesPage"));
const ServiceTypesPage = lazy(() => import("@/pages/orders/ServiceTypesPage"));
const CreateOrder = lazy(() => import("@/features/orders/components/CreateOrder"));
const OrderDetails = lazy(() => import("@/features/orders/components/OrderDetails"));
const DispatchPage = lazy(() => import("@/pages/DispatchPage"));
const BatchPage = lazy(() => import("@/pages/Batch/BatchPage"));
const CreateBatchPage = lazy(() => import("@/pages/Batch/CreateBatchPage"));
const BatchDetailsPage = lazy(() => import("@/pages/Batch/BatchDetailsPage"));
const OfficerBatchesPage = lazy(() => import("@/pages/Batch/OfficerBatchesPage"));
const FleetPage = lazy(() => import("@/pages/Fleet/FleetPage"));
const CreateVehiclePage = lazy(() => import("@/pages/Fleet/CreateVehiclePage"));
const CreateVehicleTypePage = lazy(() => import("@/pages/Fleet/CreateVehicleTypePage"));
const EditVehicleTypePage = lazy(() => import("@/pages/Fleet/EditVehicleTypePage"));
const EditVehiclePage = lazy(() => import("@/pages/Fleet/EditVehiclePage"));
const MaintenanceLogPage = lazy(() => import("@/pages/Fleet/MaintenanceLogPage"));
const CreateMaintenanceLogPage = lazy(() => import("@/pages/Fleet/CreateMaintenanceLogPage"));
const EditMaintenanceLogPage = lazy(() => import("@/pages/Fleet/EditMaintenanceLogPage"));
const VehicleDetailsPage = lazy(() => import("@/pages/Fleet/VehicleDetailsPage"));
const CustomerPage = lazy(() => import("@/pages/Customer/CustomerPage"));
const CustomerDetailsPage = lazy(() => import("@/pages/Customer/CustomerDetailsPage"));
const CreateCustomerPage = lazy(() => import("@/pages/Customer/CreateCustomerPage"));
const EditCustomerPage = lazy(() => import("@/pages/Customer/EditCustomerPage"));
const CorporateClientsPage = lazy(() => import("@/pages/Customer/CorporateClientsPage"));
const LoyaltyProgramPage = lazy(() => import("@/pages/Customer/LoyaltyProgramPage"));
const AddPointsPage = lazy(() => import("@/pages/Customer/AddPointsPage"));
const ComplaintsPage = lazy(() => import("@/pages/Customer/ComplaintsPage"));
const CreateComplaintPage = lazy(() => import("@/pages/Customer/CreateComplaintPage"));
const PricingPage = lazy(() => import("@/pages/PricingPage"));
const TariffDetailPage = lazy(() => import("@/pages/Pricing/TariffDetailPage"));
const TownPricingPage = lazy(() => import("@/pages/Pricing/TownPricingPage"));
const RegionalPricingPage = lazy(() => import("@/pages/Pricing/RegionalPricingPage"));
const InternationalPricingPage = lazy(() => import("@/pages/Pricing/InternationalPricingPage"));
const DriverCommissionConfigurePage = lazy(() => import("@/pages/Pricing/DriverCommissionConfigurePage"));
const RolesPage = lazy(() => import("@/pages/Roles/RolesPage"));
const CreateRolePage = lazy(() => import("@/pages/Roles/CreateRolePage"));
const RoleDetailsPage = lazy(() => import("@/pages/Roles/RoleDetailsPage"));
const PermissionsPage = lazy(() => import("@/pages/Roles/PermissionsPage"));
const CreatePermissionPage = lazy(() => import("@/pages/Roles/CreatePermissionPage"));
const ReportPage = lazy(() => import("@/pages/Report/ReportPage"));
const OrderReportPage = lazy(() => import("@/pages/Report/OrderReportPage"));
const RevenueReportPage = lazy(() => import("@/pages/Report/RevenueReportPage"));
const CustomersReportPage = lazy(() => import("@/pages/Report/CustomersReportPage"));
const BranchOrderReportPage = lazy(() => import("@/pages/Report/BranchOrderReportPage"));
const ProfilePage = lazy(() => import("@/pages/Profile/ProfilePage"));

/** Signed-in pages rendered inside the sidebar layout. */
export const appRoutes: AppRoute[] = [
  { path: "dashboard", permission: Permission.DASHBOARD, Component: Dashboard },
  { path: "/branch", permission: Permission.BRANCH, Component: BranchPage },
  { path: "/branch/create", permission: Permission.BRANCH, Component: CreateBranch },
  { path: "/branch/edit/:id", permission: Permission.BRANCH, Component: EditBranchPage },
  { path: "/branch/assign-manager", permission: Permission.BRANCH, Component: AssignBranch },
  { path: "/branch/revoke-manager", permission: Permission.BRANCH, Component: RevokeManager },
  { path: "/branch/:id", permission: Permission.BRANCH, Component: BranchDetailsPage },
  { path: "/staff", permission: Permission.STAFF, Component: StaffPage },
  { path: "/staff/create", permission: Permission.STAFF, Component: CreateStaffPage },
  { path: "/staff/edit/:id", permission: Permission.STAFF, Component: EditStaffPage },
  { path: "/staff/:id", permission: Permission.STAFF, Component: StaffDetailsPage },
  { path: "/order", permission: Permission.ORDERS, Component: OrdersPage },
  { path: "/order/item-categories", permission: Permission.ORDERS, Component: OrderItemCategoriesPage },
  { path: "/service-types", permission: Permission.ORDERS, Component: ServiceTypesPage },
  { path: "/order/new", permission: Permission.ORDERS, Component: CreateOrder },
  { path: "/order/edit/:id", permission: Permission.ORDERS, Component: CreateOrder },
  { path: "/order/details/:id", permission: Permission.ORDERS, Component: OrderDetails },
  { path: "/dispatch", permission: Permission.DISPATCH, Component: DispatchPage },
  { path: "/batch", permission: Permission.DISPATCH, Component: BatchPage },
  { path: "/batch/create", permission: Permission.DISPATCH, Component: CreateBatchPage },
  { path: "/batch/details/:id", permission: Permission.DISPATCH, Component: BatchDetailsPage },
  { path: "/batch/officer", permission: Permission.DISPATCH, Component: OfficerBatchesPage },
  { path: "/fleet", permission: Permission.FLEET, Component: FleetPage },
  { path: "/fleet/create", permission: Permission.FLEET, Component: CreateVehiclePage },
  { path: "/fleet/type/create", permission: Permission.FLEET, Component: CreateVehicleTypePage },
  { path: "/fleet/type/edit/:id", permission: Permission.FLEET, Component: EditVehicleTypePage },
  { path: "/fleet/edit/:id", permission: Permission.FLEET, Component: EditVehiclePage },
  { path: "/fleet/maintenance", permission: Permission.FLEET, Component: MaintenanceLogPage },
  { path: "/fleet/maintenance/create", permission: Permission.FLEET, Component: CreateMaintenanceLogPage },
  { path: "/fleet/maintenance/edit/:id", permission: Permission.FLEET, Component: EditMaintenanceLogPage },
  { path: "/fleet/:id", permission: Permission.FLEET, Component: VehicleDetailsPage },
  { path: "/customer", permission: Permission.CUSTOMER, Component: CustomerPage },
  { path: "/customer/details/:id", permission: Permission.CUSTOMER, Component: CustomerDetailsPage },
  { path: "/customer/create", permission: Permission.CUSTOMER, Component: CreateCustomerPage },
  { path: "/customer/edit/:id", permission: Permission.CUSTOMER, Component: EditCustomerPage },
  { path: "/customer/corporate", permission: Permission.CUSTOMER, Component: CorporateClientsPage },
  { path: "/customer/loyalty", permission: Permission.CUSTOMER, Component: LoyaltyProgramPage },
  { path: "/customer/loyalty/create", permission: Permission.CUSTOMER, Component: AddPointsPage },
  { path: "/customer/loyalty/edit/:id", permission: Permission.CUSTOMER, Component: AddPointsPage },
  { path: "/customer/complaints", permission: Permission.CUSTOMER, Component: ComplaintsPage },
  { path: "/customer/complaints/create", permission: Permission.CUSTOMER, Component: CreateComplaintPage },
  { path: "/pricing", permission: Permission.PRICING, Component: PricingPage },
  { path: "/pricing/tariff/:id", permission: Permission.PRICING, Component: TariffDetailPage },
  { path: "/pricing/town", permission: Permission.PRICING, Component: TownPricingPage },
  { path: "/pricing/town/:id", permission: Permission.PRICING, Component: TownPricingPage },
  { path: "/pricing/regional", permission: Permission.PRICING, Component: RegionalPricingPage },
  { path: "/pricing/regional/:id", permission: Permission.PRICING, Component: RegionalPricingPage },
  { path: "/pricing/international", permission: Permission.PRICING, Component: InternationalPricingPage },
  { path: "/pricing/international/:id", permission: Permission.PRICING, Component: InternationalPricingPage },
  { path: "/pricing/driver-commission-config", permission: Permission.PRICING, Component: DriverCommissionConfigurePage },
  { path: "/roles", permission: Permission.ROLE, Component: RolesPage },
  { path: "/roles/create", permission: Permission.ROLE, Component: CreateRolePage },
  { path: "/roles/edit/:id", permission: Permission.ROLE, Component: CreateRolePage },
  { path: "/roles/details/:id", permission: Permission.ROLE, Component: RoleDetailsPage },
  { path: "/permissions", permission: Permission.ROLE, Component: PermissionsPage },
  { path: "/permissions/create", permission: Permission.ROLE, Component: CreatePermissionPage },
  { path: "/permissions/edit/:id", permission: Permission.ROLE, Component: CreatePermissionPage },
  { path: "/report", permission: Permission.REPORT, Component: ReportPage },
  { path: "/report/orders", permission: Permission.REPORT, Component: OrderReportPage },
  { path: "/report/revenue", permission: Permission.REPORT, Component: RevenueReportPage },
  { path: "/report/customers", permission: Permission.REPORT, Component: CustomersReportPage },
  { path: "/report/branch/:branchId/orders", permission: Permission.REPORT, Component: BranchOrderReportPage },
  { path: "/profile", Component: ProfilePage },
];
