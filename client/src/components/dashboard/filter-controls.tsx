import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Filter, Calendar, Users, Target, X } from "lucide-react";

interface Specialist {
  id: string;
  name: string;
  department: string;
  position: string;
}

interface FilterControlsProps {
  selectedSpecialist: string;
  selectedMonths: number[];
  prospectThreshold: number;
  onSpecialistChange: (value: string) => void;
  onMonthsChange: (value: number[]) => void;
  onProspectThresholdChange: (value: number) => void;
}

const MONTHS = [
  { value: 1, label: "Enero" },
  { value: 2, label: "Febrero" },
  { value: 3, label: "Marzo" },
  { value: 4, label: "Abril" },
  { value: 5, label: "Mayo" },
  { value: 6, label: "Junio" },
  { value: 7, label: "Julio" },
  { value: 8, label: "Agosto" }
];

export function FilterControls({
  selectedSpecialist,
  selectedMonths,
  prospectThreshold,
  onSpecialistChange,
  onMonthsChange,
  onProspectThresholdChange
}: FilterControlsProps) {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  // Fetch specialists for the dropdown
  const { data: specialists, isLoading: specialistsLoading } = useQuery<Specialist[]>({
    queryKey: ['/api/specialists'],
    refetchInterval: 30000,
  });

  const handleMonthToggle = (month: number) => {
    const newMonths = selectedMonths?.includes(month)
      ? selectedMonths.filter(m => m !== month)
      : [...(selectedMonths || []), month];
    onMonthsChange(newMonths);
  };

  const clearFilters = () => {
    onSpecialistChange("todos");
    onMonthsChange([]);
    onProspectThresholdChange(75);
  };

  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onProspectThresholdChange(parseInt(e.target.value));
  };

  const clearMonthFilters = () => {
    onMonthsChange([]);
  };

  const selectAllMonths = () => {
    onMonthsChange(MONTHS.map(m => m.value));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Filter className="h-5 w-5 text-[var(--sidebar-primary)]" />
        <h3 className="text-lg font-semibold text-gray-900">Filtros de Análisis</h3>
        <div className="ml-auto text-sm text-gray-500">Enero - Agosto 2025</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Specialist Filter */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-gray-500" />
            <label className="text-sm font-medium text-gray-700">Especialista</label>
          </div>
          <Select value={selectedSpecialist} onValueChange={onSpecialistChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Seleccionar especialista" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">
                Todos los especialistas {specialists ? `(${specialists.length})` : ''}
              </SelectItem>
              {specialists?.map((specialist) => (
                <SelectItem key={specialist.id} value={specialist.id}>
                  {specialist.name} - {specialist.department}
                </SelectItem>
              )) || []}
            </SelectContent>
          </Select>
          <p className="text-xs text-gray-500">
            Filtrar por especialista específico
          </p>
        </div>

        {/* Month Selection Filter */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <label className="text-sm font-medium text-gray-700">Meses a Analizar</label>
          </div>
          <div className="border border-gray-200 rounded-lg p-3 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">
                {selectedMonths.length === 0 ? "Todos los meses" : `${selectedMonths.length} seleccionados`}
              </span>
              <div className="flex gap-2">
                <button 
                  onClick={selectAllMonths}
                  className="text-xs text-blue-600 hover:text-blue-800"
                >
                  Todos
                </button>
                <button 
                  onClick={clearMonthFilters}
                  className="text-xs text-gray-500 hover:text-gray-700"
                >
                  Limpiar
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {MONTHS.map((month) => (
                <div key={month.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`month-${month.value}`}
                    checked={selectedMonths.includes(month.value)}
                    onCheckedChange={() => handleMonthToggle(month.value)}
                  />
                  <label 
                    htmlFor={`month-${month.value}`}
                    className="text-sm text-gray-700 cursor-pointer"
                  >
                    {month.label}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-gray-500">
            Selecciona meses específicos para análisis detallado
          </p>
        </div>

        {/* Good Prospect Percentage Range */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-gray-500" />
            <label className="text-sm font-medium text-gray-700">Umbral % Buen Prospecto</label>
          </div>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={prospectThreshold}
                onChange={handleRangeChange}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-slider" 
              />
              <div className="bg-[var(--sidebar-primary)] text-white px-3 py-1 rounded-md text-sm font-medium min-w-[60px] text-center">
                {prospectThreshold}%
              </div>
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>Bajo (0%)</span>
              <span>Excelente (100%)</span>
            </div>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mt-2">
            <div className="text-xs font-medium text-gray-700 mb-2">¿Qué significa el umbral?</div>
            <div className="space-y-1 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>📊 0-69%: Prospectos regulares</span>
              </div>
              <div className="flex justify-between">
                <span>✅ 70-84%: Buenos prospectos</span>
              </div>
              <div className="flex justify-between">
                <span>🌟 85-100%: Excelentes prospectos</span>
              </div>
            </div>
            <div className="mt-2 text-xs text-blue-600 font-medium">
              Umbral actual: {prospectThreshold}% - Filtra especialistas con prospectos de esta calidad o mejor
            </div>
          </div>
        </div>

      </div>

      {/* Quick Stats */}
      {/* Apply Filters Section */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-3">
            <button 
              onClick={() => {
                onSpecialistChange(selectedSpecialist);
                onMonthsChange(selectedMonths);
                onProspectThresholdChange(prospectThreshold);
              }}
              className="bg-[var(--sidebar-primary)] text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Aplicar Filtros
            </button>
            <button 
              onClick={clearFilters}
              className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Limpiar Todo
            </button>
          </div>
          <div className="text-sm text-gray-600">
            {selectedSpecialist !== "todos" ? "Filtrado por especialista" : ""}
            {selectedMonths.length > 0 ? ` • ${selectedMonths.length} meses` : ""}
            {prospectThreshold !== 75 ? ` • Umbral ${prospectThreshold}%` : ""}
          </div>
        </div>

        {/* Visual Filter Summary Cards */}
        <div className="grid grid-cols-4 gap-3">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
            <div className="text-lg font-semibold text-blue-700">{specialists?.length || 0}</div>
            <div className="text-xs text-blue-600">Especialistas Activos</div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
            <div className="text-lg font-semibold text-green-700">
              {selectedMonths.length === 0 ? "8" : selectedMonths.length}
            </div>
            <div className="text-xs text-green-600">Meses Analizados</div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 text-center">
            <div className="text-lg font-semibold text-purple-700">{prospectThreshold}%+</div>
            <div className="text-xs text-purple-600">Umbral Prospecto</div>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 text-center">
            <div className="text-lg font-semibold text-orange-700">
              {selectedSpecialist === "todos" ? "Todos" : "1"}
            </div>
            <div className="text-xs text-orange-600">Especialista(s)</div>
          </div>
        </div>
      </div>
    </div>
  );
}