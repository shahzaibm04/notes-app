const PopupModal = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null; // Don't render when closed

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-base-100 p-6 rounded-lg shadow-lg w-[90%] max-w-sm animate-fadeIn">
        <h3 className="text-lg font-semibold mb-2">
          {title || "Confirm Action"}
        </h3>
        <p className="text-sm text-base-content/70 mb-6">
          {message || "Are you sure you want to continue?"}
        </p>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="btn btn-ghost">
            Cancel
          </button>
          <button onClick={onConfirm} className="btn btn-error">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopupModal;
