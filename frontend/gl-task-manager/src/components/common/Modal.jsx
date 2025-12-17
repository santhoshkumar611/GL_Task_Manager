import { X } from "lucide-react";

export default function Modal({ children, onClose }) {
  return (
    <div className="overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  );
}
