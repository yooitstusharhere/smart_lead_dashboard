import LeadDetailsModal
from "../components/LeadDetailsModal";
import { useEffect, useState } from "react";
import API from "../services/api";
import type {
  Lead,
} from "../types/lead";

function Dashboard() {
  const [leads, setLeads] =
    useState<Lead[]>([]);

  const [loading, setLoading] =
    useState(true);
const [search, setSearch] =
  useState("");
  const [
  debouncedSearch,
  setDebouncedSearch,
] = useState("");

const [
  statusFilter,
  setStatusFilter,
] = useState("");

const [
  sourceFilter,
  setSourceFilter,
] = useState("");

const [sort, setSort] =
  useState("latest");

const [
  currentPage,
  setCurrentPage,
] = useState(1);

const [
  totalPages,
  setTotalPages,
] = useState(1);
const [
  selectedLead,
  setSelectedLead,
] = useState<
  Lead | null
>(null);
const role =
  localStorage.getItem(
    "role"
  );
const fetchLeads =
  async () => {
    try {
      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await API.get(
          "/leads",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },

            params: {
              page:
                currentPage,
              debouncedSearch,
              status:
                statusFilter,
              source:
                sourceFilter,
              sort,
            },
          }
        );

      setLeads(
        response.data
          .data
      );

      setTotalPages(
        response.data
          .pagination
          .totalPages
      );
    } catch (error) {
      console.log(
        error
      );
    } finally {
      setLoading(
        false
      );
    }
  };

useEffect(() => {
  fetchLeads();
}, [
  currentPage,
  debouncedSearch,,
  statusFilter,
  sourceFilter,
  sort,
]);
useEffect(() => {
  const timer =
    setTimeout(() => {
      setDebouncedSearch(
        search
      );
    }, 500);

  return () =>
    clearTimeout(
      timer
    );
}, [search]);

  const totalLeads =
    leads.length;

  const qualifiedLeads =
    leads.filter(
      (
        lead
      ) =>
        lead.status ===
        "Qualified"
    ).length;

  const newLeads =
    leads.filter(
      (
        lead
      ) =>
        lead.status ===
        "New"
    ).length;

  const handleLogout =
  () => {
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "role"
    );

    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Smart Leads Dashboard
        </h1>
{role ===
  "admin" && (
  <button
    onClick={() => {
      const token =
        localStorage.getItem(
          "token"
        );

      window.open(
        `http://localhost:5000/api/leads/export/csv?token=${token}`,
        "_blank"
      );
    }}
    className="bg-green-600 text-white px-5 py-2 rounded-xl mr-3"
  >
    Export CSV
  </button>
)}       <button
          onClick={
            handleLogout
          }
          className="bg-red-500 text-white px-5 py-2 rounded-xl"
        >
          Logout
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow p-5 mb-6">
  <div className="grid md:grid-cols-4 gap-4">
    <input
      type="text"
      placeholder="Search name or email"
      value={search}
      onChange={(e) =>
        setSearch(
          e.target.value
        )
      }
      className="border rounded-xl px-4 py-3"
    />

    <select
      value={
        statusFilter
      }
      onChange={(e) =>
        setStatusFilter(
          e.target.value
        )
      }
      className="border rounded-xl px-4 py-3"
    >
      <option value="">
        All Status
      </option>

      <option value="New">
        New
      </option>

      <option value="Contacted">
        Contacted
      </option>

      <option value="Qualified">
        Qualified
      </option>

      <option value="Lost">
        Lost
      </option>
    </select>

    <select
      value={
        sourceFilter
      }
      onChange={(e) =>
        setSourceFilter(
          e.target.value
        )
      }
      className="border rounded-xl px-4 py-3"
    >
      <option value="">
        All Sources
      </option>

      <option value="Website">
        Website
      </option>

      <option value="Instagram">
        Instagram
      </option>

      <option value="Referral">
        Referral
      </option>
    </select>

    <select
      value={sort}
      onChange={(e) =>
        setSort(
          e.target.value
        )
      }
      className="border rounded-xl px-4 py-3"
    >
      <option value="latest">
        Latest
      </option>

      <option value="oldest">
        Oldest
      </option>
    </select>
  </div>
</div>
<div className="bg-white rounded-2xl shadow p-5 mb-6">
  <div className="grid md:grid-cols-4 gap-4">
    <div className="relative">
      <input
        type="text"
        placeholder="Search name or email"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
        className="w-full border rounded-xl px-4 py-3"
      />
    </div>

    <select
      value={
        statusFilter
      }
      onChange={(e) =>
        setStatusFilter(
          e.target.value
        )
      }
      className="border rounded-xl px-4 py-3"
    >
      <option value="">
        All Status
      </option>

      <option value="New">
        New
      </option>

      <option value="Contacted">
        Contacted
      </option>

      <option value="Qualified">
        Qualified
      </option>

      <option value="Lost">
        Lost
      </option>
    </select>

    <select
      value={
        sourceFilter
      }
      onChange={(e) =>
        setSourceFilter(
          e.target.value
        )
      }
      className="border rounded-xl px-4 py-3"
    >
      <option value="">
        All Sources
      </option>

      <option value="Website">
        Website
      </option>

      <option value="Instagram">
        Instagram
      </option>

      <option value="Referral">
        Referral
      </option>
    </select>

    <select
      value={sort}
      onChange={(e) =>
        setSort(
          e.target.value
        )
      }
      className="border rounded-xl px-4 py-3"
    >
      <option value="latest">
        Latest
      </option>

      <option value="oldest">
        Oldest
      </option>
    </select>
  </div>
</div>
      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-slate-500 text-sm">
            Total Leads
          </h2>

          <p className="text-3xl font-bold mt-2">
            {
              totalLeads
            }
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-slate-500 text-sm">
            Qualified Leads
          </h2>

          <p className="text-3xl font-bold mt-2">
            {
              qualifiedLeads
            }
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-slate-500 text-sm">
            New Leads
          </h2>

          <p className="text-3xl font-bold mt-2">
            {newLeads}
          </p>
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">
          Leads
        </h2>

        {loading ? (
          <p>
            Loading...
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="py-3">
                    Name
                  </th>
                  <th>
                    Email
                  </th>
                  <th>
                    Status
                  </th>
                  <th>
                    Source
                  </th>
                </tr>
              </thead>

              <tbody>
                {leads.map(
                  (
                    lead
                  ) => (
                    <tr
  key={
    lead._id
  }
  onClick={() =>
    setSelectedLead(
      lead
    )
  }
  className="border-b cursor-pointer hover:bg-slate-100"
>
                      <td className="py-4">
                        {
                          lead.name
                        }
                      </td>

                      <td>
                        {
                          lead.email
                        }
                      </td>

                      <td>
                        {
                          lead.status
                        }
                      </td>

                      <td>
                        {
                          lead.source
                        }
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
          
        )}
      </div>
      {selectedLead && (
  <LeadDetailsModal
    lead={
      selectedLead
    }
    onClose={() =>
      setSelectedLead(
        null
      )
    }
  />
)}
    </div>
  );
}

export default Dashboard;