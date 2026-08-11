import {
  createContext,
  useContext,
  useState,
} from "react";

import { Link } from "react-router-dom";

export const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  function showToast(message) {
    setToast(message);

    setTimeout(() => {
      setToast(null);
    }, 2500);
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {toast && (
               <div
                className="toast"
                role="status"
                aria-live="polite"
                >
                <span
                className="toast__icon"
                aria-hidden="true"
                >
                ✓
                </span>

                <div className="toast__content">
                <strong className="toast__title">
                    Added to cart
                </strong>

                <span className="toast__message">
                    {toast}
                </span>
                </div> 
                <Link to="/cart" className="toast__link">
                View Cart
                </Link>
            </div>
)}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error(
      "useToast must be used inside a ToastProvider"
    );
  }

  return context;
}