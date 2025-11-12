import React from "react";
import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router";
import { formatDate } from "../lib/utils.js";
import api from "../lib/axios";
import toast from "react-hot-toast";
import PopupModal from "./PopupModal.jsx";

const NoteCard = ({ note, setNotes }) => {
  const [showModal, setShowModal] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);

  const handleDelete = async (e, id) => {
    // e.preventDefault(); //stop navigation to other page
    setDeleting(true);
    // if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note._id !== id)); //get rid of deleted notes without refreshing the whole page
      toast.success("Note deleted successfully");
      // window.location.reload(); this is refreshing the whole page
    } catch (error) {
      toast.error("Failed to delete note. Please try again.");
      console.log("Error deleting note:", error);
    } finally {
      setDeleting(false);
      setShowModal(false);
    }
  };
  return (
    <>
      <Link
        to={`/note/${note._id}`}
        className="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-[#00FF9D]"
      >
        <div className="card-body">
          <h3 className="card-title text-base-content">{note.title}</h3>
          <p className="text-base-content/70 line-clamp-3">{note.content}</p>
          <div className="flex card-action justify-between items-center mt-4">
            <span className="text-sm text-base-content/60">
              {formatDate(new Date(note.createdAt))}
            </span>
            <div className="flex items-center gap-1">
              <PenSquareIcon className="size-4" />
              <button
                className="btn btn-ghost btn-xs text-error"
                // onClick={(e) => handleDelete(e, note._id)}
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal(true);
                }}
              >
                <Trash2Icon className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </Link>
      <PopupModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={(e) => handleDelete(e, note._id)}
        title="Delete Note"
        message={
          deleting
            ? "Deleting note..."
            : "Are you sure you want to delete this note? This action cannot be undone."
        }
      />
    </>
  );
};

export default NoteCard;
