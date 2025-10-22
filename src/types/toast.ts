export interface ToastState {
  show: boolean;
  message: string;
  type: "info" | "success" | "error" | "warning";
}

export interface ToastProps {
  message: string;
  type?: "info" | "success" | "error" | "warning";
  show: boolean;
  onClose: () => void;
}
