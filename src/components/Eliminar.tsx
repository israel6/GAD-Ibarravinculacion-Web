import React, { useReducer, useEffect, useCallback } from 'react';
import { Trash2, Plus, Search, Filter, Calendar, User, TrendingDown, Eye, Edit, Check, X, ChevronLeft, ChevronRight, FileText, Download, MessageSquare, Send, ZoomIn, ZoomOut, RotateCw, AlertTriangle, Info, CheckCircle, AlertCircle, HelpCircle } from 'lucide-react';
import { ApiService } from './login/ApiService'; 
import '../styles/eliminar.css';
import { apiEliminacion, ApiEliminacion, SolicitudEliminacion } from './login/ApiEliminacion';

// Usar la misma instancia global del servicio
const apiService = new ApiService();

// *** SISTEMA DE MODALES ELEGANTES INTEGRADO ***
interface ElegantModalProps {
  isOpen: boolean;
  type: 'confirm' | 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  onClose: () => void;
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
  showActions?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const ElegantModal: React.FC<ElegantModalProps> = ({
  isOpen,
  type,
  title,
  message,
  onClose,
  onConfirm,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  showActions = true,
  size = 'md'
}) => {
  if (!isOpen) return null;

  const getIcon = () => {
    const iconClass = "w-12 h-12";
    switch (type) {
      case 'error': 
        return <AlertTriangle className={`${iconClass} text-red-500`} />;
      case 'success': 
        return <CheckCircle className={`${iconClass} text-green-500`} />;
      case 'warning': 
        return <AlertCircle className={`${iconClass} text-yellow-500`} />;
      case 'info': 
        return <Info className={`${iconClass} text-blue-500`} />;
      case 'confirm': 
        return <HelpCircle className={`${iconClass} text-purple-500`} />;
      default: 
        return <Info className={`${iconClass} text-gray-500`} />;
    }
  };

  const getGradientColors = () => {
    switch (type) {
      case 'error': return 'from-red-50 to-red-100 border-red-200';
      case 'success': return 'from-green-50 to-green-100 border-green-200';
      case 'warning': return 'from-yellow-50 to-yellow-100 border-yellow-200';
      case 'info': return 'from-blue-50 to-blue-100 border-blue-200';
      case 'confirm': return 'from-purple-50 to-purple-100 border-purple-200';
      default: return 'from-gray-50 to-gray-100 border-gray-200';
    }
  };

  const getConfirmButtonColors = () => {
    switch (type) {
      case 'error': return 'bg-red-600 hover:bg-red-700 focus:ring-red-500';
      case 'success': return 'bg-green-600 hover:bg-green-700 focus:ring-green-500';
      case 'warning': return 'bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500';
      case 'info': return 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500';
      case 'confirm': return 'bg-purple-600 hover:bg-purple-700 focus:ring-purple-500';
      default: return 'bg-gray-600 hover:bg-gray-700 focus:ring-gray-500';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm': return 'max-w-md';
      case 'lg': return 'max-w-2xl';
      default: return 'max-w-lg';
    }
  };

  return (
    <div 
      className="fixed inset-0 overflow-y-auto"
      style={{
        zIndex: 9999, // Z-index muy alto para estar por encima de todo
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(4px)'
      }}
    >
      <div className="flex min-h-full items-center justify-center p-4">
        <div 
          className={`relative transform overflow-hidden rounded-2xl bg-gradient-to-br ${getGradientColors()} border-2 shadow-2xl transition-all duration-300 ease-out ${getSizeClasses()} w-full`}
          style={{
            animation: 'modalSlideIn 0.3s ease-out',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)'
          }}
        >
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 rounded-full bg-white bg-opacity-20 p-2 text-gray-600 transition-all duration-200 hover:bg-opacity-30 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            style={{ backdropFilter: 'blur(10px)' }}
          >
            <X className="h-5 w-5" />
          </button>

          <div className="bg-white bg-opacity-90 backdrop-blur-sm p-8">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg">
                {getIcon()}
              </div>
              
              <h3 className="mt-6 text-2xl font-bold text-gray-900 leading-tight">
                {title}
              </h3>
              
              <p className="mt-4 text-base text-gray-600 leading-relaxed max-w-md mx-auto">
                {message}
              </p>
            </div>

            {showActions && (
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                {type === 'confirm' && onConfirm ? (
                  <>
                    <button
                      onClick={onConfirm}
                      className={`inline-flex justify-center rounded-xl border border-transparent px-6 py-3 text-base font-medium text-white shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 transform hover:scale-105 ${getConfirmButtonColors()}`}
                    >
                      {confirmText}
                    </button>
                    <button
                      onClick={onClose}
                      className="inline-flex justify-center rounded-xl border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 shadow-lg transition-all duration-200 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transform hover:scale-105"
                    >
                      {cancelText}
                    </button>
                  </>
                ) : (
                  <button
                    onClick={onClose}
                    className={`inline-flex justify-center rounded-xl border border-transparent px-8 py-3 text-base font-medium text-white shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 transform hover:scale-105 ${getConfirmButtonColors()}`}
                  >
                    Entendido
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(-20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

// Hook para manejar modales elegantes
const useElegantModal = () => {
  const [modalConfig, setModalConfig] = React.useState<ElegantModalProps | null>(null);

  const showModal = (config: Omit<ElegantModalProps, 'isOpen' | 'onClose'>) => {
    setModalConfig({
      ...config,
      isOpen: true,
      onClose: () => setModalConfig(null)
    });
  };

  const showConfirm = (title: string, message: string, onConfirm: () => void, confirmText = 'Confirmar') => {
    showModal({
      type: 'confirm',
      title,
      message,
      onConfirm: () => {
        onConfirm();
        setModalConfig(null);
      },
      confirmText
    });
  };

  const showSuccess = (title: string, message: string) => {
    showModal({
      type: 'success',
      title,
      message,
      showActions: true
    });
  };

  const showError = (title: string, message: string) => {
    showModal({
      type: 'error',
      title,
      message,
      showActions: true
    });
  };

  const showWarning = (title: string, message: string) => {
    showModal({
      type: 'warning',
      title,
      message,
      showActions: true
    });
  };

  const showInfo = (title: string, message: string) => {
    showModal({
      type: 'info',
      title,
      message,
      showActions: true
    });
  };

  const ModalComponent: React.FC = () => {
    if (!modalConfig) return null;
    return <ElegantModal {...modalConfig} />;
  };

  return {
    showConfirm,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    ModalComponent
  };
};

const formatMotivo = (motivo: string) => {
  switch (motivo) {
    case 'DUPLICATE_RECORD': return 'Registro Duplicado';
    case 'QUALITY_ISSUE': return 'Problemas de Calidad';
    case 'BUSINESS_CLOSURE': return 'Cierre del Negocio';
    default: return motivo || 'No especificado';
  }
};

// Interface unificada basada en SolicitudEliminacion del API
interface RegistroEliminar extends SolicitudEliminacion {
  businessName?: string;
  justificacion?: string;
  status?: 'PENDING' | 'APPROVED' | 'REJECTED';
  requestedBy?: string;
  fechaSolicitud?: string;
}

interface EstadisticasEliminacion {
  totalSolicitudes: number;
  pendientes: number;
  eliminados: number;
  rechazados: number;
}

// Estado consolidado
interface EliminarState {
  registros: RegistroEliminar[];
  registrosFiltrados: RegistroEliminar[];
  stats: EstadisticasEliminacion;
  filters: {
    searchTerm: string;
    status: string;
  };
  pagination: {
    currentPage: number;
    pageSize: number;
    totalPages: number;
    totalElements: number;
  };
  ui: {
    loading: boolean;
    error: string;
    renderError: string;
  };
  modals: {
    showModal: boolean;
    showViewModal: boolean;
    showConfirmModal: boolean;
    showRejectModal: boolean;
    selectedRegistro: RegistroEliminar | null;
  };
  nuevaSolicitud: {
    nombre: string;
    descripcion: string;
    motivo: string;
    categoria: string;
    email: string;
    cedula: string;
    telefono: string;
    address: string;
  };
  motivoRechazo: string;
}

// Estado inicial
const initialState: EliminarState = {
  registros: [],
  registrosFiltrados: [],
  stats: {
    totalSolicitudes: 0,
    pendientes: 0,
    eliminados: 0,
    rechazados: 0
  },
  filters: {
    searchTerm: '',
    status: 'all'
  },
  pagination: {
    currentPage: 0,
    pageSize: 10,
    totalPages: 0,
    totalElements: 0
  },
  ui: {
    loading: false,
    error: '',
    renderError: ''
  },
  modals: {
    showModal: false,
    showViewModal: false,
    showConfirmModal: false,
    showRejectModal: false,
    selectedRegistro: null
  },
  nuevaSolicitud: {
    nombre: '',
    descripcion: '',
    motivo: '',
    categoria: '',
    email: '',
    cedula: '',
    telefono: '',
    address: ''
  },
  motivoRechazo: ''
};

// Tipos de acciones
type EliminarAction =
  | { type: 'SET_REGISTROS'; payload: RegistroEliminar[] }
  | { type: 'SET_FILTERED_REGISTROS'; payload: RegistroEliminar[] }
  | { type: 'SET_STATS'; payload: EstadisticasEliminacion }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'SET_RENDER_ERROR'; payload: string }
  | { type: 'SET_SEARCH_TERM'; payload: string }
  | { type: 'SET_FILTER_STATUS'; payload: string }
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'SET_PAGE_SIZE'; payload: number }
  | { type: 'SET_PAGINATION'; payload: Partial<EliminarState['pagination']> }
  | { type: 'OPEN_MODAL'; payload: { modal: keyof EliminarState['modals']; registro?: RegistroEliminar } }
  | { type: 'CLOSE_MODAL'; payload: keyof EliminarState['modals'] }
  | { type: 'CLOSE_ALL_MODALS' }
  | { type: 'UPDATE_NUEVA_SOLICITUD'; payload: Partial<EliminarState['nuevaSolicitud']> }
  | { type: 'RESET_NUEVA_SOLICITUD' }
  | { type: 'SET_MOTIVO_RECHAZO'; payload: string };

// Reducer
const eliminarReducer = (state: EliminarState, action: EliminarAction): EliminarState => {
  switch (action.type) {
    case 'SET_REGISTROS':
      return { ...state, registros: action.payload };
    case 'SET_FILTERED_REGISTROS':
      return { ...state, registrosFiltrados: action.payload };
    case 'SET_STATS':
      return { ...state, stats: action.payload };
    case 'SET_LOADING':
      return { ...state, ui: { ...state.ui, loading: action.payload } };
    case 'SET_ERROR':
      return { ...state, ui: { ...state.ui, error: action.payload } };
    case 'SET_RENDER_ERROR':
      return { ...state, ui: { ...state.ui, renderError: action.payload } };
    case 'SET_SEARCH_TERM':
      return { ...state, filters: { ...state.filters, searchTerm: action.payload } };
    case 'SET_FILTER_STATUS':
      return { ...state, filters: { ...state.filters, status: action.payload } };
    case 'SET_PAGE':
      return { ...state, pagination: { ...state.pagination, currentPage: action.payload } };
    case 'SET_PAGE_SIZE':
      return { ...state, pagination: { ...state.pagination, pageSize: action.payload, currentPage: 0 } };
    case 'SET_PAGINATION':
      return { ...state, pagination: { ...state.pagination, ...action.payload } };
    case 'OPEN_MODAL':
      return {
        ...state,
        modals: {
          ...state.modals,
          [action.payload.modal]: true,
          selectedRegistro: action.payload.registro || state.modals.selectedRegistro
        }
      };
    case 'CLOSE_MODAL':
      return {
        ...state,
        modals: {
          ...state.modals,
          [action.payload]: false
        }
      };
    case 'CLOSE_ALL_MODALS':
      return {
        ...state,
        modals: {
          showModal: false,
          showViewModal: false,
          showConfirmModal: false,
          showRejectModal: false,
          selectedRegistro: null
        },
        motivoRechazo: ''
      };
    case 'UPDATE_NUEVA_SOLICITUD':
      return {
        ...state,
        nuevaSolicitud: { ...state.nuevaSolicitud, ...action.payload }
      };
    case 'RESET_NUEVA_SOLICITUD':
      return {
        ...state,
        nuevaSolicitud: initialState.nuevaSolicitud
      };
    case 'SET_MOTIVO_RECHAZO':
      return { ...state, motivoRechazo: action.payload };
    default:
      return state;
  }
};

// Componente de estadísticas
const EliminarStats: React.FC<{ stats: EstadisticasEliminacion }> = ({ stats }) => (
  <div className="eliminar-stats-grid">
    <div className="eliminar-stat-card">
      <div className="eliminar-stat-content">
        <div>
          <p className="eliminar-stat-text-sm">Total Solicitudes</p>
          <p className="eliminar-stat-text-lg">{stats.totalSolicitudes}</p>
        </div>
        <div className="eliminar-stat-icon-container bg-gray-100">
          <Trash2 className="eliminar-stat-icon text-gray-600" />
        </div>
      </div>
    </div>
  </div>
);

// Componente de filtros
interface EliminarFiltersProps {
  searchTerm: string;
  filterStatus: string;
  pageSize: number;
  loading: boolean;
  onSearchChange: (term: string) => void;
  onFilterChange: (status: string) => void;
  onPageSizeChange: (size: number) => void;
  onNewRequest: () => void;
}

const EliminarFilters: React.FC<EliminarFiltersProps> = ({
  searchTerm,
  filterStatus,
  pageSize,
  loading,
  onSearchChange,
  onFilterChange,
  onPageSizeChange,
  onNewRequest
}) => (
  <div className="eliminar-filters">
    <div className="eliminar-filters-container">
      <div className="eliminar-search-container">
        <Search className="eliminar-search-icon" />
        <input
          type="text"
          placeholder="Buscar por nombre, correo, cédula, motivo..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="eliminar-search-input"
          disabled={!apiService.isAuthenticated() || loading}
        />
      </div>      
    </div>
  </div>
);

// Componente principal
const Eliminar: React.FC = () => {
  const [state, dispatch] = useReducer(eliminarReducer, initialState);

  // USAR EL HOOK DE MODALES ELEGANTES
  const { showConfirm, showSuccess, showError, showWarning, showInfo, ModalComponent } = useElegantModal();

  // Función unificada para verificar token
  const verificarToken = (): boolean => {
    const token = apiService.getCurrentToken();
    const isAuth = apiService.isAuthenticated();
    
    if (!isAuth || !token) {
      dispatch({ type: 'SET_ERROR', payload: 'Sesión expirada. Por favor, inicie sesión nuevamente.' });
      return false;
    }
    
    if (apiService.isTokenExpired()) {
      dispatch({ type: 'SET_ERROR', payload: 'Su sesión ha expirado. Por favor, inicie sesión nuevamente.' });
      apiService.clearToken();
      return false;
    }
    
    return true;
  };

  // Cargar solicitudes de eliminación
  const loadSolicitudesEliminacion = async (page: number = state.pagination.currentPage, size: number = state.pagination.pageSize) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: '' });
      
      if (!verificarToken()) {
        dispatch({ type: 'SET_LOADING', payload: false });
        return;
      }
      
      const response = await apiEliminacion.getSolicitudesEliminacion(undefined, page, size);
      
      if (response.success && response.data) {
        const solicitudesLimpias = Array.isArray(response.data) 
          ? response.data.filter(solicitud => solicitud && solicitud.id)
          : [];
        
        const solicitudesNormalizadas = solicitudesLimpias.map((solicitud: SolicitudEliminacion) => {
          return {
            ...solicitud,
            businessName: solicitud.nombre || '',
            justificacion: solicitud.justification || solicitud.descripcion || '',
            status: solicitud.estado as 'PENDING' | 'APPROVED' | 'REJECTED' || 'PENDING',
            requestedBy: solicitud.solicitante || '',
            fechaSolicitud: solicitud.fechaSolicitud || new Date().toISOString(),
            nombre: solicitud.nombre || '',
            descripcion: solicitud.descripcion || '',
            motivo: solicitud.motivo || '',
            categoria: solicitud.categoria || 'General',
            email: solicitud.email || '',
            cedula: solicitud.cedula || '',
            telefono: solicitud.telefono || '',
            address: solicitud.address || ''
          } as RegistroEliminar;
        });
        
        dispatch({ type: 'SET_REGISTROS', payload: solicitudesNormalizadas });
        dispatch({ type: 'SET_PAGINATION', payload: {
          totalPages: Math.max(1, Math.ceil(solicitudesLimpias.length / state.pagination.pageSize)),
          totalElements: solicitudesLimpias.length,
          currentPage: 0
        }});
        
        setTimeout(() => filtrarRegistros(), 0);
        dispatch({ type: 'SET_RENDER_ERROR', payload: '' });
        
        showSuccess('Datos Cargados', `Se cargaron ${solicitudesNormalizadas.length} solicitudes correctamente`);
        
      } else {
        if (response.status === 401) {
          showError('Sesión Expirada', 'Su sesión ha expirado. Por favor, inicie sesión nuevamente.');
          apiService.clearToken();
          window.location.reload();
        } else {
          showError('Error al Cargar', response.error || response.message || 'Error al cargar solicitudes de eliminación');
        }
        dispatch({ type: 'SET_REGISTROS', payload: [] });
      }
    } catch (err) {
      showError('Error de Conexión', 'Error de conexión al cargar solicitudes de eliminación. Verifique su conexión a internet.');
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Cargar estadísticas de eliminación
  const loadEstadisticasEliminacion = async () => {
    try {
      if (!verificarToken()) return;

      const response = await apiEliminacion.getEstadisticasEliminacion();

      if (response.success && response.data) {
        const data = response.data;
        dispatch({ type: 'SET_STATS', payload: {
          totalSolicitudes: Number(data.totalSolicitudes || 0),
          pendientes: Number(data.pendientes || 0),
          eliminados: Number(data.eliminados || 0),
          rechazados: Number(data.rechazados || 0)
        }});
      }
    } catch (e) {
      console.warn('No se pudieron cargar estadísticas de eliminación');
    }
  };

  // Función para filtrar registros
  const filtrarRegistros = useCallback(() => {
    let registrosFiltrados = state.registros;

    if (state.filters.status !== 'all') {
      const estadoFiltro = ApiEliminacion.mapearEstadoBackend(state.filters.status);
      registrosFiltrados = registrosFiltrados.filter(registro => 
        registro.estado === estadoFiltro || 
        registro.status === estadoFiltro
      );
    }

    if (state.filters.searchTerm.trim() !== '') {
      const terminoBusqueda = state.filters.searchTerm.toLowerCase();
      registrosFiltrados = registrosFiltrados.filter(registro => 
        (registro.businessName && registro.businessName.toLowerCase().includes(terminoBusqueda)) ||
        (registro.justificacion && registro.justificacion.toLowerCase().includes(terminoBusqueda)) ||
        (registro.requestedBy && registro.requestedBy.toLowerCase().includes(terminoBusqueda)) ||
        (registro.motivo && registro.motivo.toLowerCase().includes(terminoBusqueda)) ||
        (registro.nombre && registro.nombre.toLowerCase().includes(terminoBusqueda)) ||
        (registro.email && registro.email.toLowerCase().includes(terminoBusqueda)) ||
        (registro.cedula && registro.cedula.toLowerCase().includes(terminoBusqueda))
      );
    }

    dispatch({ type: 'SET_FILTERED_REGISTROS', payload: registrosFiltrados });
  }, [state.registros, state.filters.status, state.filters.searchTerm]);

  // Handlers
  const handleFilterChange = (newFilter: string) => {
    dispatch({ type: 'SET_FILTER_STATUS', payload: newFilter });
    dispatch({ type: 'SET_PAGE', payload: 0 });
    setTimeout(() => filtrarRegistros(), 0);
  };

  const changePage = (newPage: number) => {
    if (newPage >= 0 && newPage < state.pagination.totalPages) {
      dispatch({ type: 'SET_PAGE', payload: newPage });
      loadSolicitudesEliminacion(newPage, state.pagination.pageSize);
    }
  };

  const changePageSize = (newSize: number) => {
    dispatch({ type: 'SET_PAGE_SIZE', payload: newSize });
    loadSolicitudesEliminacion(0, newSize);
  };

  // Confirmar eliminación
  const confirmarEliminacion = async (registroId: string) => {
    try {
      if (!verificarToken()) return;
      
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await apiEliminacion.aprobarEliminacion(parseInt(registroId), 'Aprobación administrativa');
      
      if (response.success) {
        dispatch({ type: 'CLOSE_ALL_MODALS' });
        await loadSolicitudesEliminacion();
        setTimeout(() => filtrarRegistros(), 100);
        loadEstadisticasEliminacion();
        showSuccess('Registro Eliminado', 'Registro eliminado exitosamente');
      } else {
        if (response.status === 401) {
          showError('Sesión Expirada', 'Su sesión ha expirado. Recargue la página e inicie sesión nuevamente.');
          apiService.clearToken();
        } else {
          showError('Error al Eliminar', response.error || 'Error al eliminar registro');
        }
      }
    } catch (err) {
      showError('Error de Conexión', 'Error de conexión al eliminar registro');
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Rechazar solicitud de eliminación
  const rechazarEliminacion = async () => {
    if (!state.modals.selectedRegistro) return;
    
    if (!state.motivoRechazo.trim()) {
      showWarning('Campo Requerido', 'Por favor, ingrese el motivo del rechazo.');
      return;
    }

    if (state.motivoRechazo.trim().length < 10) {
      showWarning('Motivo Insuficiente', 'El motivo debe tener al menos 10 caracteres.');
      return;
    }
    
    try {
      if (!verificarToken()) return;
      
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await apiEliminacion.rechazarEliminacion(state.modals.selectedRegistro.id, state.motivoRechazo.trim());
      
      if (response.success) {
        dispatch({ type: 'CLOSE_ALL_MODALS' });
        
        await loadSolicitudesEliminacion();
        setTimeout(() => filtrarRegistros(), 100);
        loadEstadisticasEliminacion();
        
        showSuccess('Solicitud Rechazada', `Solicitud de eliminación rechazada exitosamente. ${response.message || 'Se ha enviado la notificación.'}`);
      } else {
        if (response.status === 401) {
          showError('Sesión Expirada', 'Su sesión ha expirado. Recargue la página e inicie sesión nuevamente.');
          apiService.clearToken();
        } else {
          showError('Error al Rechazar', response.error || 'Error al rechazar solicitud');
        }
      }
    } catch (err) {
      showError('Error de Conexión', 'Error de conexión al rechazar solicitud. Verifique su conexión a internet.');
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Crear nueva solicitud de eliminación
  const crearSolicitudEliminacion = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!state.nuevaSolicitud.nombre.trim() || !state.nuevaSolicitud.motivo.trim()) {
      showWarning('Campos Requeridos', 'Nombre y motivo son requeridos');
      return;
    }
    
    try {
      if (!verificarToken()) return;
      
      dispatch({ type: 'SET_LOADING', payload: true });
      const solicitudData: Partial<SolicitudEliminacion> = {
        nombre: state.nuevaSolicitud.nombre.trim(),
        descripcion: state.nuevaSolicitud.descripcion.trim(),
        motivo: state.nuevaSolicitud.motivo.trim(),
        categoria: state.nuevaSolicitud.categoria.trim() || undefined,
        email: state.nuevaSolicitud.email.trim() || undefined,
        cedula: state.nuevaSolicitud.cedula.trim() || undefined,
        telefono: state.nuevaSolicitud.telefono.trim() || undefined,
        address: state.nuevaSolicitud.address.trim() || undefined,
        estado: 'PENDING'
      };
      
      const response = await apiEliminacion.createSolicitudEliminacion(solicitudData);
      
      if (response.success) {
        dispatch({ type: 'CLOSE_MODAL', payload: 'showModal' });
        dispatch({ type: 'RESET_NUEVA_SOLICITUD' });
        await loadSolicitudesEliminacion();
        showSuccess('Solicitud Creada', 'Solicitud de eliminación creada exitosamente');
      } else {
        if (response.status === 401) {
          showError('Sesión Expirada', 'Su sesión ha expirado. Recargue la página e inicie sesión nuevamente.');
          apiService.clearToken();
        } else {
          showError('Error al Crear', response.error || 'Error al crear solicitud de eliminación');
        }
      }
    } catch (err) {
      showError('Error de Conexión', 'Error de conexión al crear solicitud');
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Utilidades de estado y formato
  const getStatusColor = (estado: string | undefined): string => {
    if (!estado) return 'bg-gray-100 text-gray-800';
    
    const estadoMapeado = ApiEliminacion.mapearEstado(estado);
    switch (estadoMapeado) {
      case 'pendiente-eliminacion': return 'bg-orange-100 text-orange-800';
      case 'eliminado': return 'bg-red-100 text-red-800';
      case 'rechazado-eliminacion': return 'bg-yellow-100 text-yellow-800';
      case 'cancelado': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatEstadoText = (estado: string | undefined) => {
    if (!estado) return 'Sin estado';
    
    const estadoMapeado = ApiEliminacion.mapearEstado(estado);
    switch (estadoMapeado) {
      case 'pendiente-eliminacion': return 'Pendiente Eliminación';
      case 'eliminado': return 'Eliminado';
      case 'rechazado-eliminacion': return 'Rechazado';
      case 'cancelado': return 'Cancelado';
      default: return estado.charAt(0).toUpperCase() + estado.slice(1).replace('-', ' ');
    }
  };

  // Renderizar registros
  const renderRegistros = () => {
    try {
      return state.registrosFiltrados.map((registro) => {
        if (!registro || !registro.id) {
          return null;
        }

        const estadoRegistro = ApiEliminacion.mapearEstado(registro.estado || 'PENDING');

        return (
          <div key={registro.id} className="eliminar-card">
            <div className="eliminar-card-header">
              <div className="eliminar-card-title-group">
                <div className="eliminar-card-icon">
                  <Trash2 />
                </div>
                <div>
                  <h3 className="eliminar-card-name">
                    {registro.nombre || `Solicitud #${registro.id}`}
                  </h3>
                  <p className="eliminar-card-category">{registro.categoria || 'General'}</p>
                </div>
              </div>
              <span className={`eliminar-card-status ${getStatusColor(registro.estado)}`}>
                {formatEstadoText(registro.estado)}
              </span>
            </div>

            <div className="eliminar-details-grid">
              <div>
                <p className="eliminar-detail-label">Motivo de Cierre</p>
                <p className="eliminar-detail-value">
                  <AlertTriangle className="eliminar-detail-icon" />
                  {formatMotivo(registro.motivo || '')}
                </p>
              </div>
              <div>
                <p className="eliminar-detail-label">Justificación</p>
                <p className="eliminar-detail-value">
                  <MessageSquare className="eliminar-detail-icon" />
                  {registro.justificacion || registro.descripcion || 'No especificado'}
                </p>
              </div>
              <div>
                <p className="eliminar-detail-label">Solicitado por</p>
                <p className="eliminar-detail-value">
                  <User className="eliminar-detail-icon" />
                  {registro.requestedBy || registro.solicitante || 'No especificado'}
                </p>
              </div>
              <div>
                <p className="eliminar-detail-label">Fecha de Solicitud</p>
                <p className="eliminar-detail-value">
                  <Calendar className="eliminar-detail-icon" />
                  {registro.fechaSolicitud ? new Date(registro.fechaSolicitud).toLocaleDateString() : 'No especificado'}
                </p>
              </div>
            </div>

            <div className="eliminar-card-actions">
              <button
                onClick={() => dispatch({ type: 'OPEN_MODAL', payload: { modal: 'showViewModal', registro } })}
                className="eliminar-action-button eliminar-view-button"
                title="Ver detalles"
              >
                <Eye className="w-4 h-4" />
                Ver
              </button>

              {estadoRegistro === 'pendiente-eliminacion' && (
                <>
                  <button
                    onClick={() => {
                      showConfirm(
                        'Confirmar Eliminación',
                        `¿Está seguro que desea eliminar permanentemente el registro "${registro.nombre}"? Esta acción no se puede deshacer.`,
                        () => confirmarEliminacion(registro.id.toString()),
                        'Sí, Eliminar'
                      );
                    }}
                    className="eliminar-action-button eliminar-approve-button"
                    title="Aprobar eliminación"
                    disabled={state.ui.loading}
                  >
                    <Check className="w-4 h-4" />
                    Aprobar
                  </button>

                  <button
                    onClick={() => dispatch({ type: 'OPEN_MODAL', payload: { modal: 'showRejectModal', registro } })}
                    className="eliminar-action-button eliminar-reject-button"
                    title="Rechazar solicitud"
                    disabled={state.ui.loading}
                  >
                    <X className="w-4 h-4" />
                    Rechazar
                  </button>
                </>
              )}
            </div>
          </div>
        );
      });
    } catch (err) {
      dispatch({ type: 'SET_RENDER_ERROR', payload: `Error al renderizar registros: ${err}` });
      return null;
    }
  };

  // Efectos
  useEffect(() => {
    const inicializar = async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
      
      if (!verificarToken()) {
        showError('Sin Sesión', 'No hay sesión válida. Por favor, inicie sesión.');
        return;
      }
      
      loadSolicitudesEliminacion();
      loadEstadisticasEliminacion();
    };
    
    inicializar();
  }, []);

  useEffect(() => {
    if (!apiService.isAuthenticated()) return;
    
    const delayedSearch = setTimeout(() => {
      filtrarRegistros();
    }, 500);

    return () => clearTimeout(delayedSearch);
  }, [state.filters.searchTerm, filtrarRegistros]);

  useEffect(() => {
    if (state.registros.length > 0) {
      filtrarRegistros();
    }
  }, [state.registros, filtrarRegistros]);

  return (
    <div className="eliminar-container">
      {/* SISTEMA DE MODALES ELEGANTES */}
      <ModalComponent />

      <div className="eliminar-header">
        <h1 className="eliminar-title">
          <Trash2 className="w-8 h-8 text-red-600 mr-3" />
          Gestión de Eliminaciones
        </h1>
        <p className="eliminar-subtitle">
          Administración de solicitudes de eliminación de registros
        </p>
      </div>

      {/* Mensaje de error */}
      {state.ui.error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-lg mr-2">⚠️</span>
              <span className="font-medium">{state.ui.error}</span>
            </div>
            <div className="flex gap-2">
              {state.ui.error.includes('sesión') && (
                <button 
                  onClick={() => window.location.reload()} 
                  className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
                >
                  Recargar página
                </button>
              )}
              <button 
                onClick={() => {
                  dispatch({ type: 'SET_ERROR', payload: '' });
                  if (apiService.isAuthenticated()) {
                    loadSolicitudesEliminacion();
                  }
                }} 
                className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
              >
                Reintentar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Estadísticas */}
      <EliminarStats stats={state.stats} />

      {/* Filtros y búsqueda */}
      <EliminarFilters
        searchTerm={state.filters.searchTerm}
        filterStatus={state.filters.status}
        pageSize={state.pagination.pageSize}
        loading={state.ui.loading}
        onSearchChange={(term) => dispatch({ type: 'SET_SEARCH_TERM', payload: term })}
        onFilterChange={handleFilterChange}
        onPageSizeChange={changePageSize}
        onNewRequest={() => dispatch({ type: 'OPEN_MODAL', payload: { modal: 'showModal' } })}
      />

      {/* Indicador de carga */}
      {state.ui.loading && (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
          <span className="ml-2 text-gray-600">
            {state.registros.length === 0 ? 'Cargando solicitudes...' : 'Actualizando...'}
          </span>
        </div>
      )}

      {/* Error de renderizado */}
      {state.ui.renderError && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <div className="flex items-center">
            <span className="text-lg mr-2">💥</span>
            <span>Error al renderizar solicitudes: {state.ui.renderError}</span>
          </div>
        </div>
      )}
      
      {/* Indicador de registros filtrados */}
      {!state.ui.loading && state.registrosFiltrados.length > 0 && (
        <div className="mb-4 text-sm text-gray-600">
          Mostrando {state.registrosFiltrados.length} de {state.registros.length} solicitudes
          {state.filters.status !== 'all' && ` (filtrado por: ${formatEstadoText(state.filters.status)})`}
          {state.filters.searchTerm && ` (búsqueda: "${state.filters.searchTerm}")`}
        </div>
      )}

      {/* Lista de solicitudes */}
      <div className="eliminar-grid">
        {!state.ui.loading && state.registrosFiltrados.length === 0 && state.registros.length > 0 && (
          <div className="col-span-full text-center py-8">
            <div className="text-gray-500">
              <Trash2 className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium">No se encontraron solicitudes</p>
              <p className="text-sm">
                {state.filters.status !== 'all' 
                  ? `No hay solicitudes con estado "${formatEstadoText(state.filters.status)}"`
                  : state.filters.searchTerm 
                    ? `No hay solicitudes que coincidan con "${state.filters.searchTerm}"`
                    : 'No hay solicitudes registradas'
                }
              </p>
              <button
                onClick={() => {
                  dispatch({ type: 'SET_FILTER_STATUS', payload: 'all' });
                  dispatch({ type: 'SET_SEARCH_TERM', payload: '' });
                  filtrarRegistros();
                }}
                className="mt-4 text-blue-600 hover:text-blue-800 underline"
              >
                Limpiar filtros
              </button>
            </div>
          </div>
        )}
        {!state.ui.loading && renderRegistros()}
      </div>

      {/* Mensaje cuando no hay solicitudes */}
      {!state.ui.loading && !state.ui.renderError && state.registros.length === 0 && (
        <div className="text-center py-12">
          <Trash2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No hay solicitudes de eliminación</h3>
          <p className="text-gray-500 mb-4">
            {state.ui.error ? 
              'Hubo un problema al cargar las solicitudes.' :
              state.filters.searchTerm || state.filters.status !== 'all' ? 
                'No se encontraron solicitudes con los filtros aplicados.' : 
                'Aún no hay solicitudes de eliminación registradas.'
            }
          </p>
          {!state.ui.error && apiService.isAuthenticated() && (
            <button
              onClick={() => loadSolicitudesEliminacion()}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Recargar solicitudes
            </button>
          )}
        </div>
      )}

      {/* Paginación - SIEMPRE VISIBLE */}
      <div className="eliminar-pagination">
        <div className="eliminar-pagination-info">
          <p>
            Mostrando{' '}
            <span className="font-medium">{state.pagination.currentPage * state.pagination.pageSize + 1}</span>
            {' '}a{' '}
            <span className="font-medium">
              {Math.min((state.pagination.currentPage + 1) * state.pagination.pageSize, state.pagination.totalElements)}
            </span>
            {' '}de{' '}
            <span className="font-medium">{state.pagination.totalElements}</span>
            {' '}solicitudes
          </p>
        </div>
        
        <div className="eliminar-pagination-controls">
          <button
            onClick={() => changePage(state.pagination.currentPage - 1)}
            disabled={state.pagination.currentPage === 0 || !apiService.isAuthenticated() || state.ui.loading}
            className="eliminar-pagination-button"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          
          {Array.from({ length: Math.min(5, state.pagination.totalPages) }, (_, i) => {
            let pageNum;
            if (state.pagination.totalPages <= 5) {
              pageNum = i;
            } else if (state.pagination.currentPage <= 2) {
              pageNum = i;
            } else if (state.pagination.currentPage >= state.pagination.totalPages - 3) {
              pageNum = state.pagination.totalPages - 5 + i;
            } else {
              pageNum = state.pagination.currentPage - 2 + i;
            }

            return (
              <button
                key={pageNum}
                onClick={() => changePage(pageNum)}
                disabled={!apiService.isAuthenticated() || state.ui.loading}
                className={`eliminar-pagination-button ${
                  state.pagination.currentPage === pageNum ? 'active' : ''
                }`}
              >
                {pageNum + 1}
              </button>
            );
          })}
          
          <button
            onClick={() => changePage(state.pagination.currentPage + 1)}
            disabled={state.pagination.currentPage >= state.pagination.totalPages - 1 || !apiService.isAuthenticated() || state.ui.loading}
            className="eliminar-pagination-button"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* MODALES CON Z-INDEX ALTO */}
      {/* Modal para nueva solicitud de eliminación */}
      {state.modals.showModal && (
        <div className="eliminar-modal-overlay" style={{ zIndex: 9998 }}>
          <div className="eliminar-modal">
            <h2 className="eliminar-modal-title">Nueva Solicitud de Eliminación</h2>
            <form onSubmit={crearSolicitudEliminacion} className="eliminar-modal-form">
              <div className="eliminar-form-group">
                <label className="eliminar-form-label">Nombre del Registro a Eliminar *</label>
                <input
                  type="text"
                  value={state.nuevaSolicitud.nombre}
                  onChange={(e) => dispatch({ type: 'UPDATE_NUEVA_SOLICITUD', payload: { nombre: e.target.value } })}
                  className="eliminar-form-input"
                  placeholder="Ingrese el nombre del registro"
                  required
                  disabled={!apiService.isAuthenticated() || state.ui.loading}
                />
              </div>
              
              <div className="eliminar-form-group">
                <label className="eliminar-form-label">Motivo de Eliminación *</label>
                <textarea
                  value={state.nuevaSolicitud.motivo}
                  onChange={(e) => dispatch({ type: 'UPDATE_NUEVA_SOLICITUD', payload: { motivo: e.target.value } })}
                  className="eliminar-form-textarea"
                  rows={3}
                  placeholder="Explique por qué debe eliminarse este registro"
                  required
                  disabled={!apiService.isAuthenticated() || state.ui.loading}
                ></textarea>
              </div>
              
              <div className="eliminar-form-group">
                <label className="eliminar-form-label">Descripción</label>
                <textarea
                  value={state.nuevaSolicitud.descripcion}
                  onChange={(e) => dispatch({ type: 'UPDATE_NUEVA_SOLICITUD', payload: { descripcion: e.target.value } })}
                  className="eliminar-form-textarea"
                  rows={2}
                  placeholder="Descripción adicional del registro"
                  disabled={!apiService.isAuthenticated() || state.ui.loading}
                ></textarea>
              </div>
              
              <div className="eliminar-form-group">
                <label className="eliminar-form-label">Categoría</label>
                <input
                  type="text"
                  value={state.nuevaSolicitud.categoria}
                  onChange={(e) => dispatch({ type: 'UPDATE_NUEVA_SOLICITUD', payload: { categoria: e.target.value } })}
                  className="eliminar-form-input"
                  placeholder="Categoría del registro"
                  disabled={!apiService.isAuthenticated() || state.ui.loading}
                />
              </div>
              
              <div className="eliminar-form-group">
                <label className="eliminar-form-label">Correo Electrónico</label>
                <input
                  type="email"
                  value={state.nuevaSolicitud.email}
                  onChange={(e) => dispatch({ type: 'UPDATE_NUEVA_SOLICITUD', payload: { email: e.target.value } })}
                  className="eliminar-form-input"
                  placeholder="correo@ejemplo.com"
                  disabled={!apiService.isAuthenticated() || state.ui.loading}
                />
              </div>
              
              <div className="eliminar-form-group">
                <label className="eliminar-form-label">Número de Cédula</label>
                <input
                  type="text"
                  value={state.nuevaSolicitud.cedula}
                  onChange={(e) => dispatch({ type: 'UPDATE_NUEVA_SOLICITUD', payload: { cedula: e.target.value } })}
                  className="eliminar-form-input"
                  placeholder="1234567890"
                  disabled={!apiService.isAuthenticated() || state.ui.loading}
                />
              </div>
              
              <div className="eliminar-form-group">
                <label className="eliminar-form-label">Número de Teléfono</label>
                <input
                  type="tel"
                  value={state.nuevaSolicitud.telefono}
                  onChange={(e) => dispatch({ type: 'UPDATE_NUEVA_SOLICITUD', payload: { telefono: e.target.value } })}
                  className="eliminar-form-input"
                  placeholder="0987654321"
                  disabled={!apiService.isAuthenticated() || state.ui.loading}
                />
              </div>
              
              <div className="eliminar-form-group">
                <label className="eliminar-form-label">Dirección</label>
                <textarea
                  value={state.nuevaSolicitud.address}
                  onChange={(e) => dispatch({ type: 'UPDATE_NUEVA_SOLICITUD', payload: { address: e.target.value } })}
                  className="eliminar-form-textarea"
                  rows={2}
                  placeholder="Ingrese la dirección"
                  disabled={!apiService.isAuthenticated() || state.ui.loading}
                ></textarea>
              </div>
              
              <div className="eliminar-modal-actions">
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'CLOSE_MODAL', payload: 'showModal' })}
                  className="eliminar-cancel-button"
                  disabled={state.ui.loading}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="eliminar-submit-button"
                  disabled={state.ui.loading || !apiService.isAuthenticated()}
                >
                  {state.ui.loading ? 'Creando...' : 'Crear Solicitud'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal para rechazar solicitud */}
      {state.modals.showRejectModal && state.modals.selectedRegistro && (
        <div className="eliminar-modal-overlay" style={{ zIndex: 9998 }}>
          <div className="eliminar-modal max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="eliminar-modal-title text-yellow-600">
                <MessageSquare className="inline w-6 h-6 mr-2" />
                Rechazar Solicitud de Eliminación
              </h2>
              <button
                onClick={() => dispatch({ type: 'CLOSE_ALL_MODALS' })}
                className="text-gray-400 hover:text-gray-600"
                disabled={state.ui.loading}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-6">
              <div className="flex items-center mb-2">
                <span className="text-yellow-600 font-medium">Solicitud a rechazar:</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Registro:</span>
                  <p className="text-gray-900">{state.modals.selectedRegistro.nombre}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Motivo Original:</span>
                  <p className="text-gray-900">{state.modals.selectedRegistro.motivo || 'No especificado'}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <p className="text-gray-900">{state.modals.selectedRegistro.email || 'No especificado'}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">ID:</span>
                  <p className="text-gray-900 font-mono text-xs">{state.modals.selectedRegistro.id}</p>
                </div>
              </div>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              rechazarEliminacion();
            }}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Motivo del Rechazo *
                  <span className="text-xs text-gray-500 ml-1">(Mínimo 10, máximo 500 caracteres)</span>
                </label>
                <textarea
                  value={state.motivoRechazo}
                  onChange={(e) => {
                    if (e.target.value.length <= 500) {
                      dispatch({ type: 'SET_MOTIVO_RECHAZO', payload: e.target.value });
                    }
                  }}
                  className={`w-full px-3 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent resize-none transition-colors ${
                    state.motivoRechazo.trim().length >= 10 
                      ? 'border-gray-300 focus:ring-yellow-500' 
                      : 'border-yellow-300 focus:ring-yellow-400'
                  }`}
                  rows={6}
                  placeholder="Explique las razones del rechazo, documentación faltante, requisitos no cumplidos, o mejoras necesarias..."
                  required
                  disabled={state.ui.loading}
                />
                <div className="flex justify-between items-center mt-2">
                  <span className={`text-xs ${
                    state.motivoRechazo.trim().length >= 10 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {state.motivoRechazo.trim().length >= 10 ? '✓ Longitud válida' : 'Mínimo 10 caracteres requeridos'}
                  </span>
                  <span className={`text-xs ${state.motivoRechazo.length > 450 ? 'text-red-600' : 'text-gray-500'}`}>
                    {state.motivoRechazo.length}/500 caracteres
                  </span>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'CLOSE_ALL_MODALS' })}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded hover:bg-gray-400 transition-colors"
                  disabled={state.ui.loading}
                >
                  Cancelar
                </button>
                
                <button
                  type="submit"
                  className="bg-yellow-600 text-white px-6 py-2 rounded hover:bg-yellow-700 transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={state.ui.loading || state.motivoRechazo.trim().length < 10}
                >
                  {state.ui.loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Enviando Rechazo...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Enviar Rechazo
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start">
                <span className="text-blue-600 mr-2">💡</span>
                <div className="text-sm text-blue-800">
                  <p className="font-medium mb-1">Importante:</p>
                  <p>
                    El solicitante recibirá una notificación con su motivo de rechazo. 
                    Sea específico sobre los cambios o requisitos necesarios.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal para ver detalles */}
      {state.modals.showViewModal && state.modals.selectedRegistro && (
        <div className="eliminar-modal-overlay" style={{ zIndex: 9998 }}>
          <div className="eliminar-modal max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="eliminar-modal-title">Detalles de la Solicitud</h2>
              <button
                onClick={() => dispatch({ type: 'CLOSE_MODAL', payload: 'showViewModal' })}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre del Registro
                  </label>
                  <p className="text-sm text-gray-900 bg-gray-50 p-2 rounded">
                    {state.modals.selectedRegistro.nombre || 'No especificado'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estado
                  </label>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(state.modals.selectedRegistro.estado)}`}>
                    {formatEstadoText(state.modals.selectedRegistro.estado)}
                  </span>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Categoría
                  </label>
                  <p className="text-sm text-gray-900 bg-gray-50 p-2 rounded">
                    {state.modals.selectedRegistro.categoria || 'General'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha de Solicitud
                  </label>
                  <p className="text-sm text-gray-900 bg-gray-50 p-2 rounded">
                    {state.modals.selectedRegistro.fechaSolicitud ? new Date(state.modals.selectedRegistro.fechaSolicitud).toLocaleDateString() : 'No especificado'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Correo Electrónico
                  </label>
                  <p className="text-sm text-gray-900 bg-gray-50 p-2 rounded">
                    {state.modals.selectedRegistro.email || 'No especificado'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Número de Cédula
                  </label>
                  <p className="text-sm text-gray-900 bg-gray-50 p-2 rounded">
                    {state.modals.selectedRegistro.cedula || 'No especificado'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Número de Teléfono
                  </label>
                  <p className="text-sm text-gray-900 bg-gray-50 p-2 rounded">
                    {state.modals.selectedRegistro.telefono || 'No especificado'}
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Dirección
                  </label>
                  <p className="text-sm text-gray-900 bg-gray-50 p-2 rounded">
                    {state.modals.selectedRegistro.address || 'No especificado'}
                  </p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Motivo de Eliminación
                </label>
                <p className="text-sm text-gray-900 bg-yellow-50 p-3 rounded min-h-[60px] border border-yellow-200">
                  {state.modals.selectedRegistro.motivo || 'Sin motivo especificado'}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded min-h-[80px]">
                  {state.modals.selectedRegistro.descripcion || 'Sin descripción disponible'}
                </p>
              </div>
            </div>
            
            <div className="flex justify-end mt-6">
              <button
                onClick={() => dispatch({ type: 'CLOSE_MODAL', payload: 'showViewModal' })}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Eliminar;