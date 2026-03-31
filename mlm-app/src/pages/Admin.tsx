import { useState } from "react";
import Sidebar from "../components/admin-components/Sidebar";
import Topbar from "../components/admin-components/Topbar";
import DashboardTab from "../components/admin-components/DashboardTab";
import ProductsTab from "../components/admin-components/ProductsTab";
import AddProductTab from "../components/admin-components/AddProductTab";
import OrdersTab from "../components/admin-components/OrdersTab";
import DeleteModal from "../components/admin-components/DeleteModal";
import SuccessToast from "../components/admin-components/SuccessToast";
import { initialProducts, emptyForm } from "../data/adminStore";
import type { TabType } from "../data/adminStore";

export default function Admin() {
  const [tab, setTab] = useState<TabType>("dashboard");
  const [chartMode, setChartMode] = useState<"weekly" | "monthly">("weekly");
  const [products, setProducts] = useState(initialProducts);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [addSuccess, setAddSuccess] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#080604] text-[#e8dcc8] flex overflow-hidden">
      {/* ── SIDEBAR ── */}
      <Sidebar tab={tab} setTab={setTab} />

      {/* ── MAIN ── */}
      <main className="flex-1 overflow-y-auto">
        {/* Topbar */}
        <Topbar tab={tab} />

        <div className="px-8 py-8">
          {tab === "dashboard" && (
            <DashboardTab
              products={products}
              chartMode={chartMode}
              setChartMode={setChartMode}
              setTab={setTab}
            />
          )}

          {tab === "products" && (
            <ProductsTab
              products={products}
              setProducts={setProducts}
              setTab={setTab}
              setDeleteId={setDeleteId}
            />
          )}

          {tab === "add" && (
            <AddProductTab
              form={form}
              setForm={setForm}
              formError={formError}
              setFormError={setFormError}
              products={products}
              setProducts={setProducts}
              setAddSuccess={setAddSuccess}
              setTab={setTab}
            />
          )}

          {tab === "orders" && <OrdersTab />}
        </div>
      </main>

      {/* ── MODALS & TOASTS ── */}
      {deleteId !== null && (
        <DeleteModal
          deleteId={deleteId}
          setDeleteId={setDeleteId}
          setProducts={setProducts}
        />
      )}

      {addSuccess && <SuccessToast />}
    </div>
  );
}
