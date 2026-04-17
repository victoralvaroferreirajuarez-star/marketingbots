"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const ADMIN_EMAIL = "alvaroferreirajuarez@outlook.com";
const ADMIN_PASSWORD = "Ajkv2516!";

type Order = {
  id: string;
  email: string;
  offerType: "bundle" | "service";
  bundleId?: string;
  peakerrServiceId?: number;
  quantity: number;
  link: string;
  priceUsd: string;
  status: "pending" | "paid" | "failed" | "fulfilled";
  paymentProvider?: "paypal" | "crypto";
  paymentIntentId?: string;
  peakerrOrderId?: number;
  createdAt: string;
  updatedAt: string;
};

function StatusBadge({ status }: { status: Order["status"] }) {
  const styles: Record<Order["status"], string> = {
    pending: "bg-yellow-100 text-yellow-800",
    paid: "bg-blue-100 text-blue-800",
    failed: "bg-red-100 text-red-800",
    fulfilled: "bg-green-100 text-green-800",
  };
  const labels: Record<Order["status"], string> = {
    pending: "Pendiente",
    paid: "Pagado",
    failed: "Fallido",
    fulfilled: "Entregado",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

export default function AdminPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem("mb_admin_auth");
    if (saved === "true") setIsAuthenticated(true);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetch("/api/admin/orders")
        .then((r) => r.json())
        .then((d) => {
          setOrders(d.orders || []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem("mb_admin_auth", "true");
      setLoginError("");
    } else {
      setLoginError("Credenciales incorrectas");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("mb_admin_auth");
    setEmail("");
    setPassword("");
  };

  const updateStatus = async (id: string, status: Order["status"]) => {
    setActionLoading(id);
    try {
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.order) {
        setOrders((prev) => prev.map((o) => (o.id === id ? data.order : o)));
      }
    } finally {
      setActionLoading(null);
    }
  };

  const processPeakerr = async (id: string) => {
    setActionLoading(id);
    try {
      const res = await fetch(`/api/admin/orders/${id}/peakerr`, {
        method: "POST",
      });
      const data = await res.json();
      if (data.order) {
        setOrders((prev) => prev.map((o) => (o.id === id ? data.order : o)));
      }
      alert(data.message || "Procesado");
    } catch {
      alert("Error procesando");
    } finally {
      setActionLoading(null);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50">
        <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-semibold text-neutral-950">Admin Login</h1>
          <p className="mt-1 text-sm text-neutral-500">Kynto Panel</p>
          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-950 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-950 focus:outline-none"
                required
              />
            </div>
            {loginError && <p className="text-sm text-red-600">{loginError}</p>}
            <button
              type="submit"
              className="w-full rounded-lg bg-neutral-950 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
            >
              Ingresar
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-neutral-950">Kynto Admin</h1>
              <p className="text-sm text-neutral-500">Panel de administración</p>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-neutral-950">Órdenes</h2>
          <button
            onClick={() => router.refresh()}
            className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
          >
            Actualizar
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-neutral-200 border-t-neutral-950"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-xl border border-neutral-200 bg-white p-12 text-center">
            <p className="text-neutral-500">No hay órdenes todavía</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-neutral-200">
              <thead className="bg-neutral-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">Tipo</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">Cantidad</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">Precio</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">Estado</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-neutral-50">
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-neutral-500">
                      {order.id.slice(0, 8)}...
                    </td>
                    <td className="px-4 py-3 text-sm text-neutral-900">{order.email}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-neutral-600">
                      {order.offerType === "bundle" ? "Paquete" : "Servicio"}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-neutral-600">{order.quantity}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-neutral-600">${order.priceUsd}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <div className="flex gap-2">
                        {order.status === "pending" && order.paymentProvider === "crypto" && (
                          <button
                            onClick={() => updateStatus(order.id, "paid")}
                            disabled={actionLoading === order.id}
                            className="rounded bg-blue-600 px-2 py-1 text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                          >
                            {actionLoading === order.id ? "..." : "Confirmar pago"}
                          </button>
                        )}
                        {order.status === "paid" && (
                          <button
                            onClick={() => processPeakerr(order.id)}
                            disabled={actionLoading === order.id}
                            className="rounded bg-green-600 px-2 py-1 text-xs font-medium text-white hover:bg-green-700 disabled:opacity-50"
                          >
                            {actionLoading === order.id ? "..." : "Enviar a Peakerr"}
                          </button>
                        )}
                        {order.status === "fulfilled" && (
                          <span className="text-xs text-green-600">✓ Entregado</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
