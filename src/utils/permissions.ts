import { StaffRole } from '../types/platform';

export type Permission =
  | 'view_dashboard'
  | 'manage_bookings'
  | 'manage_crm'
  | 'manage_customers'
  | 'manage_catalog'
  | 'publish_packages'
  | 'manage_finance'
  | 'process_refunds'
  | 'manage_coupons'
  | 'moderate_reviews'
  | 'manage_content'
  | 'manage_campaigns'
  | 'view_analytics'
  | 'manage_staff'
  | 'manage_settings';

export const STAFF_ROLES: StaffRole[] = [
  'Super Admin',
  'Operations Manager',
  'Booking Executive',
  'Sales Executive',
  'Finance Manager',
  'Content Manager',
  'Support Executive',
];

export const ROLE_PERMISSIONS: Record<StaffRole, Permission[]> = {
  'Super Admin': [
    'view_dashboard',
    'manage_bookings',
    'manage_crm',
    'manage_customers',
    'manage_catalog',
    'publish_packages',
    'manage_finance',
    'process_refunds',
    'manage_coupons',
    'moderate_reviews',
    'manage_content',
    'manage_campaigns',
    'view_analytics',
    'manage_staff',
    'manage_settings',
  ],
  'Operations Manager': [
    'view_dashboard',
    'manage_bookings',
    'manage_crm',
    'manage_customers',
    'manage_catalog',
    'publish_packages',
    'view_analytics',
  ],
  'Booking Executive': ['view_dashboard', 'manage_bookings', 'manage_customers'],
  'Sales Executive': ['view_dashboard', 'manage_crm', 'manage_customers', 'manage_coupons'],
  'Finance Manager': [
    'view_dashboard',
    'manage_bookings',
    'manage_finance',
    'process_refunds',
    'view_analytics',
  ],
  'Content Manager': [
    'view_dashboard',
    'manage_catalog',
    'publish_packages',
    'moderate_reviews',
    'manage_content',
    'manage_campaigns',
  ],
  'Support Executive': ['view_dashboard', 'manage_bookings', 'manage_customers', 'moderate_reviews'],
};

export function hasPermission(role: StaffRole, perm: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(perm) ?? false;
}
