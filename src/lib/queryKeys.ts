/**
 * Every TanStack Query key in the app. Build keys here instead of writing
 * arrays inline, so reads and invalidations always agree.
 */
export const queryKeys = {
  branches: (params: unknown) => ["branches", params] as const,
  branchDetail: (id: string | undefined) => ["branch", "detail", id] as const,
  staffDetail: (id: string | undefined) => ["staff", "detail", id] as const,
  user: (id: string | null | undefined) => ["user", "filter", id] as const,
  customerById: (id: string) => ["customer", "filter", "id", id] as const,

  fleetVehicleTypes: ["fleetVehicleTypes"] as const,
  fleetPublicVehicleTypes: ["fleetPublicVehicleTypes"] as const,
  fleetVehicleTypesConfigured: (id: string | undefined) =>
    ["fleetVehicleTypesConfigured", id] as const,
  fleetVehicleDetail: (id: string | undefined) =>
    ["fleet", "vehicle", "detail", id] as const,

  serviceTypes: ["serviceTypes"] as const,
  orderItemCategories: ["orderItemCategories"] as const,
  /** Prefix: invalidates every service type's config. */
  driverCommissionConfigAll: ["driverCommissionConfig"] as const,
  driverCommissionConfig: (serviceTypeId: string | undefined) =>
    ["driverCommissionConfig", serviceTypeId] as const,
  coupons: ["paymentCoupons"] as const,

  notifications: ["notifications"] as const,
  /** Pushed over the socket; never fetched. Kept outside the ["notifications"] prefix. */
  realtimeNotifications: ["notificationsRealtime"] as const,

  reportMetrics: (filters: unknown) => ["reportMetrics", filters] as const,
  orderReport: (filters: unknown) => ["orderReportDetailed", filters] as const,
  branchOrderReport: (branchId: string | undefined, filters: unknown) =>
    ["branchOrderReportDetailed", branchId, filters] as const,
  revenueReport: (filters: unknown) => ["revenueReport", filters] as const,
  dashboardCustomers: (filters: unknown) =>
    ["dashboardCustomersReport", filters] as const,
};
