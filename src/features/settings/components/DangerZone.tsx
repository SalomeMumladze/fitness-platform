import { useState } from "react";
import { Button } from "antd";
import { Trash2, AlertTriangle } from "lucide-react";

import { DeleteAccountModal } from "./DeleteAccountModal";

export const DangerZone = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="rounded-2xl border border-red-200 p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-2 text-red-600">
        <AlertTriangle size={20} />

        <h2 className="text-lg font-semibold">Danger zone</h2>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-semibold text-dark-text">Delete account</h3>

          <p className="mt-1 max-w-lg text-sm text-light">
            Permanently delete your account and all associated data. This action
            cannot be undone.
          </p>
        </div>

        <Button
          danger
          size="large"
          icon={<Trash2 size={18} />}
          onClick={() => setIsModalOpen(true)}
        >
          Delete account
        </Button>
      </div>

      <DeleteAccountModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};
