import { useEffect, useState } from "react";
import DataTable, { type TableColumn } from "@/components/ui/DataTable";
import { getCoupons } from "@/services/adminService";
import type { CouponItem } from "@/types/dashboard";

export default function AdminCoupons() {
  const [rows, setRows] = useState<CouponItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      try {
        const data = await getCoupons({ page: 0, size: 30 });
        setRows(data.content);
      } finally {
        setLoading(false);
      }
    };
    void run();
  }, []);

  const columns: TableColumn<CouponItem>[] = [
    { key: "code", header: "Code", render: (r) => <span className="font-semibold">{r.code}</span> },
    {
      key: "discount",
      header: "Discount",
      render: (r) => (r.discountType === "PERCENT" ? `${r.discountValue}%` : `₹${r.discountValue}`),
    },
    { key: "validFrom", header: "Valid From", render: (r) => new Date(r.validFrom).toLocaleDateString("en-IN") },
    { key: "validTo", header: "Valid To", render: (r) => new Date(r.validTo).toLocaleDateString("en-IN") },
    { key: "active", header: "Status", render: (r) => (r.active ? "Active" : "Inactive") },
  ];

  return <DataTable columns={columns} data={rows} loading={loading} getRowKey={(row) => row.id} />;
}
