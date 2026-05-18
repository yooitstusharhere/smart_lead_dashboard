import type { Lead } from "../types/lead";

interface Props {
  lead: Lead | null;
  onClose: () => void;
}

function LeadDetailsModal({
  lead,
  onClose,
}: Props) {
  if (!lead) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-black text-xl"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Lead Details
        </h2>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-slate-500">
              Name
            </p>

            <p className="font-medium">
              {lead.name}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Email
            </p>

            <p className="font-medium">
              {lead.email}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Status
            </p>

            <p className="font-medium">
              {lead.status}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Source
            </p>

            <p className="font-medium">
              {lead.source}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Created At
            </p>

            <p className="font-medium">
              {new Date(
                lead.createdAt
              ).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeadDetailsModal;