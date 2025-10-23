import React, { useState, useEffect, useCallback } from 'react';
import { 
  Store, 
  Search, 
  Filter, 
  Eye, 
  Building, 
  User, 
  Calendar, 
  FileText, 
  Download, 
  X,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Info,
  CheckCircle,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { ApiLocalesComerciales, BusinessAPI, ApiResponse } from './login/ApiLocalesComerciales';
import '../styles/localesComerciales.css';

const apiService = new ApiLocalesComerciales();

interface BusinessStats {
  totalNegocios: number;
  pendientes: number;
  aprobados: number;
  rechazados: number;
}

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
  const [modalConfig, setModalConfig] = useState<ElegantModalProps | null>(null);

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

const LocalesComerciales: React.FC = () => {
  const [negocios, setNegocios] = useState<BusinessAPI[]>([]);
  const [negociosFiltrados, setNegociosFiltrados] = useState<BusinessAPI[]>([]);
  const [stats, setStats] = useState<BusinessStats>({
    totalNegocios: 0,
    pendientes: 0,
    aprobados: 0,
    rechazados: 0
  });
  
  // Estados para paginación
  const [currentPage, setCurrentPage] = useState<number>(0);
  const pageSize = 12;
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalElements, setTotalElements] = useState<number>(0);
  
  const [showPhotosModal, setShowPhotosModal] = useState(false);
  const [currentPhotos, setCurrentPhotos] = useState<any[]>([]);
  const [loadingPhotos, setLoadingPhotos] = useState(false);
  const [photosError, setPhotosError] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(false);
  const [selectedNegocio, setSelectedNegocio] = useState<BusinessAPI | null>(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDocumentsModal, setShowDocumentsModal] = useState(false);
  const [localesDelUsuario, setLocalesDelUsuario] = useState<BusinessAPI[]>([]);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  // USAR EL HOOK DE MODALES ELEGANTES
  const { showConfirm, showSuccess, showError, showWarning, showInfo, ModalComponent } = useElegantModal();

  const verificarToken = (): boolean => {
    const token = apiService.getCurrentToken();
    const isAuth = apiService.isAuthenticated();
    if (!isAuth || !token) {
      showError('Sesión Expirada', 'Por favor, inicie sesión nuevamente.');
      return false;
    }
    if (apiService.isTokenExpired()) {
      showError('Sesión Expirada', 'Su sesión ha expirado. Por favor, inicie sesión nuevamente.');
      apiService.clearToken();
      return false;
    }
    return true;
  };

  const aprobarNegocio = async (businessId: number) => {
    return await apiService.approveBusiness(businessId);
  };

  const rechazarNegocio = async (businessId: number, reason: string) => {
    return await apiService.rejectBusiness(businessId, reason);
  };

  const obtenerDetallesCompletos = async (businessId: number): Promise<{ photos: any[] }> => {
    try {
      if (!verificarToken()) {
        throw new Error('Token no válido');
      }

      console.log(`🔍 Obteniendo detalles completos para negocio ${businessId}`);
      
      const detalles = await apiService.getBusinessDetails(businessId);
      
      if (detalles.success && detalles.data) {
        console.log(`✅ Se cargaron ${detalles.data.photos.length} fotos exitosamente:`, detalles.data.photos);
        
        const photosProcessed = detalles.data.photos.map((photo: any, index: number) => ({
          ...photo,
          url: photo.url ? apiService.corregirURL(photo.url) : ''
        }));
        
        return { photos: photosProcessed };
      }

      console.log("🔄 No se encontraron fotos en endpoint, intentando construir desde datos locales...");
      
      const negocio = negocios.find(n => n.id === businessId);
      if (!negocio) {
        console.log("❌ No se encontró el negocio en los datos locales");
        return { photos: [] };
      }

      const localPhotos = [];
      
      if (negocio.cedulaFileUrl) {
        localPhotos.push({
          id: `cedula_${businessId}`,
          url: apiService.corregirURL(negocio.cedulaFileUrl),
          photoType: 'DOCUMENT',
          fileType: 'cedula',
          originalName: 'Cédula/RUC'
        });
      }
      
      if (negocio.logoUrl) {
        localPhotos.push({
          id: `logo_${businessId}`,
          url: apiService.corregirURL(negocio.logoUrl),
          photoType: 'LOGO',
          fileType: 'logo',
          originalName: 'Logo del negocio'
        });
      }
      
      if (negocio.signatureUrl) {
        localPhotos.push({
          id: `signature_${businessId}`,
          url: apiService.corregirURL(negocio.signatureUrl),
          photoType: 'SIGNATURE',
          fileType: 'signature',
          originalName: 'Firma'
        });
      }

      if (localPhotos.length > 0) {
        console.log(`📸 Se construyeron ${localPhotos.length} fotos desde datos locales`);
        return { photos: localPhotos };
      }

      console.log("📭 No se encontraron fotos en ningún lado");
      return { photos: [] };
      
    } catch (error) {
      console.error('💥 Error general al obtener detalles completos:', error);
      return { photos: [] };
    }
  };

  const descargarImagen = async (url: string, filename: string) => {
    try {
      const urlCorregida = apiService.corregirURL(url);
      const link = document.createElement('a');
      link.href = urlCorregida;
      link.download = filename;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      try {
        window.open(url, '_blank');
      } catch (fallbackError) {
        showError('Error de Descarga', 'No se pudo descargar la imagen. Intente hacer clic derecho y "Guardar imagen como..."');
      }
    }
  };

  const cargarFotos = async (businessId: number) => {
    try {
      setLoadingPhotos(true);
      setPhotosError('');
      
      console.log(`🚀 Iniciando carga de fotos para negocio ${businessId}`);
      console.log(`📋 Datos del negocio:`, negocios.find(n => n.id === businessId));
      
      const detalles = await obtenerDetallesCompletos(businessId);
      
      if (detalles && detalles.photos && detalles.photos.length > 0) {
        console.log(`✅ Se cargaron ${detalles.photos.length} fotos exitosamente:`, detalles.photos);
        setCurrentPhotos(detalles.photos);
        setPhotosError('');
      } else {
        console.log('📭 No se encontraron fotos después de intentar todos los métodos');
        setCurrentPhotos([]);
        
        const negocio = negocios.find(n => n.id === businessId);
        if (negocio) {
          console.log('🔍 URLs disponibles en el negocio:', {
            cedulaFileUrl: negocio.cedulaFileUrl,
            logoUrl: negocio.logoUrl,
            signatureUrl: negocio.signatureUrl
          });
        }
        
        setPhotosError('No se encontraron fotos para este negocio. Verifique la consola para más detalles.');
      }
    } catch (err) {
      console.error('❌ Error al cargar fotos:', err);
      setPhotosError('Error al cargar las fotos del negocio. Verifique la conexión y la consola.');
      setCurrentPhotos([]);
    } finally {
      setLoadingPhotos(false);
    }
  };

  const abrirModalFotos = async (negocio: BusinessAPI) => {
    setSelectedNegocio(negocio);
    setShowPhotosModal(true);
    await cargarFotos(negocio.id);
  };

  const agruparNegociosPorUsuario = (negocios: BusinessAPI[]) => {
    const grupos = new Map<string, BusinessAPI[]>();
    negocios.forEach(negocio => {
      const userId = negocio.user.id.toString();
      if (!grupos.has(userId)) {
        grupos.set(userId, []);
      }
      grupos.get(userId)!.push(negocio);
    });
    return Array.from(grupos.entries()).map(([userId, negociosDelUsuario]) => ({
      userId,
      user: negociosDelUsuario[0].user,
      negocios: negociosDelUsuario
    }));
  };

  const abrirDocumentos = async (negocio: BusinessAPI) => {
    try {
      let localesDelUsuario = negocios.filter(n => n.user.id === negocio.user.id);
      if (filterStatus !== 'all') {
        const statusMap: { [key: string]: string } = {
          'activo': 'APPROVED',
          'pendiente': 'PENDING',
          'inactivo': 'REJECTED'
        };
        if (filterStatus === 'activo') {
          localesDelUsuario = localesDelUsuario.filter(negocio => 
            apiService.validarEstadoNegocio(negocio.validationStatus) === 'APPROVED'
          );
        } else {
          const apiStatus = statusMap[filterStatus] || filterStatus;
          localesDelUsuario = localesDelUsuario.filter(negocio => 
            apiService.validarEstadoNegocio(negocio.validationStatus) === apiService.validarEstadoNegocio(apiStatus)
          );
        }
      }
      setLocalesDelUsuario(localesDelUsuario);
      setSelectedNegocio(negocio);
      setShowDocumentsModal(true);
    } catch (error) {
      showError('Error', 'Error al abrir los locales del usuario');
    }
  };

  const loadNegocios = async () => {
    try {
      setLoading(true);
      if (!verificarToken()) {
        setLoading(false);
        return;
      }
      
      let allNegocios: BusinessAPI[] = [];
      let page = 0;
      const size = 100;
      let totalPages = 1;
      
      do {
        const response = await apiService.getPrivateBusinessList(page, size);
        
        if (response.success && response.data?.data) {
          const pageData = response.data.data;
          allNegocios = [...allNegocios, ...pageData.content];
          totalPages = pageData.totalPages;
          page++;
        } else {
          break;
        }
      } while (page < totalPages);
      
      if (allNegocios.length > 0) {
        const negociosLimpios = allNegocios.filter((negocio: any) => {
          return negocio && negocio.id;
        });
        setNegocios(negociosLimpios);
        setTimeout(() => filtrarNegocios(), 0);
        calculateStats(negociosLimpios, negociosLimpios.length);
        showSuccess('Datos Cargados', `Se cargaron ${negociosLimpios.length} negocios correctamente`);
      } else {
        showWarning('Sin Datos', 'No se encontraron negocios.');
        setNegocios([]);
      }
    } catch (err) {
      if (err instanceof Error) {
        if (err.message.includes('fetch') || err.message.includes('Failed to fetch')) {
          showError('Error de Conexión', 'Error de conexión. Verifique que el servidor esté disponible.');
        } else if (err.message.includes('timeout') || err.message.includes('AbortError')) {
          showError('Tiempo Agotado', 'La conexión tardó demasiado tiempo. Intente nuevamente.');
        } else {
          showError('Error de Conexión', `Error de conexión: ${err.message}`);
        }
      } else {
        showError('Error de Conexión', 'Error de conexión al cargar negocios. Verifique su conexión a internet.');
      }
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (negociosList: BusinessAPI[], total: number) => {
    const pendientes = negociosList.filter(n => apiService.validarEstadoNegocio(n.validationStatus) === 'PENDING').length;
    const aprobados = negociosList.filter(n => apiService.validarEstadoNegocio(n.validationStatus) === 'APPROVED').length;
    const rechazados = negociosList.filter(n => apiService.validarEstadoNegocio(n.validationStatus) === 'REJECTED').length;
    setStats({
      totalNegocios: total,
      pendientes,
      aprobados,
      rechazados
    });
  };

  const filtrarNegocios = useCallback(() => {
    let negociosFiltrados = negocios;
    if (filterStatus !== 'all') {
      const statusMap: { [key: string]: string } = {
        'activo': 'APPROVED',
        'pendiente': 'PENDING',
        'inactivo': 'REJECTED'
      };
      const apiStatus = statusMap[filterStatus] || filterStatus;
      negociosFiltrados = negociosFiltrados.filter(negocio => {
        if (filterStatus === 'activo') {
          return apiService.validarEstadoNegocio(negocio.validationStatus) === 'APPROVED';
        }
        return apiService.validarEstadoNegocio(negocio.validationStatus) === apiService.validarEstadoNegocio(apiStatus);
      });
    }
    if (searchTerm.trim() !== '') {
      const terminoBusqueda = searchTerm.toLowerCase();
      negociosFiltrados = negociosFiltrados.filter(negocio =>
        (negocio.commercialName && negocio.commercialName.toLowerCase().includes(terminoBusqueda)) ||
        (negocio.representativeName && negocio.representativeName.toLowerCase().includes(terminoBusqueda)) ||
        (negocio.email && negocio.email.toLowerCase().includes(terminoBusqueda)) ||
        (negocio.cedulaOrRuc && negocio.cedulaOrRuc.toLowerCase().includes(terminoBusqueda)) ||
        (negocio.phone && negocio.phone.toLowerCase().includes(terminoBusqueda)) ||
        (negocio.parishCommunitySector && negocio.parishCommunitySector.toLowerCase().includes(terminoBusqueda)) ||
        (negocio.category && negocio.category.name && negocio.category.name.toLowerCase().includes(terminoBusqueda)) ||
        (negocio.user.name && negocio.user.name.toLowerCase().includes(terminoBusqueda)) ||
        (negocio.user.email && negocio.user.email.toLowerCase().includes(terminoBusqueda)) ||
        (negocio.user.identification && negocio.user.identification.toLowerCase().includes(terminoBusqueda))
      );
    }

    const gruposUsuario = agruparNegociosPorUsuario(negociosFiltrados);
    
    setNegociosFiltrados(negociosFiltrados);
    setTotalElements(Math.max(0, gruposUsuario.length));
    const total = Math.max(1, Math.ceil(gruposUsuario.length / pageSize));
    setTotalPages(total);
    
    if (currentPage >= total) {
      setCurrentPage(Math.max(0, total - 1));
    }
  }, [negocios, filterStatus, searchTerm, currentPage]);

  const changePage = (newPage: number) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
    }
  };

  const getUsuariosCurrentPage = () => {
    const gruposUsuario = agruparNegociosPorUsuario(negociosFiltrados);
    const startIndex = currentPage * pageSize;
    const endIndex = startIndex + pageSize;
    return gruposUsuario.slice(startIndex, endIndex);
  };

  const handleFilterChange = (newFilter: string) => {
    setFilterStatus(newFilter);
    setCurrentPage(0);
    setTimeout(() => filtrarNegocios(), 0);
  };

  useEffect(() => {
    const inicializar = async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
      if (!verificarToken()) {
        showError('Sin Sesión', 'No hay sesión válida. Por favor, inicie sesión.');
        return;
      }
      loadNegocios();
    };
    inicializar();
  }, []);

  useEffect(() => {
    if (!apiService.isAuthenticated()) return;
    const delayedSearch = setTimeout(() => {
      filtrarNegocios();
    }, 500);
    return () => clearTimeout(delayedSearch);
  }, [searchTerm, filtrarNegocios]);

  useEffect(() => {
    if (negocios.length > 0) {
      filtrarNegocios();
    }
  }, [negocios, filtrarNegocios]);

  const getStatusColor = (estado: string | undefined): string => {
    if (!estado) return 'bg-gray-100 text-gray-800';
    switch (estado) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-800';
      case 'APPROVED': return 'bg-green-100 text-green-800';
      case 'REJECTED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (categoria: string | undefined): string => {
    if (!categoria) return 'bg-gray-100 text-gray-800';
    const categoriaLower = categoria.toLowerCase();
    if (categoriaLower.includes('alimento')) return 'bg-orange-100 text-orange-800';
    if (categoriaLower.includes('comercio')) return 'bg-blue-100 text-blue-800';
    if (categoriaLower.includes('salud')) return 'bg-purple-100 text-purple-800';
    if (categoriaLower.includes('servicio')) return 'bg-green-100 text-green-800';
    return 'bg-gray-100 text-gray-800';
  };

  const formatEstadoText = (estado: string | undefined) => {
    if (!estado) return 'Sin estado';
    switch (estado) {
      case 'PENDING': return 'Pendiente';
      case 'APPROVED': return 'Aprobado';
      case 'REJECTED': return 'Rechazado';
      default: return estado;
    }
  };

  const formatDeliveryService = (service: string | undefined) => {
    if (!service) return 'No especificado';
    switch (service) {
      case 'BAJO_PEDIDO': return 'Bajo pedido';
      case 'DISPONIBLE': return 'Disponible';
      case 'NO_DISPONIBLE': return 'No disponible';
      default: return service;
    }
  };

  const formatSalePlace = (place: string | undefined) => {
    if (!place) return 'No especificado';
    switch (place) {
      case 'FERIAS': return 'Ferias';
      case 'LOCAL': return 'Local';
      case 'DOMICILIO': return 'Domicilio';
      case 'ONLINE': return 'Online';
      default: return place;
    }
  };

  return (
    <div className="locales-container">
      {/* SISTEMA DE MODALES ELEGANTES */}
      <ModalComponent />

      <div className="locales-header">
        <h1 className="locales-title">
          <User className="w-8 h-8 text-red-600 mr-3" />
          Usuarios con Locales Comerciales
        </h1>
        <p className="locales-subtitle">
          Gestión de usuarios y sus locales comerciales asociados
        </p>
      </div>

      <div className="locales-stats-grid">
        <div className="locales-stat-card">
          <div className="locales-stat-content">
            <div>
              <p className="locales-stat-text-sm">Total Usuarios</p>
              <p className="locales-stat-text-lg">{agruparNegociosPorUsuario(negocios).length}</p>
            </div>
            <div className="locales-stat-icon-container bg-blue-100">
              <User className="locales-stat-icon text-blue-600" />
            </div>
          </div>
        </div>
        <div className="locales-stat-card">
          <div className="locales-stat-content">
            <div>
              <p className="locales-stat-text-sm">Aprobados</p>
              <p className="locales-stat-text-lg">{stats.aprobados}</p>
            </div>
            <div className="locales-stat-icon-container bg-green-100">
              <Building className="locales-stat-icon text-green-600" />
            </div>
          </div>
        </div>
        <div className="locales-stat-card">
          <div className="locales-stat-content">
            <div>
              <p className="locales-stat-text-sm">Pendientes</p>
              <p className="locales-stat-text-lg">{stats.pendientes}</p>
            </div>
            <div className="locales-stat-icon-container bg-yellow-100">
              <Calendar className="locales-stat-icon text-yellow-600" />
            </div>
          </div>
        </div>
        <div className="locales-stat-card">
          <div className="locales-stat-content">
            <div>
              <p className="locales-stat-text-sm">Rechazados</p>
              <p className="locales-stat-text-lg">{stats.rechazados}</p>
            </div>
            <div className="locales-stat-icon-container bg-red-100">
              <X className="locales-stat-icon text-red-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="locales-filters">
        <div className="locales-filters-container">
          <div className="locales-search-container">
            <Search className="locales-search-icon" />
            <input
              type="text"
              placeholder="Buscar por nombre de usuario, email, cédula..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  filtrarNegocios();
                }
              }}
              className="locales-search-input"
              disabled={!apiService.isAuthenticated() || loading}
            />
          </div>
          <div className="locales-filters-actions">
            <div className="locales-filter-group">
              <Filter className="locales-filter-icon" />
              <select
                value={filterStatus}
                onChange={(e) => handleFilterChange(e.target.value)}
                className="locales-filter-select"
                disabled={!apiService.isAuthenticated() || loading}
              >
                <option value="all">Todos los estados</option>
                <option value="pendiente">Pendiente</option>
                <option value="activo">Aprobado</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {loading && (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
          <span className="ml-2 text-gray-600">
            {negocios.length === 0 ? 'Cargando todos los negocios...' : 'Actualizando...'}
          </span>
        </div>
      )}

      <div className="locales-list">
        {!loading && negociosFiltrados.length === 0 && negocios.length > 0 && (
          <div className="text-center py-8">
            <div className="text-gray-500">
              <Store className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium">No se encontraron negocios</p>
              <p className="text-sm">
                {filterStatus !== 'all'
                  ? `No hay negocios con estado "${formatEstadoText(filterStatus === 'activo' ? 'APPROVED' : filterStatus === 'pendiente' ? 'PENDING' : 'REJECTED')}"`
                  : searchTerm
                    ? `No hay negocios que coincidan con "${searchTerm}"`
                    : 'No hay negocios registrados'
                }
              </p>
              <button
                onClick={() => {
                  setFilterStatus('all');
                  setSearchTerm('');
                  filtrarNegocios();
                }}
                className="mt-4 text-blue-600 hover:text-blue-800 underline"
              >
                Limpiar filtros
              </button>
            </div>
          </div>
        )}

        {!loading && getUsuariosCurrentPage().map((grupoUsuario) => (
          <div key={grupoUsuario.userId} className="locales-card">
            <div className="locales-card-content">
              <div className="locales-card-main">
                <div className="locales-card-header">
                  <div className="locales-card-icon">
                    <User />
                  </div>
                  <div className="locales-card-info">
                    <div className="locales-card-title">
                      <h3 className="locales-card-name">{grupoUsuario.user.name || 'Usuario sin nombre'}</h3>
                      <span className="locales-card-badge bg-blue-100 text-blue-800">
                        {grupoUsuario.negocios.length} {grupoUsuario.negocios.length === 1 ? 'Local' : 'Locales'}
                      </span>
                      <span className="locales-card-badge bg-gray-100 text-gray-800">
                        Cédula: {grupoUsuario.user.identification || 'No especificado'}
                      </span>
                    </div>
                    <p className="locales-card-license">Email: {grupoUsuario.user.email || 'No especificado'}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => abrirDocumentos(grupoUsuario.negocios[0])}
                  className="locales-action-button bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2"
                  disabled={loading || !apiService.isAuthenticated()}
                  title="Ver locales del usuario"
                >
                  <Eye className="w-4 h-4" />
                  <span>Abrir</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!loading && negocios.length === 0 && (
        <div className="text-center py-12">
          <Store className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No hay negocios</h3>
          <p className="text-gray-500 mb-4">
            {searchTerm || filterStatus !== 'all' ?
              'No se encontraron negocios con los filtros aplicados.' :
              'Aún no hay negocios registrados.'
            }
          </p>
          {apiService.isAuthenticated() && (
            <button
              onClick={() => loadNegocios()}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Recargar negocios
            </button>
          )}
        </div>
      )}

      {/* PAGINACIÓN CON ESTILOS INLINE - SIEMPRE VISIBLE */}
      <div style={{
        display: 'flex',
        flexDirection: window.innerWidth >= 640 ? 'row' : 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'white',
        padding: '1rem 1.5rem',
        borderTop: '1px solid #e5e7eb',
        borderRadius: '0.75rem',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        marginTop: '2rem',
        gap: '1rem'
      }}>
        <div style={{
          fontSize: '0.875rem',
          color: '#6b7280'
        }}>
          {totalElements > 0 ? (
            <p>
              Mostrando {Math.min(currentPage * pageSize + 1, totalElements)} a {Math.min((currentPage + 1) * pageSize, totalElements)} de {totalElements} usuarios
              {filterStatus !== 'all' && ` (filtrado por: ${formatEstadoText(filterStatus === 'activo' ? 'APPROVED' : filterStatus === 'pendiente' ? 'PENDING' : 'REJECTED')})`}
              {searchTerm && ` (búsqueda: "${searchTerm}")`}
            </p>
          ) : (
            <p>No hay usuarios para mostrar</p>
          )}
        </div>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          {/* Botón Anterior */}
          <button
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage === 0 || loading}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.5rem 0.75rem',
              border: '1px solid #d1d5db',
              background: 'white',
              color: '#374151',
              fontSize: '0.875rem',
              fontWeight: '500',
              borderRadius: '0.375rem',
              cursor: currentPage === 0 || loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              minWidth: '2.5rem',
              height: '2.5rem',
              opacity: currentPage === 0 || loading ? 0.5 : 1
            }}
            title="Página anterior"
            onMouseEnter={(e) => {
              if (!(currentPage === 0 || loading)) {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
                e.currentTarget.style.borderColor = '#9ca3af';
              }
            }}
            onMouseLeave={(e) => {
              if (!(currentPage === 0 || loading)) {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.borderColor = '#d1d5db';
              }
            }}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          
          {/* Números de página */}
          {totalPages > 0 && Array.from({ length: totalPages }, (_, i) => {
            const pageNum = i;
            
            const shouldShow = 
              totalPages <= 7 || 
              pageNum === 0 || 
              pageNum === totalPages - 1 || 
              (pageNum >= currentPage - 1 && pageNum <= currentPage + 1);

            if (!shouldShow) {
              if (pageNum === 1 && currentPage > 2) {
                return (
                  <span 
                    key={`ellipsis-start`} 
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.5rem 0.75rem',
                      border: '1px solid #d1d5db',
                      background: 'white',
                      color: '#374151',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      borderRadius: '0.375rem',
                      cursor: 'default',
                      minWidth: '2.5rem',
                      height: '2.5rem'
                    }}
                  >
                    ...
                  </span>
                );
              }
              if (pageNum === totalPages - 2 && currentPage < totalPages - 3) {
                return (
                  <span 
                    key={`ellipsis-end`} 
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.5rem 0.75rem',
                      border: '1px solid #d1d5db',
                      background: 'white',
                      color: '#374151',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      borderRadius: '0.375rem',
                      cursor: 'default',
                      minWidth: '2.5rem',
                      height: '2.5rem'
                    }}
                  >
                    ...
                  </span>
                );
              }
              return null;
            }

            const isActive = currentPage === pageNum;
            
            return (
              <button
                key={pageNum}
                onClick={() => changePage(pageNum)}
                disabled={loading}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0.5rem 0.75rem',
                  border: `1px solid ${isActive ? '#dc2626' : '#d1d5db'}`,
                  background: isActive ? '#dc2626' : 'white',
                  color: isActive ? 'white' : '#374151',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  borderRadius: '0.375rem',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s ease',
                  minWidth: '2.5rem',
                  height: '2.5rem',
                  opacity: loading ? 0.5 : 1
                }}
                title={`Ir a página ${pageNum + 1}`}
                onMouseEnter={(e) => {
                  if (!loading) {
                    if (isActive) {
                      e.currentTarget.style.backgroundColor = '#b91c1c';
                      e.currentTarget.style.borderColor = '#b91c1c';
                    } else {
                      e.currentTarget.style.backgroundColor = '#f3f4f6';
                      e.currentTarget.style.borderColor = '#9ca3af';
                    }
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    if (isActive) {
                      e.currentTarget.style.backgroundColor = '#dc2626';
                      e.currentTarget.style.borderColor = '#dc2626';
                    } else {
                      e.currentTarget.style.backgroundColor = 'white';
                      e.currentTarget.style.borderColor = '#d1d5db';
                    }
                  }
                }}
              >
                {pageNum + 1}
              </button>
            );
          })}
          
          {totalPages === 0 && (
            <button
              disabled={true}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.5rem 0.75rem',
                border: '1px solid #dc2626',
                background: '#dc2626',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: '500',
                borderRadius: '0.375rem',
                cursor: 'not-allowed',
                minWidth: '2.5rem',
                height: '2.5rem',
                opacity: 0.7
              }}
            >
              1
            </button>
          )}
          
          {/* Botón Siguiente */}
          <button
            onClick={() => changePage(currentPage + 1)}
            disabled={currentPage >= totalPages - 1 || loading}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.5rem 0.75rem',
              border: '1px solid #d1d5db',
              background: 'white',
              color: '#374151',
              fontSize: '0.875rem',
              fontWeight: '500',
              borderRadius: '0.375rem',
              cursor: currentPage >= totalPages - 1 || loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              minWidth: '2.5rem',
              height: '2.5rem',
              opacity: currentPage >= totalPages - 1 || loading ? 0.5 : 1
            }}
            title="Página siguiente"
            onMouseEnter={(e) => {
              if (!(currentPage >= totalPages - 1 || loading)) {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
                e.currentTarget.style.borderColor = '#9ca3af';
              }
            }}
            onMouseLeave={(e) => {
              if (!(currentPage >= totalPages - 1 || loading)) {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.borderColor = '#d1d5db';
              }
            }}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* INFORMACIÓN ADICIONAL DE ESTADO */}
      {!loading && negocios.length > 0 && (
        <div className="mt-4 text-center">
          <div className="inline-flex items-center gap-4 text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-lg">
            <span className="flex items-center gap-1">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              {stats.aprobados} Aprobados
            </span>
            <span className="flex items-center gap-1">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              {stats.pendientes} Pendientes
            </span>
            <span className="flex items-center gap-1">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              {stats.rechazados} Rechazados
            </span>
          </div>
        </div>
      )}

      {/* RESTO DE LOS MODALES CON Z-INDEX ALTO */}
      {showDocumentsModal && selectedNegocio && (
        <div className="locales-modal-overlay" style={{ zIndex: 9998 }}>
          <div className="locales-modal max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="locales-modal-title">
                Locales de {selectedNegocio?.user.name || 'Usuario'}
              </h2>
              <button
                onClick={() => {
                  setShowDocumentsModal(false);
                  setSelectedNegocio(null);
                  setLocalesDelUsuario([]);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <span className="text-2xl font-bold">×</span>
              </button>
            </div>
                     
            <div className="mb-6 p-4 border rounded-lg bg-blue-50">
              <h3 className="text-lg font-semibold mb-2 text-blue-900">
                {selectedNegocio?.user.name || 'Usuario sin nombre'}
              </h3>
              <p className="text-sm text-blue-700 mb-2">
                Cédula: {selectedNegocio?.user.identification || 'No especificado'}
              </p>
              <p className="text-sm text-blue-700">
                Email: {selectedNegocio?.user.email || 'No especificado'}
              </p>
              <p className="text-sm text-blue-700 font-medium">
                Total de locales: {localesDelUsuario.length}
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-medium text-gray-800 border-b pb-2">
                Locales asociados:
              </h4>
              
              {localesDelUsuario.length > 0 ? (
                localesDelUsuario.map((negocio) => (
                  <div key={negocio.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h5 className="font-semibold text-gray-900 mb-2 text-lg">
                          {negocio.commercialName || 'Sin nombre comercial'}
                        </h5>
                        <p className="text-gray-600 mb-3 leading-relaxed">
                          {negocio.description || 'Sin descripción disponible'}
                        </p>
                        
                        <div className="flex flex-wrap gap-2 mt-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(negocio.category?.name)}`}>
                            {negocio.category?.name || 'Sin categoría'}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(negocio.validationStatus)}`}>
                            {formatEstadoText(negocio.validationStatus)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => {
                            setSelectedNegocio(negocio);
                            setShowViewModal(true);
                            setShowDocumentsModal(false);
                          }}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm flex items-center gap-2"
                          title="Ver detalles completos del local"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Ver</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Store className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No se encontraron locales para este usuario</p>
                </div>
              )}
            </div>

            <div className="flex justify-end items-center mt-6 pt-4 border-t">
              <button
                onClick={() => {
                  setShowDocumentsModal(false);
                  setSelectedNegocio(null);
                  setLocalesDelUsuario([]);
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {showViewModal && selectedNegocio && (
        <div className="locales-modal-overlay" style={{ zIndex: 9998 }}>
          <div className="locales-modal max-w-4xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="locales-modal-title">
                Detalles de {selectedNegocio.commercialName}
              </h2>
              <button
                onClick={() => {
                  setShowViewModal(false);
                  setSelectedNegocio(null);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <span className="text-2xl font-bold">×</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nombre Comercial</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedNegocio.commercialName || 'No especificado'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Representante</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedNegocio.representativeName || 'No especificado'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Cédula/RUC</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedNegocio.cedulaOrRuc || 'No especificado'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Teléfono</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedNegocio.phone || 'No especificado'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedNegocio.email || 'No especificado'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Sector/Parroquia</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedNegocio.parishCommunitySector || 'No especificado'}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Categoría</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedNegocio.category?.name || 'No especificado'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Estado</label>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedNegocio.validationStatus)}`}>
                    {formatEstadoText(selectedNegocio.validationStatus)}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Lugar de Venta</label>
                  <p className="mt-1 text-sm text-gray-900">{formatSalePlace(selectedNegocio.salePlace)}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Servicio de Delivery</label>
                  <p className="mt-1 text-sm text-gray-900">{formatDeliveryService(selectedNegocio.deliveryService)}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Acepta WhatsApp</label>
                  <p className="mt-1 text-sm text-gray-900">{selectedNegocio.acceptsWhatsappOrders ? 'Sí' : 'No'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Fecha de Registro</label>
                  <p className="mt-1 text-sm text-gray-900">
                    {selectedNegocio.registrationDate ?
                      new Date(selectedNegocio.registrationDate).toLocaleDateString('es-ES') :
                      'No especificado'
                    }
                  </p>
                </div>
              </div>

              <div className="md:col-span-2 space-y-4">
                {selectedNegocio.description && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Descripción</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedNegocio.description}</p>
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">Redes Sociales</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedNegocio.facebook && (
                      <a
                        href={selectedNegocio.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs hover:bg-blue-200 transition-colors"
                      >
                        Facebook
                      </a>
                    )}
                    {selectedNegocio.instagram && (
                      <a
                        href={selectedNegocio.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-pink-100 text-pink-800 px-2 py-1 rounded text-xs hover:bg-pink-200 transition-colors"
                      >
                        Instagram
                      </a>
                    )}
                    {selectedNegocio.tiktok && (
                      <a
                        href={selectedNegocio.tiktok}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs hover:bg-gray-200 transition-colors"
                      >
                        TikTok
                      </a>
                    )}
                    {selectedNegocio.website && (
                      <a
                        href={selectedNegocio.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs hover:bg-green-200 transition-colors"
                      >
                        Sitio Web
                      </a>
                    )}
                    {!selectedNegocio.facebook && !selectedNegocio.instagram && !selectedNegocio.tiktok && !selectedNegocio.website && (
                      <span className="text-gray-500 text-xs">No especificado</span>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <label className="block text-sm font-medium text-gray-700">Documentos</label>
                    <button
                      onClick={() => abrirModalFotos(selectedNegocio)}
                      className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs hover:bg-purple-200 transition-colors flex items-center gap-1"
                    >
                      <FileText className="w-3 h-3" />
                      Ver Documentos
                    </button>
                  </div>
                  <p className="text-xs text-gray-500">
                    Haga clic en "Ver Documentos" para acceder a las fotos y documentos del negocio
                  </p>
                </div>
                
                {selectedNegocio.productsServices && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Productos/Servicios</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedNegocio.productsServices}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-between items-center mt-6 pt-4 border-t">
              {selectedNegocio.validationStatus === 'PENDING' && (
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      showConfirm(
                        '¿Está seguro que desea aprobar este local?',
                        'Esta acción no se puede deshacer y el local será visible para todos los usuarios.',
                        async () => {
                          try {
                            if (!verificarToken()) return;
                            setLoading(true);
                            const response = await aprobarNegocio(selectedNegocio.id);
                            if (response.success) {
                              showSuccess('Local Aprobado', 'Local aprobado exitosamente');
                              await loadNegocios();
                              setShowViewModal(false);
                              setSelectedNegocio(null);
                            } else {
                              showError('Error al Aprobar', 'Error al aprobar local: ' + (response.error || response.message));
                            }
                          } catch (err) {
                            showError('Error de Conexión', 'Error de conexión al aprobar local');
                          } finally {
                            setLoading(false);
                          }
                        },
                        'Sí, aprobar'
                      );
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center gap-2 transition-colors"
                    title="Aprobar local"
                    disabled={loading}
                  >
                    <span className="text-lg">✓</span>
                    <span>Aprobar</span>
                  </button>
                  
                  <button
                    onClick={() => {
                      setShowRejectModal(true);
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded flex items-center gap-2 transition-colors"
                    title="Rechazar local"
                    disabled={loading}
                  >
                    <span className="text-lg">✗</span>
                    <span>Rechazar</span>
                  </button>
                </div>
              )}
              
              <button
                onClick={() => {
                  setShowViewModal(false);
                  setSelectedNegocio(null);
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors ml-auto"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {showRejectModal && selectedNegocio && (
        <div className="locales-modal-overlay" style={{ zIndex: 9998 }}>
          <div className="locales-modal max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h2 className="locales-modal-title">
                Rechazar Local
              </h2>
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectReason('');
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <span className="text-2xl font-bold">×</span>
              </button>
            </div>

            <div className="mb-4">
              <p className="text-gray-700 mb-4">
                Está a punto de rechazar el local: <strong>{selectedNegocio.commercialName}</strong>
              </p>
              
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Razón del rechazo (requerido):
              </label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                rows={4}
                placeholder="Explique el motivo del rechazo..."
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectReason('');
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
              >
                Cancelar
              </button>
              
              <button
                onClick={() => {
                  if (!rejectReason.trim()) {
                    showWarning('Razón Requerida', 'Debe proporcionar una razón para el rechazo');
                    return;
                  }
                  
                  showConfirm(
                    'Confirmar Rechazo',
                    `¿Está seguro que desea rechazar el local "${selectedNegocio.commercialName}"? Esta acción no se puede deshacer.`,
                    async () => {
                      try {
                        if (!verificarToken()) return;
                        setLoading(true);
                        const response = await rechazarNegocio(selectedNegocio.id, rejectReason.trim());
                        if (response.success) {
                          showSuccess('Local Rechazado', 'Local rechazado exitosamente');
                          await loadNegocios();
                          setShowViewModal(false);
                          setShowRejectModal(false);
                          setSelectedNegocio(null);
                          setRejectReason('');
                        } else {
                          showError('Error al Rechazar', 'Error al rechazar local: ' + (response.error || response.message));
                        }
                      } catch (err) {
                        showError('Error de Conexión', 'Error de conexión al rechazar local');
                      } finally {
                        setLoading(false);
                      }
                    },
                    'Sí, rechazar'
                  );
                }}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition-colors"
                disabled={loading || !rejectReason.trim()}
              >
                {loading ? 'Rechazando...' : 'Confirmar Rechazo'}
              </button>
            </div>
          </div>
        </div>
      )}

      {showPhotosModal && selectedNegocio && (
        <div className="locales-modal-overlay" style={{ zIndex: 9998 }}>
          <div className="locales-modal max-w-6xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="locales-modal-title">
                Documentos de {selectedNegocio.commercialName}
              </h2>
              <button
                onClick={() => {
                  setShowPhotosModal(false);
                  setSelectedNegocio(null);
                  setCurrentPhotos([]);
                  setPhotosError('');
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <span className="text-2xl font-bold">×</span>
              </button>
            </div>

            {loadingPhotos && (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                <span className="ml-2 text-gray-600">Cargando documentos...</span>
              </div>
            )}

            {photosError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                <span className="text-lg mr-2">⚠️</span>
                <span>{photosError}</span>
              </div>
            )}

            {!loadingPhotos && !photosError && currentPhotos.length === 0 && (
              <div className="text-center py-8">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No hay documentos disponibles</h3>
                <p className="text-gray-500">
                  Este negocio no tiene documentos o fotos cargadas en el sistema.
                </p>
              </div>
            )}

            {!loadingPhotos && currentPhotos.length > 0 && (
              <div>
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Documentos Disponibles ({currentPhotos.length})
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {currentPhotos.map((photo, index) => (
                    <div key={photo.id || index} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                      <div className="flex items-center mb-3">
                        <div className="p-2 bg-purple-100 rounded-lg mr-3">
                          <FileText className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">
                            {photo.photoType === 'SLIDE' ? 'Imagen del Negocio' : 
                             photo.fileType ? `${photo.fileType.toUpperCase()}` : 
                             `Documento ${index + 1}`}
                          </h4>
                          <p className="text-xs text-gray-500">
                            {photo.fileType || 'Tipo de archivo desconocido'}
                          </p>
                        </div>
                      </div>

                      {photo.url && (
                        <div className="aspect-video bg-gray-100 rounded-lg mb-3 overflow-hidden">
                          <img
                            src={photo.url}
                            alt={`Documento ${index + 1}`}
                            className="w-full h-full object-cover cursor-pointer hover:opacity-80 transition-opacity"
                            onClick={() => window.open(photo.url, '_blank')}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              const parent = target.parentElement;
                              if (parent) {
                                parent.innerHTML = `
                                  <div class="flex items-center justify-center h-full text-gray-400">
                                    <div class="text-center">
                                      <svg class="w-12 h-12 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd" />
                                      </svg>
                                      <p class="text-xs">Vista previa no disponible</p>
                                    </div>
                                  </div>
                                `;
                              }
                            }}
                          />
                        </div>
                      )}

                      <div className="flex gap-2">
                        <button
                          onClick={() => window.open(photo.url, '_blank')}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm flex items-center justify-center gap-2 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          Ver Imagen
                        </button>
                        <button
                          onClick={() => descargarImagen(photo.url, `documento_${selectedNegocio.commercialName}_${index + 1}.${photo.fileType || 'jpg'}`)}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm flex items-center justify-center gap-2 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          Descargar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end mt-6 pt-4 border-t">
              <button
                onClick={() => {
                  setShowPhotosModal(false);
                  setSelectedNegocio(null);
                  setCurrentPhotos([]);
                  setPhotosError('');
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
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

export default LocalesComerciales;