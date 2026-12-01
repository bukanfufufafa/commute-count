"use client";

import { MoreHorizontal, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { api } from "@/trpc/react";

export default function RoutesSection() {
  const [routesData] = api.commute.getRoutes.useSuspenseQuery();

  return (
    <section className="space-y-4">
      <div className="flex h-10 items-center justify-between">
        <h2 className="text-orange-2xl text-lg font-semibold tracking-tight">
          Rute Perjalanan Tersimpan
        </h2>

        <Button
          variant="outline"
          className="text-orange-2xl h-full cursor-pointer rounded-lg border-slate-200 bg-white px-4 font-medium shadow-none hover:bg-slate-50"
        >
          <Plus className="mr-1.5 size-4" />
          Tambah Rute
        </Button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium text-slate-400 md:text-sm">
                <th className="px-6 py-4 font-medium">Nama Rute</th>
                <th className="px-6 py-4 text-center font-medium">
                  Jarak Pulang-Pergi (PP)
                </th>
                <th className="px-6 py-4 text-center font-medium">
                  Rata-Rata Macet
                </th>
                <th className="px-6 py-4 text-center font-medium">
                  Simpangan Baku
                </th>
                <th className="px-6 py-4 text-center font-medium">Status</th>
                <th className="w-12 px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {routesData.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-8 text-center text-sm text-slate-400"
                  >
                    Belum ada rute tersimpan. Klik &quot;Tambah Rute&quot; untuk
                    memulai.
                  </td>
                </tr>
              ) : (
                routesData.map((route) => {
                  return (
                    <tr
                      key={route.id}
                      className={`transition ${
                        route.isActive
                          ? "bg-orange-sm/60"
                          : "hover:bg-slate-50/70"
                      }`}
                    >
                      <td className="text-orange-2xl px-6 py-4 font-medium">
                        {route.name}
                      </td>
                      <td className="px-6 py-4 text-center font-mono text-sm text-slate-700">
                        {route.roundTripDistanceKm} km
                      </td>
                      <td className="px-6 py-4 text-center font-mono text-sm text-slate-700">
                        {route.avgTrafficMinutes} menit
                      </td>
                      <td className="px-6 py-4 text-center font-mono text-sm text-slate-700">
                        σ = {route.stdDevTrafficMinutes} menit
                      </td>
                      <td className="flex items-center justify-center px-6 py-4">
                        {route.isActive ? (
                          <span className="bg-orange-sm text-orange-xl border-orange-md inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium">
                            Aktif
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-500">
                            Tersimpan
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          className="cursor-pointer rounded-md p-1 text-slate-600 hover:bg-slate-200/50 hover:text-slate-800"
                          aria-label={`Options for ${route.name}`}
                        >
                          <MoreHorizontal className="size-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
