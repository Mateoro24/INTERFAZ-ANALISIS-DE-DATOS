import { Menu, ChevronDown, User, Building2, Clock, Activity } from "lucide-react";

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={onMenuClick}
              className="lg:hidden text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--sidebar-primary)] to-purple-600 rounded-lg flex items-center justify-center">
                <Building2 size={20} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard de Consultoría</h1>
                <p className="text-sm text-gray-600 mt-1">Análisis de ingresos y desempeño por especialista</p>
              </div>
            </div>
          </div>
          
          {/* Status and User Section */}
          <div className="flex items-center space-x-4">
            {/* Status Indicator */}
            <div className="hidden md:flex items-center space-x-4 px-4 py-2 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-green-700">Sistema Activo</span>
              </div>
              <div className="flex items-center space-x-2 text-green-600">
                <Activity size={14} />
                <span className="text-xs">Datos actualizados</span>
              </div>
            </div>
            
            {/* Time Indicator */}
            <div className="hidden sm:flex items-center space-x-2 text-gray-500 text-sm">
              <Clock size={16} />
              <span>Última actualización: {new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            
            {/* User Profile Button */}
            <button className="flex items-center space-x-3 bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-lg transition-colors duration-200 border border-gray-200">
              <div className="w-8 h-8 bg-gradient-to-br from-[var(--sidebar-primary)] to-purple-600 rounded-full flex items-center justify-center">
                <User size={16} className="text-white" />
              </div>
              <div className="hidden md:block text-left">
                <div className="text-sm font-medium text-gray-900">Director Ejecutivo</div>
                <div className="text-xs text-gray-500">Consultoría Estratégica</div>
              </div>
              <ChevronDown size={16} className="text-gray-400" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Sub-header with breadcrumb */}
      <div className="px-6 py-2 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-gray-600">
            <Building2 size={14} />
            <span>Consultoría Estratégica</span>
            <span>•</span>
            <span>Dashboard Principal</span>
            <span>•</span>
            <span className="text-[var(--sidebar-primary)] font-medium">Enero - Agosto 2025</span>
          </div>
          <div className="text-gray-500">
            Comparativa de {new Date().getFullYear()} • {new Date().toLocaleDateString('es-ES', { month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>
    </header>
  );
}
