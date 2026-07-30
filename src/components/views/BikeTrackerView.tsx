import React, { useState } from 'react';
import {
  Bike,
  Fuel,
  Wrench,
  ShieldCheck,
  Plus,
  TrendingUp,
  FileText,
  AlertCircle,
  Calendar,
  CheckCircle2,
  Trash2,
} from 'lucide-react';
import { BikeRecord, FuelLog, BikeServiceLog } from '../../types';

interface BikeTrackerViewProps {
  bikeRecord: BikeRecord;
  onUpdateBikeRecord: (updated: BikeRecord) => void;
}

export const BikeTrackerView: React.FC<BikeTrackerViewProps> = ({
  bikeRecord,
  onUpdateBikeRecord,
}) => {
  const [activeTab, setActiveTab] = useState<'fuel' | 'service' | 'reminders' | 'accessories'>('fuel');

  // Fuel modal state
  const [isFuelModalOpen, setIsFuelModalOpen] = useState(false);
  const [fuelLiters, setFuelLiters] = useState<number | ''>('');
  const [fuelCost, setFuelCost] = useState<number | ''>('');
  const [fuelOdometer, setFuelOdometer] = useState<number | ''>(bikeRecord.odometerKm);

  // Service modal state
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [serviceTitle, setServiceTitle] = useState('');
  const [serviceCost, setServiceCost] = useState<number | ''>('');
  const [serviceOdometer, setServiceOdometer] = useState<number | ''>(bikeRecord.odometerKm);

  const handleAddFuel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fuelLiters || !fuelCost || !fuelOdometer) return;

    const prevOdo = bikeRecord.fuelHistory.length > 0 ? bikeRecord.fuelHistory[0].odometerKm : fuelOdometer - 300;
    const kmDiff = Number(fuelOdometer) - prevOdo;
    const mileage = kmDiff > 0 ? Math.round((kmDiff / Number(fuelLiters)) * 10) / 10 : 35.0;

    const newLog: FuelLog = {
      id: `fl_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      liters: Number(fuelLiters),
      cost: Number(fuelCost),
      odometerKm: Number(fuelOdometer),
      calculatedMileageKmL: mileage,
    };

    const updated = {
      ...bikeRecord,
      odometerKm: Math.max(bikeRecord.odometerKm, Number(fuelOdometer)),
      fuelHistory: [newLog, ...bikeRecord.fuelHistory],
    };

    onUpdateBikeRecord(updated);
    setIsFuelModalOpen(false);
    setFuelLiters('');
    setFuelCost('');
  };

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceTitle || !serviceCost) return;

    const newService: BikeServiceLog = {
      id: `sh_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      title: serviceTitle,
      cost: Number(serviceCost),
      odometerKm: Number(serviceOdometer || bikeRecord.odometerKm),
    };

    const updated = {
      ...bikeRecord,
      serviceHistory: [newService, ...bikeRecord.serviceHistory],
    };

    onUpdateBikeRecord(updated);
    setIsServiceModalOpen(false);
    setServiceTitle('');
    setServiceCost('');
  };

  // Calculate average mileage
  const avgMileage =
    bikeRecord.fuelHistory.length > 0
      ? (
          bikeRecord.fuelHistory.reduce((acc, curr) => acc + curr.calculatedMileageKmL, 0) /
          bikeRecord.fuelHistory.length
        ).toFixed(1)
      : '36.0';

  const totalFuelCost = bikeRecord.fuelHistory.reduce((acc, curr) => acc + curr.cost, 0);

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/60 border border-white/10 backdrop-blur-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold">
              <Bike className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">{bikeRecord.bikeName}</h1>
              <div className="flex items-center gap-3 text-xs opacity-70 mt-1">
                <span>Odometer: <strong className="text-white">{bikeRecord.odometerKm.toLocaleString()} KM</strong></span>
                <span>•</span>
                <span>Avg Mileage: <strong className="text-emerald-400">{avgMileage} KM/L</strong></span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFuelModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg"
            >
              <Fuel className="w-4 h-4" />
              <span>Log Fuel Refill</span>
            </button>
            <button
              onClick={() => setIsServiceModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-1.5"
            >
              <Wrench className="w-4 h-4" />
              <span>Log Service</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Status Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs">
          <span className="opacity-60 block">Insurance Expiry</span>
          <span className="text-sm font-bold text-amber-400 mt-1 block">{bikeRecord.insuranceExpiryDate}</span>
          <span className="text-[10px] text-emerald-400">Policy Active</span>
        </div>

        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs">
          <span className="opacity-60 block">Pollution Cert (PUC)</span>
          <span className="text-sm font-bold text-white mt-1 block">{bikeRecord.pollutionCertExpiryDate}</span>
          <span className="text-[10px] text-blue-400">Valid</span>
        </div>

        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs">
          <span className="opacity-60 block">Chain Lube Last Date</span>
          <span className="text-sm font-bold text-emerald-400 mt-1 block">{bikeRecord.chainLubeLastDate}</span>
          <span className="text-[10px] opacity-60">Clean every 300 km</span>
        </div>

        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs">
          <span className="opacity-60 block">Battery Voltage</span>
          <span className="text-sm font-bold text-white mt-1 block">{bikeRecord.batteryStatus}</span>
          <span className="text-[10px] text-emerald-400">Optimal</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2">
        {[
          { id: 'fuel', label: 'Fuel Logs & Mileage' },
          { id: 'service', label: 'Service History' },
          { id: 'reminders', label: 'Maintenance Alerts' },
          { id: 'accessories', label: 'Accessories & Mods' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'fuel' && (
        <div className="space-y-4">
          <div className="p-5 rounded-3xl bg-white/5 border border-white/10">
            <h3 className="text-sm font-bold text-white mb-3">Recent Fuel Refills & Mileage Log</h3>
            <div className="space-y-2">
              {bikeRecord.fuelHistory.map((log) => (
                <div key={log.id} className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{log.date} • {log.liters} Liters</div>
                    <div className="text-[10px] opacity-60">Odometer: {log.odometerKm} KM</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-emerald-400">₹{log.cost}</div>
                    <div className="text-[10px] text-blue-400 font-bold">{log.calculatedMileageKmL} KM/L</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'service' && (
        <div className="space-y-4">
          <div className="p-5 rounded-3xl bg-white/5 border border-white/10">
            <h3 className="text-sm font-bold text-white mb-3">Service & Workshop History</h3>
            <div className="space-y-2">
              {bikeRecord.serviceHistory.map((sh) => (
                <div key={sh.id} className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{sh.title}</div>
                    <div className="text-[10px] opacity-60">{sh.date} • Odometer: {sh.odometerKm} KM</div>
                    {sh.notes && <div className="text-[10px] text-amber-300 mt-1">{sh.notes}</div>}
                  </div>
                  <div className="font-bold text-emerald-400">₹{sh.cost}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Log Fuel Modal */}
      {isFuelModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-3xl bg-zinc-900 border border-white/10 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Fuel className="w-5 h-5 text-blue-400" />
              <span>Log Petrol Refill</span>
            </h3>
            <form onSubmit={handleAddFuel} className="space-y-3">
              <div>
                <label className="block text-xs text-white/70 mb-1">Liters Filled</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 10.5"
                  value={fuelLiters}
                  onChange={(e) => setFuelLiters(e.target.value ? Number(e.target.value) : '')}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Total Cost (₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 1080"
                  value={fuelCost}
                  onChange={(e) => setFuelCost(e.target.value ? Number(e.target.value) : '')}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Current Odometer Reading (KM)</label>
                <input
                  type="number"
                  value={fuelOdometer}
                  onChange={(e) => setFuelOdometer(e.target.value ? Number(e.target.value) : '')}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsFuelModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-xs text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-500 text-white font-bold text-xs"
                >
                  Save Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Log Service Modal */}
      {isServiceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-3xl bg-zinc-900 border border-white/10 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Wrench className="w-5 h-5 text-blue-400" />
              <span>Log Service Record</span>
            </h3>
            <form onSubmit={handleAddService} className="space-y-3">
              <div>
                <label className="block text-xs text-white/70 mb-1">Service Title</label>
                <input
                  type="text"
                  placeholder="e.g. Engine Oil Change, Chain Lube..."
                  value={serviceTitle}
                  onChange={(e) => setServiceTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Cost (₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 1850"
                  value={serviceCost}
                  onChange={(e) => setServiceCost(e.target.value ? Number(e.target.value) : '')}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Odometer (KM)</label>
                <input
                  type="number"
                  value={serviceOdometer}
                  onChange={(e) => setServiceOdometer(e.target.value ? Number(e.target.value) : '')}
                  className="w-full p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsServiceModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-xs text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-500 text-white font-bold text-xs"
                >
                  Save Service Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
