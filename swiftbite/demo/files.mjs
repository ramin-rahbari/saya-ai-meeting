// Shared file lists for the before/after demo swap.
// Paths are relative to swiftbite/src unless noted.

// Files that exist in BOTH states (modified by the change).
export const SWAP_FILES = [
  "models/OrderModel.ts",
  "services/PaymentService.ts",
  "services/NotificationService.ts",
  "services/ReceiptGenerator.ts",
  "jobs/PayoutBatchJob.ts",
  "components/checkout/CheckoutPage.tsx",
  "components/checkout/OrderSummary.tsx",
  "components/OrderConfirmation.tsx",
  "App.tsx",
];

// Files that only exist in the AFTER state (created by the change, deleted on revert).
export const AFTER_ONLY_FILES = ["components/PostDeliveryTip.tsx"];

// Traceability visualizer at repo root (one level above swiftbite/).
export const TRACEABILITY_FILE = "swiftbite-traceability.html";
