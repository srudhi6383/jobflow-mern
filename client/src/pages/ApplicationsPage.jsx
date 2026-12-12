import { useState } from "react";

import {
  Plus,
  RefreshCw,
  Trash2,
  LoaderCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  useGetApplicationsQuery,
  useCreateApplicationMutation,
  useUpdateApplicationMutation,
  useDeleteApplicationMutation,
} from "../features/applications/applicationApi";

import ApplicationForm from "../features/applications/ApplicationForm";
import ApplicationFilters from "../features/applications/ApplicationFilters";
import ApplicationTable from "../features/applications/ApplicationTable";

import Modal from "../components/common/Modal";
import Loader from "../components/common/Loader";
import Pagination from "../components/common/Pagination";

import useDebounce from "../hooks/useDebounce";

import {
  getErrorMessage,
} from "../utils/getErrorMessage";

const initialFilters = {
  search: "",
  status: "",
  priority: "",
  jobType: "",
  workMode: "",
  sort: "createdAt:desc",
};

export default function ApplicationsPage() {
  const [filters, setFilters] =
    useState(initialFilters);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [formModal, setFormModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [serverError, setServerError] = useState("");

  const debouncedSearch = useDebounce(
    filters.search,
    400
  );

  const [sortBy, sortOrder] =
    filters.sort.split(":");

  const {
    currentData: data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetApplicationsQuery({
    search: debouncedSearch,
    status: filters.status,
    priority: filters.priority,
    jobType: filters.jobType,
    workMode: filters.workMode,
    sortBy,
    sortOrder,
    page,
    limit,
  });

  const [createApplication, createState] =
    useCreateApplicationMutation();

  const [updateApplication, updateState] =
    useUpdateApplicationMutation();

  const [deleteApplication, deleteState] =
    useDeleteApplicationMutation();

  const isSaving =
    createState.isLoading ||
    updateState.isLoading;

  const isDeleting = deleteState.isLoading;

  const handleFilterChange = (name, value) => {
    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));

    setPage(1);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    setPage(1);
  };

  const openCreateModal = () => {
    setServerError("");
    setFormModal({ mode: "create" });
  };

  const openEditModal = (application) => {
    setServerError("");

    setFormModal({
      mode: "edit",
      application,
    });
  };

  const closeFormModal = () => {
    setFormModal(null);
    setServerError("");
  };

  const handleSave = async (payload) => {
    setServerError("");

    try {
      if (formModal.mode === "edit") {
        await updateApplication({
          id: formModal.application._id,
          ...payload,
        }).unwrap();

        toast.success(
          "Application updated successfully"
        );
      } else {
        await createApplication(payload).unwrap();

        toast.success(
          "Application added successfully"
        );

        resetFilters();
      }

      closeFormModal();
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;

    try {
      await deleteApplication(
        deleteTarget._id
      ).unwrap();

      if (data?.data?.length === 1 && page > 1) {
        setPage((previous) => previous - 1);
      }

      setDeleteTarget(null);

      toast.success(
        "Application deleted successfully"
      );
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My applications
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage and track all your job opportunities.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            aria-label="Refresh applications"
            className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw
              size={18}
              className={
                isFetching ? "animate-spin" : ""
              }
            />
          </button>

          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white hover:bg-primary-700"
          >
            <Plus size={19} />
            Add application
          </button>
        </div>
      </div>

      <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <ApplicationFilters
          filters={filters}
          onChange={handleFilterChange}
          onReset={resetFilters}
        />

        {isLoading || (isFetching && !data) ? (
          <Loader message="Loading applications..." />
        ) : isError ? (
          <div className="p-8 text-center">
            <p className="font-medium text-red-600">
              {getErrorMessage(error)}
            </p>

            <button
              onClick={() => refetch()}
              className="mt-4 rounded-lg bg-primary-600 px-4 py-2 text-sm text-white"
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <ApplicationTable
              applications={data?.data || []}
              onEdit={openEditModal}
              onDelete={setDeleteTarget}
              disabled={isFetching}
            />

            <Pagination
              pagination={data?.pagination}
              onPageChange={setPage}
              onLimitChange={(value) => {
                setLimit(value);
                setPage(1);
              }}
              disabled={isFetching}
            />
          </>
        )}
      </section>

      {formModal && (
        <Modal
          title={
            formModal.mode === "edit"
              ? "Edit application"
              : "Add application"
          }
          description={
            formModal.mode === "edit"
              ? "Update your job application details."
              : "Track a new job opportunity."
          }
          onClose={closeFormModal}
          busy={isSaving}
        >
          <ApplicationForm
            application={formModal.application}
            onSubmit={handleSave}
            onCancel={closeFormModal}
            isLoading={isSaving}
            serverError={serverError}
          />
        </Modal>
      )}

      {deleteTarget && (
        <Modal
          title="Delete application"
          size="sm"
          onClose={() => setDeleteTarget(null)}
          busy={isDeleting}
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
            <Trash2 size={26} />
          </div>

          <p className="text-sm leading-relaxed text-slate-600">
            Are you sure you want to delete the{" "}
            <strong>{deleteTarget.position}</strong>{" "}
            application at{" "}
            <strong>{deleteTarget.company}</strong>?
            This action cannot be undone.
          </p>

          <div className="mt-6 flex justify-end gap-3">
            <button
              disabled={isDeleting}
              onClick={() => setDeleteTarget(null)}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium"
            >
              Cancel
            </button>

            <button
              disabled={isDeleting}
              onClick={handleDelete}
              className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            >
              {isDeleting && (
                <LoaderCircle
                  size={17}
                  className="animate-spin"
                />
              )}

              {isDeleting
                ? "Deleting..."
                : "Delete application"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}