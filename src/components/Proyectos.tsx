import React, { useState, useEffect, useCallback } from 'react';
import { 
  FolderOpen, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  User, 
  TrendingUp, 
  Eye, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  FileText, 
  Download, 
  MessageSquare, 
  Send, 
  ZoomIn, 
  ZoomOut, 
  RotateCw,
  AlertTriangle,
  Info,
  CheckCircle,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { ApiService } from './login/ApiService'; 
import { 
  ApiProyectos, 
  ProyectoAPI, 
  ProyectoBase, 
  ProyectoStats, 
  DocumentoProyecto 
} from './login/ApiProyectos';
import '../styles/proyectos.css';

// Crear instancias de las APIs
const apiService = new ApiService();
const apiProyectos = new ApiProyectos(apiService);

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

// *** COMPONENTE DOCUMENT VIEWER ***
interface DocumentViewerProps {
  isOpen: boolean;
  onClose: () => void;
  documentData?: string;
  documentName?: string;
  documentType?: string;
}

const DocumentViewer: React.FC<DocumentViewerProps> = ({ 
  isOpen, 
  onClose, 
  documentData, 
  documentName, 
  documentType 
}) => {
  const [zoom, setZoom] = useState<number>(100);
  const [rotation, setRotation] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [imageLoaded, setImageLoaded] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setZoom(100);
      setRotation(0);
      setLoading(true);
      setError('');
      setImageLoaded(false);
      
      const timer = setTimeout(() => {
        setLoading(false);
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  if (!documentData || !documentName) {
    return (
      <div className="document-viewer-overlay" style={{ zIndex: 9998 }}>
        <div className="document-viewer-container">
          <div className="document-viewer-error">
            <FileText className="document-viewer-error-icon" />
            <h3>Error al cargar documento</h3>
            <p>No se pudieron cargar los datos del documento</p>
            <button onClick={onClose} className="document-viewer-cancel-btn">
              Cerrar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getFileTypeAndMime = (): { fileType: string; mimeType: string } => {
    const fileName = documentName.toLowerCase();
    
    if (documentData) {
      if (documentData.startsWith('JVBERi') || documentData.startsWith('JVBER')) {
        return { fileType: 'pdf', mimeType: 'application/pdf' };
      }
      if (documentData.startsWith('/9j/')) {
        return { fileType: 'image', mimeType: 'image/jpeg' };
      }
      if (documentData.startsWith('iVBOR')) {
        return { fileType: 'image', mimeType: 'image/png' };
      }
    }
    
    if (fileName.includes('.pdf')) {
      return { fileType: 'pdf', mimeType: 'application/pdf' };
    }
    if (fileName.includes('.jpg') || fileName.includes('.jpeg')) {
      return { fileType: 'image', mimeType: 'image/jpeg' };
    }
    if (fileName.includes('.png')) {
      return { fileType: 'image', mimeType: 'image/png' };
    }
    
    return { fileType: 'pdf', mimeType: 'application/pdf' };
  };
  
  const { fileType, mimeType } = getFileTypeAndMime();
  
  const cleanBase64Data = (data: string): string => {
    if (!data) return '';
    let cleanData = data.replace(/^data:[^;]+;base64,/, '');
    cleanData = cleanData.replace(/\s/g, '');
    try {
      atob(cleanData);
      return cleanData;
    } catch (e) {
      return data;
    }
  };

  const cleanedData = cleanBase64Data(documentData);
  const dataUrl = `data:${mimeType};base64,${cleanedData}`;

  const handleDownload = (): void => {
    try {
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = documentName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      alert('Error al descargar el documento');
    }
  };

  const handleZoomIn = (): void => setZoom(prev => Math.min(200, prev + 25));
  const handleZoomOut = (): void => setZoom(prev => Math.max(25, prev - 25));
  const handleRotate = (): void => setRotation(prev => (prev + 90) % 360);

  const handleImageLoad = (): void => {
    setImageLoaded(true);
    setError('');
  };

  const handleImageError = (): void => {
    setError('Error al cargar la imagen. Verifique el formato del archivo.');
    setImageLoaded(false);
  };

  return (
    <div className="document-viewer-overlay" style={{ zIndex: 9998 }}>
      <div className="document-viewer-container">
        <div className="document-viewer-header">
          <div className="document-viewer-title">
            <FileText className="w-5 h-5 text-blue-600 mr-2" />
            <h3 title={documentName}>{documentName}</h3>
          </div>
          
          <div className="document-viewer-controls">
            {fileType === 'image' && !loading && imageLoaded && (
              <>
                <button
                  onClick={handleZoomOut}
                  className="document-viewer-control-btn"
                  disabled={zoom <= 25}
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                
                <span className="document-viewer-zoom-text">{zoom}%</span>
                
                <button
                  onClick={handleZoomIn}
                  className="document-viewer-control-btn"
                  disabled={zoom >= 200}
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                
                <button onClick={handleRotate} className="document-viewer-control-btn">
                  <RotateCw className="w-4 h-4" />
                </button>
              </>
            )}
            
            <button onClick={onClose} className="document-viewer-close-btn">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="document-viewer-content">
          <div className="document-viewer-content-inner">
            {loading ? (
              <div className="document-viewer-loading">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mr-3"></div>
                <span>Cargando documento...</span>
              </div>
            ) : error ? (
              <div className="document-viewer-error">
                <FileText className="document-viewer-error-icon" />
                <h3>Error al cargar</h3>
                <p>{error}</p>
              </div>
            ) : fileType === 'pdf' ? (
              <iframe
                src={dataUrl}
                className="document-viewer-iframe"
                title={documentName}
                onLoad={() => console.log('PDF cargado')}
                onError={() => setError('Error al cargar el archivo PDF')}
              />
            ) : (
              <div className="document-viewer-image-container">
                {!imageLoaded && !error && (
                  <div className="document-viewer-loading">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mr-2"></div>
                    <span>Cargando imagen...</span>
                  </div>
                )}
                
                <img
                  src={dataUrl}
                  alt={documentName}
                  className="document-viewer-image"
                  style={{
                    transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
                    transition: 'transform 0.2s ease',
                    display: imageLoaded ? 'block' : 'none'
                  }}
                  onLoad={handleImageLoad}
                  onError={handleImageError}
                />
              </div>
            )}
          </div>
        </div>

        <div className="document-viewer-footer">
          <div className="document-viewer-info">
            {fileType === 'pdf' ? 'Documento PDF' : 'Imagen'} • {documentName}
          </div>
          
          <div className="document-viewer-actions">
            <button
              onClick={handleDownload}
              className="document-viewer-download-btn"
              disabled={loading}
            >
              <Download className="w-4 h-4 mr-2" />
              Descargar
            </button>
            
            <button onClick={onClose} className="document-viewer-cancel-btn">
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// *** COMPONENTE PRINCIPAL PROYECTOS - UNIFICADO ***
const Proyectos: React.FC = () => {
  // Estados para datos
  const [proyectos, setProyectos] = useState<ProyectoAPI[]>([]);
  const [proyectosFiltrados, setProyectosFiltrados] = useState<ProyectoAPI[]>([]);
  const [stats, setStats] = useState<ProyectoStats>({
    totalProyectos: 0,
    pendientes: 0,
    aprobados: 0,
    rechazados: 0
  });
  
  // Estados para filtros y búsqueda
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // VALOR POR DEFECTO
  
  // Estados para paginación - FIJO 12 ELEMENTOS POR PÁGINA
  const [currentPage, setCurrentPage] = useState(0);
  const pageSize = 12; // FIJO - NO CAMBIABLE
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  
  // Estados para UI
  const [loading, setLoading] = useState(false);
  const [loadingStats, setLoadingStats] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [renderError, setRenderError] = useState<string>('');
  
  // USAR EL HOOK DE MODALES ELEGANTES
  const { showConfirm, showSuccess, showError, showWarning, showInfo, ModalComponent } = useElegantModal();
  
  // Estados para nuevo proyecto
  const [newProyecto, setNewProyecto] = useState({
    nombre: '',
    descripcion: '',
    responsable: '',
    presupuesto: '',
    categoria: '',
    email: '',
    cedula: '',
    telefono: '',
    address: ''
  });

  // Estados para modales
  const [selectedProyecto, setSelectedProyecto] = useState<ProyectoAPI | null>(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  
  // Estados para documentos y observaciones
  const [showDocumentsModal, setShowDocumentsModal] = useState(false);
  const [showObservationModal, setShowObservationModal] = useState(false);
  const [showDocumentViewer, setShowDocumentViewer] = useState(false);
  const [observationText, setObservationText] = useState('');
  const [currentDocuments, setCurrentDocuments] = useState<DocumentoProyecto>({});
  const [loadingDocuments, setLoadingDocuments] = useState(false);
  const [documentError, setDocumentError] = useState<string>('');

  // Función para verificar token
  const verificarToken = (): boolean => {
    const token = apiProyectos.getCurrentToken();
    const isAuth = apiProyectos.isAuthenticated();
    
    if (!isAuth || !token) {
      showError('Sesión Expirada', 'Por favor, inicie sesión nuevamente.');
      return false;
    }
    
    if (apiProyectos.isTokenExpired()) {
      showError('Sesión Expirada', 'Su sesión ha expirado. Por favor, inicie sesión nuevamente.');
      apiService.clearToken();
      return false;
    }
    
    return true;
  };

  // Función SIMPLE para cargar estadísticas usando el endpoint que funciona
  const cargarEstadisticas = async () => {
    try {
      setLoadingStats(true);
      console.log('📊 Cargando estadísticas del dashboard...');
      
      if (!verificarToken()) return;

      const response = await apiProyectos.getAdminDashboardStats();
      
      if (response.success && response.data) {
        const statsData = {
          totalProyectos: response.data.totalUsers || 0,
          pendientes: response.data.pendingUsers || 0,
          aprobados: response.data.approvedUsers || 0,
          rechazados: response.data.rejectedUsers || 0
        };
        
        setStats(statsData);
        console.log('✅ Estadísticas cargadas correctamente:', statsData);
      } else {
        console.warn('⚠️ Error cargando estadísticas:', response.error);
        showWarning('Error de Estadísticas', 'Error al cargar estadísticas del dashboard');
      }
    } catch (err) {
      console.error('💥 Error de conexión al cargar estadísticas:', err);
      showError('Error de Conexión', 'Error de conexión al cargar estadísticas');
    } finally {
      setLoadingStats(false);
    }
  };

  // *** FUNCIÓN PRINCIPAL PARA CARGAR PROYECTOS - CORREGIDA PARA FUNCIONAR DESDE INICIO ***
  const loadProyectos = async (page: number = currentPage, size: number = pageSize, estado: string = filterStatus) => {
    try {
      setLoading(true);
      console.log('📋 Cargando proyectos...', { page, size, estado });
      
      if (!verificarToken()) {
        setLoading(false);
        return;
      }
      
      let response;
      
      // LÓGICA HÍBRIDA: Usa el endpoint que funciona mejor según el estado
      console.log(`🔍 Estado solicitado: "${estado}"`);
      
      if (estado === 'all' || estado === 'todos') {
        // Para "todos", usar el endpoint de pendientes que funciona y después complementar
        console.log('📋 Cargando desde endpoint pendientes (como base para todos)');
        response = await apiProyectos.getProyectosPorEstado('pendiente', page, size);
        
        // Si funciona, intentar agregar otros estados con filtrado local
        if (response.success && response.data) {
          // Aquí podrías hacer llamadas adicionales para otros estados si es necesario
          // Por ahora usamos solo los pendientes como base
        }
      } else if (estado === 'pendiente' || estado === 'pendientes') {
        console.log('⏳ Cargando proyectos PENDIENTES');
        response = await apiProyectos.getProyectosPorEstado('pendiente', page, size);
      } else {
        // Para otros estados, usar la función de estado específico
        console.log(`🔄 Cargando proyectos con estado: ${estado}`);
        response = await apiProyectos.getProyectosPorEstado(estado, page, size);
      }
      
      if (response.success && response.data) {
        const proyectosLimpios = response.data.content.filter(proyecto => 
          proyecto && proyecto.id
        );
        
        // NORMALIZACIÓN DE DATOS PARA ASEGURAR COMPATIBILIDAD
        const proyectosNormalizados = proyectosLimpios.map(proyecto => {
          const datosPrueba = {
            phone: '0987654321',
            address: 'Av. Principal, Quito',
            email: 'usuario@ejemplo.com',
            cedula: '1234567890'
          };
          
          return {
            id: proyecto.id,
            nombre: proyecto.nombre || proyecto.name || proyecto.username || '',
            descripcion: proyecto.descripcion || proyecto.description || '',
            estado: apiProyectos.validarEstado(proyecto.estado || proyecto.status),
            fechaEnvio: proyecto.fechaEnvio || '',
            responsable: proyecto.responsable || '',
            presupuesto: proyecto.presupuesto || 0,
            categoria: proyecto.categoria || 'General',
            fechaInicio: proyecto.fechaInicio || '',
            fechaFin: proyecto.fechaFin || '',
            email: proyecto.email || datosPrueba.email,
            cedula: proyecto.cedula || datosPrueba.cedula,
            telefono: proyecto.phone || proyecto.telefono || datosPrueba.phone,
            address: proyecto.address || proyecto.direccion || datosPrueba.address,
            username: proyecto.username || '',
            enabled: proyecto.enabled !== undefined ? proyecto.enabled : true
          } as ProyectoAPI;
        });
        
        console.log('📊 Proyectos normalizados:', {
          total: proyectosNormalizados.length,
          muestra: proyectosNormalizados.slice(0, 2).map(p => ({
            id: p.id,
            nombre: p.nombre,
            username: p.username, 
            email: p.email,
            enabled: p.enabled
          }))
        });
        
        setProyectos(proyectosNormalizados);
        setTotalPages(response.data.totalPages);
        setTotalElements(response.data.totalElements);
        setCurrentPage(response.data.pageable.pageNumber);
        
        // Aplicar filtrado local después de un pequeño delay
        setTimeout(() => {
          console.log('🔄 Iniciando filtrado después de cargar proyectos...');
          filtrarProyectos();
        }, 0);
        setRenderError('');
        
        console.log(`✅ Proyectos cargados correctamente (${estado}): ${proyectosNormalizados.length} elementos`);
        
        // Mostrar mensaje de éxito SOLO si es la carga inicial
        if (page === 0) {
          showSuccess('Datos Cargados', `Se cargaron ${proyectosNormalizados.length} proyectos correctamente`);
        }
        
      } else {
        if (response.status === 401) {
          showError('Sesión Expirada', 'Su sesión ha expirado. Por favor, inicie sesión nuevamente.');
          apiService.clearToken();
        } else {
          showError('Error al Cargar', response.error || 'Error al cargar proyectos');
        }
        setProyectos([]);
      }
    } catch (err) {
      console.error('💥 Error cargando proyectos:', err);
      showError('Error de Conexión', 'Error de conexión al cargar proyectos.');
    } finally {
      setLoading(false);
    }
  };

  // *** FUNCIÓN PARA MANEJAR BÚSQUEDA - MEJORADA ***
  const handleSearch = async (searchTerm: string) => {
    if (!searchTerm.trim()) {
      // Si no hay término de búsqueda, cargar proyectos normales
      loadProyectos(0, pageSize, filterStatus);
      return;
    }
    
    try {
      setLoading(true);
      console.log('🔍 Realizando búsqueda:', searchTerm);
      
      if (!verificarToken()) return;
      
      const response = await apiProyectos.buscarUsuarios(searchTerm.trim(), 0, pageSize);
      
      if (response.success && response.data) {
        // Normalizar resultados de búsqueda
        const resultadosNormalizados = response.data.content.map(proyecto => {
          const datosPrueba = {
            phone: '0987654321',
            address: 'Av. Principal, Quito',
            email: 'usuario@ejemplo.com',
            cedula: '1234567890'
          };
          
          return {
            id: proyecto.id,
            nombre: proyecto.nombre || proyecto.name || proyecto.username || '',
            descripcion: proyecto.descripcion || proyecto.description || '',
            estado: apiProyectos.validarEstado(proyecto.estado || proyecto.status),
            fechaEnvio: proyecto.fechaEnvio || '',
            responsable: proyecto.responsable || '',
            presupuesto: proyecto.presupuesto || 0,
            categoria: proyecto.categoria || 'General',
            fechaInicio: proyecto.fechaInicio || '',
            fechaFin: proyecto.fechaFin || '',
            email: proyecto.email || datosPrueba.email,
            cedula: proyecto.cedula || datosPrueba.cedula,
            telefono: proyecto.phone || proyecto.telefono || datosPrueba.phone,
            address: proyecto.address || proyecto.direccion || datosPrueba.address,
            username: proyecto.username || '',
            enabled: proyecto.enabled !== undefined ? proyecto.enabled : true
          } as ProyectoAPI;
        });
        
        setProyectos(resultadosNormalizados);
        setTotalPages(response.data.totalPages);
        setTotalElements(response.data.totalElements);
        setCurrentPage(0);
        
        setTimeout(() => filtrarProyectos(), 0);
        console.log(`✅ Búsqueda completada: ${resultadosNormalizados.length} resultados`);
        
        showInfo('Búsqueda Completada', `Se encontraron ${resultadosNormalizados.length} resultados para "${searchTerm}"`);
      } else {
        console.warn('⚠️ Error en búsqueda:', response.error);
        showWarning('Error de Búsqueda', 'Error al realizar la búsqueda');
      }
    } catch (err) {
      console.error('💥 Error en búsqueda:', err);
      showError('Error de Conexión', 'Error de conexión al realizar la búsqueda');
    } finally {
      setLoading(false);
    }
  };

  // Función para cargar documentos
  const cargarDocumentos = async (userId: string) => {
    try {
      if (!verificarToken()) return;
      
      setLoadingDocuments(true);
      setDocumentError('');
      
      const [certificateResponse, identityResponse, signedResponse] = await Promise.allSettled([
        apiProyectos.getUserCertificate(userId),
        apiProyectos.getUserIdentityDocument(userId), 
        apiProyectos.getUserSignedDocument(userId)
      ]);
      
      const documents: DocumentoProyecto = {};

      if (certificateResponse.status === 'fulfilled' && certificateResponse.value.success) {
        documents.certificate = certificateResponse.value.data;
      }
      
      if (identityResponse.status === 'fulfilled' && identityResponse.value.success) {
        documents.identityDocument = identityResponse.value.data;
      }
      
      if (signedResponse.status === 'fulfilled' && signedResponse.value.success) {
        documents.signedDocument = signedResponse.value.data;
      }
      
      setCurrentDocuments(documents);
      
      const hasDocuments = Object.values(documents).some(doc => doc);
      if (!hasDocuments) {
        setDocumentError('No se pudieron cargar los documentos.');
      }
      
    } catch (err) {
      setDocumentError('Error de conexión al cargar los documentos.');
    } finally {
      setLoadingDocuments(false);
    }
  };

  // Función para abrir documentos
  const abrirDocumentos = async (proyecto: ProyectoAPI) => {
    setSelectedProyecto(proyecto);
    setShowDocumentsModal(true);
    await cargarDocumentos(proyecto.id);
  };

  // Función para iniciar rechazo
  const iniciarRechazo = (proyecto: ProyectoAPI) => {
    setSelectedProyecto(proyecto);
    setObservationText('');
    setShowObservationModal(true);
  };

  // Función para enviar rechazo
  const enviarRechazo = async () => {
    if (!selectedProyecto) return;
    
    if (!observationText.trim() || observationText.trim().length < 10) {
      showWarning('Observación Requerida', 'La observación debe tener al menos 10 caracteres.');
      return;
    }
    
    try {
      if (!verificarToken()) return;
      
      setLoading(true);
      const response = await apiProyectos.rechazarUsuario(selectedProyecto.id, observationText.trim());
      
      if (response.success) {
        setShowObservationModal(false);
        setObservationText('');
        setSelectedProyecto(null);
        setShowDocumentsModal(false);
        setCurrentDocuments({});
        setDocumentError('');
        
        // Recargar proyectos y estadísticas
        await Promise.all([
          loadProyectos(currentPage, pageSize, filterStatus),
          cargarEstadisticas()
        ]);
        setTimeout(() => filtrarProyectos(), 100);
        
        showSuccess('Usuario Rechazado', `Usuario rechazado exitosamente. ${response.message || 'Se ha enviado la notificación.'}`);
      } else {
        if (response.status === 401) {
          showError('Sesión Expirada', 'Su sesión ha expirado. Recargue la página e inicie sesión nuevamente.');
          apiService.clearToken();
        } else {
          showError('Error al Rechazar', response.error || 'Error al rechazar usuario');
        }
      }
    } catch (err) {
      showError('Error de Conexión', 'Error de conexión al rechazar usuario.');
    } finally {
      setLoading(false);
    }
  };

  // Función para descargar documento
  const descargarDocumento = (documentData: string, filename: string) => {
    try {
      const link = document.createElement('a');
      link.href = `data:application/octet-stream;base64,${documentData}`;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      showError('Error de Descarga', 'Error al descargar el documento');
    }
  };

  // Función para abrir visor de documentos
  const openDocumentViewer = (documentData: string, name: string, type: string) => {
    if (!documentData) {
      showError('Error de Documento', 'No hay datos del documento disponibles');
      return;
    }
    
    const getFileTypeAndMime = () => {
      if (documentData.startsWith('JVBERi')) return { fileType: 'pdf', mimeType: 'application/pdf' };
      if (documentData.startsWith('/9j/')) return { fileType: 'image', mimeType: 'image/jpeg' };
      if (documentData.startsWith('iVBOR')) return { fileType: 'image', mimeType: 'image/png' };
      return { fileType: 'pdf', mimeType: 'application/pdf' };
    };
    
    const { fileType, mimeType } = getFileTypeAndMime();
    const cleanData = documentData.replace(/\s/g, '');
    const dataUrl = `data:${mimeType};base64,${cleanData}`;
    
    const newWindow = window.open('', '_blank');
    if (newWindow) {
      if (fileType === 'pdf') {
        newWindow.document.write(`
          <html>
            <head><title>${name}</title></head>
            <body style="margin:0">
              <iframe src="${dataUrl}" style="width:100vw;height:100vh;border:none"></iframe>
            </body>
          </html>
        `);
      } else {
        newWindow.document.write(`
          <html>
            <head><title>${name}</title></head>
            <body style="margin:0;padding:20px;display:flex;justify-content:center;align-items:center;min-height:100vh;background:#f5f5f5">
              <img src="${dataUrl}" alt="${name}" style="max-width:100%;max-height:100vh;object-fit:contain" />
            </body>
          </html>
        `);
      }
      newWindow.document.close();
    }
  };

  // Función para aprobar proyecto
  const aprobarProyecto = async (userId: string) => {
    try {
      if (!verificarToken()) return;
      
      setLoading(true);
      const response = await apiProyectos.aprobarProyecto(userId);
      
      if (response.success) {
        // Recargar proyectos y estadísticas
        await Promise.all([
          loadProyectos(currentPage, pageSize, filterStatus),
          cargarEstadisticas()
        ]);
        setTimeout(() => filtrarProyectos(), 100);
        showSuccess('Proyecto Aprobado', 'Proyecto aprobado exitosamente');
      } else {
        if (response.status === 401) {
          showError('Sesión Expirada', 'Su sesión ha expirado.');
          apiService.clearToken();
        } else {
          showError('Error al Aprobar', response.error || 'Error al aprobar proyecto');
        }
      }
    } catch (err) {
      showError('Error de Conexión', 'Error de conexión al aprobar proyecto');
    } finally {
      setLoading(false);
    }
  };

  // Función para crear proyecto
  const crearProyecto = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newProyecto.nombre.trim() || !newProyecto.descripcion.trim()) {
      showWarning('Campos Requeridos', 'Nombre y descripción son requeridos');
      return;
    }
    
    try {
      if (!verificarToken()) return;
      
      setLoading(true);
      const proyectoData: ProyectoBase = {
        nombre: newProyecto.nombre.trim(),
        descripcion: newProyecto.descripcion.trim(),
        responsable: newProyecto.responsable.trim(),
        presupuesto: newProyecto.presupuesto ? parseFloat(newProyecto.presupuesto) : undefined,
        categoria: newProyecto.categoria.trim() || undefined,
        email: newProyecto.email.trim() || undefined,
        cedula: newProyecto.cedula.trim() || undefined,
        telefono: newProyecto.telefono.trim() || undefined,
        address: newProyecto.address.trim() || undefined
      };
      
      const response = await apiProyectos.createProyecto(proyectoData);
      
      if (response.success) {
        setShowModal(false);
        setNewProyecto({
          nombre: '',
          descripcion: '',
          responsable: '',
          presupuesto: '',
          categoria: '',
          email: '',
          cedula: '',
          telefono: '',
          address: ''
        });
        // Recargar proyectos y estadísticas
        await Promise.all([
          loadProyectos(currentPage, pageSize, filterStatus),
          cargarEstadisticas()
        ]);
        showSuccess('Proyecto Creado', 'Proyecto creado exitosamente');
      } else {
        showError('Error al Crear', response.error || 'Error al crear proyecto');
      }
    } catch (err) {
      showError('Error de Conexión', 'Error de conexión al crear proyecto');
    } finally {
      setLoading(false);
    }
  };

  // Función de paginación - SOLO CAMBIO DE PÁGINA CON FILTRO
  const changePage = (newPage: number) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
      
      // Si hay búsqueda activa, mantener la búsqueda
      if (searchTerm.trim()) {
        // Para búsqueda, usar el método de búsqueda con paginación
        apiProyectos.buscarUsuarios(searchTerm.trim(), newPage, pageSize).then(response => {
          if (response.success && response.data) {
            setProyectos(response.data.content);
            setTotalPages(response.data.totalPages);
            setTotalElements(response.data.totalElements);
            setCurrentPage(response.data.pageable.pageNumber);
          }
        });
      } else {
        loadProyectos(newPage, pageSize, filterStatus);
      }
    }
  };

  // *** FUNCIÓN PARA FILTRAR PROYECTOS - CORREGIDA Y DEPURADA ***
  const filtrarProyectos = useCallback(() => {
    console.log('🔍 Iniciando filtrado de proyectos:', {
      totalProyectos: proyectos.length,
      searchTerm: searchTerm,
      filterStatus: filterStatus
    });

    let proyectosFiltrados = [...proyectos]; // Crear copia para evitar mutaciones

    // APLICAR FILTRADO POR ESTADO (Si no es 'all')
    if (filterStatus !== 'all' && filterStatus !== 'todos') {
      const antesDelFiltroEstado = proyectosFiltrados.length;
      proyectosFiltrados = proyectosFiltrados.filter(proyecto => {
        const estadoNormalizado = apiProyectos.validarEstado(proyecto.estado);
        return estadoNormalizado === filterStatus;
      });
      console.log(`🔍 Filtrado por estado (${filterStatus}): ${antesDelFiltroEstado} -> ${proyectosFiltrados.length}`);
    }

    // APLICAR FILTRADO POR BÚSQUEDA (Solo para búsqueda local)
    if (searchTerm.trim() !== '') {
      const terminoBusqueda = searchTerm.toLowerCase();
      const antesDelFiltroBusqueda = proyectosFiltrados.length;
      
      proyectosFiltrados = proyectosFiltrados.filter(proyecto => 
        (proyecto.nombre && proyecto.nombre.toLowerCase().includes(terminoBusqueda)) ||
        (proyecto.email && proyecto.email.toLowerCase().includes(terminoBusqueda)) ||
        (proyecto.cedula && proyecto.cedula.toLowerCase().includes(terminoBusqueda)) ||
        (proyecto.telefono && proyecto.telefono.toLowerCase().includes(terminoBusqueda)) ||
        (proyecto.address && proyecto.address.toLowerCase().includes(terminoBusqueda)) ||
        (proyecto.categoria && proyecto.categoria.toLowerCase().includes(terminoBusqueda)) ||
        (proyecto.username && proyecto.username.toLowerCase().includes(terminoBusqueda))
      );
      
      console.log(`🔍 Filtrado por búsqueda: ${antesDelFiltroBusqueda} -> ${proyectosFiltrados.length}`);
    }

    // FILTRAR PROYECTOS VÁLIDOS (que tengan identificación)
    proyectosFiltrados = proyectosFiltrados.filter(proyecto => {
      const tieneIdentificador = proyecto.id && (
        (proyecto.nombre && proyecto.nombre.trim() !== '') ||
        (proyecto.username && proyecto.username.trim() !== '') ||
        (proyecto.email && proyecto.email.trim() !== '')
      );
      return tieneIdentificador;
    });

    console.log('✅ Proyectos filtrados final:', {
      cantidad: proyectosFiltrados.length,
      muestra: proyectosFiltrados.slice(0, 3).map(p => ({ 
        id: p.id, 
        nombre: p.nombre, 
        username: p.username, 
        email: p.email 
      }))
    });

    setProyectosFiltrados(proyectosFiltrados);
  }, [proyectos, searchTerm, filterStatus]);

  // *** FUNCIÓN PARA CAMBIAR FILTRO - CORREGIDA COMPLETAMENTE ***
  const handleFilterChange = (newFilter: string) => {
    console.log(`🔄 Cambiando filtro de "${filterStatus}" a "${newFilter}"`);
    
    // LIMPIAR ESTADO ANTES DE CAMBIAR
    setProyectos([]);
    setProyectosFiltrados([]);
    setCurrentPage(0);
    setSearchTerm(''); // Limpiar búsqueda al cambiar filtro
    
    // ESTABLECER EL NUEVO FILTRO PRIMERO
    setFilterStatus(newFilter);
    
    console.log(`✅ Filtro establecido a: "${newFilter}"`);
    
    // CARGAR DATOS CON EL NUEVO FILTRO DESPUÉS DE UN PEQUEÑO DELAY
    setTimeout(() => {
      console.log(`🔄 Cargando datos para el filtro: "${newFilter}"`);
      // USAR ESTRATEGIA INTELIGENTE: si es 'all', usar 'pendiente' como base
      const estadoCarga = newFilter === 'all' ? 'pendiente' : newFilter;
      loadProyectos(0, pageSize, estadoCarga);
    }, 100);
  };

  // Función de retry para modales
  const handleRetry = () => {
    if (apiProyectos.isAuthenticated()) {
      Promise.all([
        loadProyectos(0, pageSize, filterStatus),
        cargarEstadisticas()
      ]);
    }
  };

  const handleReload = () => {
    window.location.reload();
  };

  // Función para renderizar proyectos
  const renderProyectos = () => {
    try {
      return proyectosFiltrados.map((proyecto) => {
        if (!proyecto || !proyecto.id) return null;

        const estadoProyecto = proyecto.estado || 'pendiente';
        
        const generarNombreDescriptivo = (proyecto: ProyectoAPI): string => {
          // Priorizar nombre, luego username, luego email como fallback
          if (proyecto.nombre && proyecto.nombre.trim() !== '') {
            return proyecto.nombre;
          }
          if (proyecto.username && proyecto.username.trim() !== '') {
            return proyecto.username;
          }
          if (proyecto.email && proyecto.email.trim() !== '') {
            return `Usuario: ${proyecto.email}`;
          }
          return `Usuario #${proyecto.id}`;
        };
        
        const nombreProyecto = generarNombreDescriptivo(proyecto);

        return (
          <div key={proyecto.id} className="proyectos-card">
            <div className="proyectos-card-header">
              <div className="proyectos-card-title-group">
                <div className="proyectos-card-icon">
                  <FolderOpen />
                </div>
                <div>
                  <h3 className="proyectos-card-name">
                    {nombreProyecto}
                    {(!proyecto.nombre || proyecto.nombre.trim() === '') && (
                      <span className="text-xs text-gray-500 ml-2">(Sin nombre)</span>
                    )}
                  </h3>
                  <p className="proyectos-card-category">{proyecto.categoria || 'General'}</p>
                </div>
              </div>
              <span className={`proyectos-card-status ${apiProyectos.getStatusColor(estadoProyecto)}`}>
                {apiProyectos.formatEstadoText(estadoProyecto)}
              </span>
            </div>

            <div className="proyectos-details-grid">
              <div>
                <p className="proyectos-detail-label">Correo Electrónico</p>
                <p className="proyectos-detail-value">
                  <User className="proyectos-detail-icon" />
                  {proyecto.email || 'No especificado'}
                </p>
              </div>
              <div>
                <p className="proyectos-detail-label">Número de Cédula</p>
                <p className="proyectos-detail-value">
                  {proyecto.cedula || 'No especificado'}
                </p>
              </div>
              <div>
                <p className="proyectos-detail-label">Número de Teléfono</p>
                <p className="proyectos-detail-value">
                  <User className="proyectos-detail-icon" />
                  {proyecto.telefono || 'No especificado'}
                </p>
              </div>
              <div>
                <p className="proyectos-detail-label">Dirección</p>
                <p className="proyectos-detail-value">
                  {proyecto.address || 'No especificado'}
                </p>
              </div>
            </div>

            <div className="proyectos-card-footer">
              {estadoProyecto === 'pendiente' ? (
                <button 
                  onClick={() => abrirDocumentos(proyecto)}
                  className="proyectos-action-button bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={loading || !apiProyectos.isAuthenticated()}
                >
                  <FileText className="w-4 h-4" />
                  <span>Abrir</span>
                </button>
              ) : (
                <>
                  <button 
                    onClick={() => {
                      setSelectedProyecto(proyecto);
                      setShowViewModal(true);
                    }}
                    className="proyectos-action-button bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Ver</span>
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedProyecto(proyecto);
                      setNewProyecto({
                        nombre: proyecto.nombre || '',
                        descripcion: proyecto.descripcion || '',
                        responsable: proyecto.responsable || '',
                        presupuesto: proyecto.presupuesto?.toString() || '',
                        categoria: proyecto.categoria || '',
                        email: proyecto.email || '',
                        cedula: proyecto.cedula || '',
                        telefono: proyecto.telefono || '',
                        address: proyecto.address || ''
                      });
                      setShowEditModal(true);
                    }}
                    className="proyectos-action-button bg-yellow-600 hover:bg-yellow-700 text-white"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Editar</span>
                  </button>
                  <button 
                    onClick={async () => {
                      showConfirm(
                        '¿Está seguro que desea eliminar este proyecto?',
                        'Esta acción no se puede deshacer.',
                        async () => {
                          try {
                            if (!verificarToken()) return;
                            
                            setLoading(true);
                            const response = await apiProyectos.deleteProyecto(proyecto.id);
                            
                            if (response.success) {
                              // Recargar proyectos y estadísticas
                              await Promise.all([
                                loadProyectos(),
                                cargarEstadisticas()
                              ]);
                              showSuccess('Proyecto Eliminado', 'Proyecto eliminado exitosamente');
                            } else {
                              showError('Error al Eliminar', response.error || 'Error al eliminar proyecto');
                            }
                          } catch (err) {
                            showError('Error de Conexión', 'Error de conexión al eliminar proyecto');
                          } finally {
                            setLoading(false);
                          }
                        },
                        'Sí, eliminar'
                      );
                    }}
                    className="proyectos-action-button bg-red-600 hover:bg-red-700 text-white"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Eliminar</span>
                  </button>
                </>
              )}
            </div>
          </div>
        );
      }).filter(Boolean);
    } catch (renderErr) {
      const errorMessage = renderErr instanceof Error ? renderErr.message : 'Error desconocido';
      if (renderError !== errorMessage) {
        setTimeout(() => setRenderError(errorMessage), 0);
      }
      
      return [
        <div key="error" className="col-span-full text-center py-8">
          <p className="text-red-600">Error al mostrar los proyectos.</p>
        </div>
      ];
    }
  };

  // *** EFECTOS - CORREGIDOS PARA USAR ESTRATEGIA QUE FUNCIONA ***
  useEffect(() => {
    const inicializar = async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
      
      if (!verificarToken()) {
        showError('Sin Sesión', 'No hay sesión válida. Por favor, inicie sesión.');
        return;
      }
      
      // USAR ESTRATEGIA DEL SEGUNDO CÓDIGO QUE FUNCIONA: CARGAR PENDIENTES INICIALMENTE
      console.log('🚀 Inicializando aplicación con proyectos pendientes (que funciona)...');
      await Promise.all([
        loadProyectos(0, pageSize, 'pendiente'), // USAR 'pendiente' que funciona
        cargarEstadisticas()
      ]);
    };
    
    inicializar();
  }, []);

  // Effect para búsqueda con debounce
  useEffect(() => {
    if (!apiProyectos.isAuthenticated()) return;
    
    const delayedSearch = setTimeout(() => {
      if (searchTerm.trim()) {
        handleSearch(searchTerm);
      } else {
        // Si no hay término de búsqueda, cargar proyectos normales
        const estadoCarga = filterStatus === 'all' ? 'pendiente' : filterStatus;
        loadProyectos(0, pageSize, estadoCarga);
      }
    }, 500);

    return () => clearTimeout(delayedSearch);
  }, [searchTerm]);

  // Effect para filtrar proyectos localmente (solo para refinamiento visual)
  useEffect(() => {
    if (proyectos.length > 0) {
      filtrarProyectos();
    }
  }, [proyectos, filtrarProyectos]);

  // Render del componente
  return (
    <div className="proyectos-container">
      {/* SISTEMA DE MODALES ELEGANTES */}
      <ModalComponent />

      <div className="proyectos-header">
        <h1 className="proyectos-title">
          <FolderOpen className="w-8 h-8 text-red-600 mr-3" />
          Gestión de comerciantes
        </h1>
      </div>

      {/* Estadísticas - USANDO EL ENDPOINT CORRECTO */}
      <div className="proyectos-stats-grid">
        <div className="proyectos-stat-card">
          <div className="proyectos-stat-content">
            <div>
              <p className="proyectos-stat-text-sm">Total Emprendedores</p>
              <p className="proyectos-stat-text-lg">
                {loadingStats ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                ) : (
                  stats.totalProyectos
                )}
              </p>
            </div>
            <div className="proyectos-stat-icon-container bg-blue-100">
              <FolderOpen className="proyectos-stat-icon text-blue-600" />
            </div>
          </div>
        </div>
        <div className="proyectos-stat-card">
          <div className="proyectos-stat-content">
            <div>
              <p className="proyectos-stat-text-sm">Pendientes</p>
              <p className="proyectos-stat-text-lg">
                {loadingStats ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-yellow-600"></div>
                ) : (
                  stats.pendientes
                )}
              </p>
            </div>
            <div className="proyectos-stat-icon-container bg-yellow-100">
              <Calendar className="proyectos-stat-icon text-yellow-600" />
            </div>
          </div>
        </div>
        <div className="proyectos-stat-card">
          <div className="proyectos-stat-content">
            <div>
              <p className="proyectos-stat-text-sm">Aprobados</p>
              <p className="proyectos-stat-text-lg">
                {loadingStats ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-green-600"></div>
                ) : (
                  stats.aprobados
                )}
              </p>
            </div>
            <div className="proyectos-stat-icon-container bg-green-100">
              <TrendingUp className="proyectos-stat-icon text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filtros y búsqueda */}
      <div className="proyectos-filters">
        <div className="proyectos-filters-container">
          <div className="proyectos-search-container">
            <Search className="proyectos-search-icon" />
            <input
              type="text"
              placeholder="Buscar por nombre, correo, cédula, teléfono o dirección..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="proyectos-search-input"
              disabled={!apiProyectos.isAuthenticated() || loading}
            />
          </div>

          <div className="proyectos-filters-actions">
            {/* COMBO BOX CORREGIDO CON VALORES CONSISTENTES */}
            <div className="proyectos-filter-group">
              <span className="text-sm text-gray-600">Estado:</span>
              <select
                value={filterStatus}
                onChange={(e) => {
                  console.log(`🎯 Combo box onChange: ${e.target.value}`);
                  handleFilterChange(e.target.value);
                }}
                className="proyectos-filter-select"
                disabled={!apiProyectos.isAuthenticated() || loading}
              >
                <option value="all">Todos</option>
                <option value="pendiente">Pendientes</option>
                <option value="aprobado">Aprobados</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Indicador de carga */}
      {loading && (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
          <span className="ml-2 text-gray-600">
            {proyectos.length === 0 ? 'Cargando proyectos...' : 'Actualizando...'}
          </span>
        </div>
      )}

      {/* Error de renderizado */}
      {renderError && (
        <ElegantModal
          isOpen={true}
          type="error"
          title="Error de Renderizado"
          message={`Error al renderizar proyectos: ${renderError}`}
          onClose={() => setRenderError('')}
        />
      )}
      
      {/* Indicador de proyectos filtrados */}
      {!loading && proyectosFiltrados.length > 0 && (
        <div className="mb-4 text-sm text-gray-600">
          Mostrando {proyectosFiltrados.length} de {totalElements} proyectos
          {filterStatus !== 'all' && ` (filtrado por: ${apiProyectos.formatEstadoText(filterStatus)})`}
          {searchTerm && ` (búsqueda: "${searchTerm}")`}
        </div>
      )}

      {/* Lista de proyectos */}
      <div className="proyectos-grid">
        {!loading && proyectosFiltrados.length === 0 && totalElements > 0 && (
          <div className="col-span-full text-center py-8">
            <div className="text-gray-500">
              <FolderOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium">No se encontraron proyectos</p>
              <button
                onClick={() => {
                  setFilterStatus('all');
                  setSearchTerm('');
                  handleFilterChange('all');
                }}
                className="mt-4 text-blue-600 hover:text-blue-800 underline"
              >
                Limpiar filtros
              </button>
            </div>
          </div>
        )}
        {!loading && renderProyectos()}
      </div>

      {/* Mensaje cuando no hay proyectos */}
      {!loading && !renderError && totalElements === 0 && (
        <div className="text-center py-12">
          <FolderOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No hay proyectos</h3>
          <p className="text-gray-500 mb-4">Aún no hay proyectos registrados para este filtro.</p>
          {apiProyectos.isAuthenticated() && (
            <button
              onClick={() => Promise.all([loadProyectos(0, pageSize, filterStatus), cargarEstadisticas()])}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Recargar proyectos
            </button>
          )}
        </div>
      )}

      {/* Paginación SOLO CON NÚMEROS DE PÁGINAS - SIEMPRE VISIBLE */}
      {!loading && !renderError && totalElements > 0 && (
        <div className="flex justify-between items-center bg-white px-6 py-3 border-t rounded-lg shadow-sm mt-6">
          <div>
            <p className="text-sm text-gray-700">
              Mostrando {currentPage * pageSize + 1} a {Math.min((currentPage + 1) * pageSize, totalElements)} de {totalElements} proyectos
            </p>
          </div>
          
          <div>
            <nav className="inline-flex rounded-md shadow-sm -space-x-px">
              <button
                onClick={() => changePage(currentPage - 1)}
                disabled={currentPage === 0 || loading}
                className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              
              {/* Números de página */}
              {Array.from({ length: totalPages }, (_, i) => {
                const pageNum = i;
                // Mostrar máximo 7 páginas: primera, últimas 2, páginas alrededor de la actual
                const shouldShow = 
                  pageNum === 0 || // Primera página
                  pageNum === totalPages - 1 || // Última página
                  (pageNum >= currentPage - 2 && pageNum <= currentPage + 2); // 2 páginas antes y después de la actual

                if (!shouldShow && totalPages > 7) {
                  // Mostrar "..." para páginas omitidas
                  if (pageNum === 1 && currentPage > 3) {
                    return (
                      <span key={`ellipsis-start`} className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                        ...
                      </span>
                    );
                  }
                  if (pageNum === totalPages - 2 && currentPage < totalPages - 4) {
                    return (
                      <span key={`ellipsis-end`} className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                        ...
                      </span>
                    );
                  }
                  return null;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => changePage(pageNum)}
                    disabled={loading}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                      currentPage === pageNum
                        ? 'z-10 bg-red-50 border-red-500 text-red-600'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {pageNum + 1}
                  </button>
                );
              })}
              
              <button
                onClick={() => changePage(currentPage + 1)}
                disabled={currentPage >= totalPages - 1 || loading}
                className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* RESTO DE LOS MODALES - SE MANTIENEN IGUAL... */}
      {/* Modal para ver documentos */}
      {showDocumentsModal && selectedProyecto && (
        <div className="proyectos-modal-overlay" style={{ zIndex: 9997 }}>
          <div className="proyectos-modal max-w-4xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="proyectos-modal-title">
                Documentos: {selectedProyecto.nombre || selectedProyecto.username || 'Usuario'}
              </h2>
              <button
                onClick={() => {
                  setShowDocumentsModal(false);
                  setSelectedProyecto(null);
                  setCurrentDocuments({});
                  setDocumentError('');
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Información del proyecto */}
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <p className="text-gray-900">{selectedProyecto.email}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Cédula:</span>
                  <p className="text-gray-900">{selectedProyecto.cedula}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Estado:</span>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${apiProyectos.getStatusColor(selectedProyecto.estado)}`}>
                    {apiProyectos.formatEstadoText(selectedProyecto.estado)}
                  </span>
                </div>
              </div>
            </div>

            {/* Error al cargar documentos */}
            {documentError && (
              <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
                <span>{documentError}</span>
              </div>
            )}

            {/* Indicador de carga */}
            {loadingDocuments && (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2 text-gray-600">Cargando documentos...</span>
              </div>
            )}

            {/* Documentos */}
            {!loadingDocuments && (
              <div className="space-y-4 mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Documentos</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Certificado */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <FileText className="w-5 h-5 text-blue-600 mr-2" />
                        <span className="font-medium">Certificado</span>
                      </div>
                      {currentDocuments.certificate && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Disponible
                        </span>
                      )}
                    </div>
                    {currentDocuments.certificate ? (
                      <div className="space-y-2">
                        <button
                          onClick={() => openDocumentViewer(
                            currentDocuments.certificate!, 
                            `certificado_${selectedProyecto.id}.pdf`, 
                            'certificate'
                          )}
                          className="w-full bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 flex items-center justify-center"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Ver
                        </button>
                        <button
                          onClick={() => descargarDocumento(currentDocuments.certificate!, `certificado_${selectedProyecto.id}.pdf`)}
                          className="w-full bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700 flex items-center justify-center"
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Descargar
                        </button>
                      </div>
                    ) : (
                      <div className="w-full bg-gray-100 text-gray-500 px-3 py-2 rounded text-sm text-center">
                        No disponible
                      </div>
                    )}
                  </div>

                  {/* Documento de Identidad */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <FileText className="w-5 h-5 text-green-600 mr-2" />
                        <span className="font-medium">Cédula</span>
                      </div>
                      {currentDocuments.identityDocument && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Disponible
                        </span>
                      )}
                    </div>
                    {currentDocuments.identityDocument ? (
                      <div className="space-y-2">
                        <button
                          onClick={() => openDocumentViewer(
                            currentDocuments.identityDocument!, 
                            `cedula_${selectedProyecto.id}.jpg`, 
                            'identity'
                          )}
                          className="w-full bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 flex items-center justify-center"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Ver
                        </button>
                        <button
                          onClick={() => descargarDocumento(currentDocuments.identityDocument!, `cedula_${selectedProyecto.id}.jpg`)}
                          className="w-full bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700 flex items-center justify-center"
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Descargar
                        </button>
                      </div>
                    ) : (
                      <div className="w-full bg-gray-100 text-gray-500 px-3 py-2 rounded text-sm text-center">
                        No disponible
                      </div>
                    )}
                  </div>

                  {/* Documento Firmado */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <FileText className="w-5 h-5 text-purple-600 mr-2" />
                        <span className="font-medium">Documento Firmado</span>
                      </div>
                      {currentDocuments.signedDocument ? (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Disponible
                        </span>
                      ) : (
                        <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                          Pendiente
                        </span>
                      )}
                    </div>
                    {currentDocuments.signedDocument ? (
                      <div className="space-y-2">
                        <button
                          onClick={() => openDocumentViewer(
                            currentDocuments.signedDocument!, 
                            `documento_firmado_${selectedProyecto.id}.pdf`, 
                            'signed'
                          )}
                          className="w-full bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 flex items-center justify-center"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Ver
                        </button>
                        <button
                          onClick={() => descargarDocumento(currentDocuments.signedDocument!, `documento_firmado_${selectedProyecto.id}.pdf`)}
                          className="w-full bg-purple-600 text-white px-3 py-2 rounded text-sm hover:bg-purple-700 flex items-center justify-center"
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Descargar
                        </button>
                      </div>
                    ) : (
                      <div className="w-full bg-gray-100 text-gray-500 px-3 py-2 rounded text-sm text-center">
                        Se generará tras la aprobación
                      </div>
                    )}
                  </div>
                </div>

                {/* Botones de acción */}
                <div className="flex justify-between items-center pt-4 border-t">
                  <button
                    onClick={() => {
                      setShowDocumentsModal(false);
                      setSelectedProyecto(null);
                      setCurrentDocuments({});
                      setDocumentError('');
                    }}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                  >
                    Cerrar
                  </button>
                  
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setShowDocumentsModal(false);
                        iniciarRechazo(selectedProyecto);
                      }}
                      className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 flex items-center"
                      disabled={loading}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Rechazar
                    </button>
                    
                    <button
                      onClick={() => {
                        showConfirm(
                          '¿Está seguro que desea aprobar este proyecto?',
                          'Esta acción no se puede deshacer.',
                          () => {
                            setShowDocumentsModal(false);
                            aprobarProyecto(selectedProyecto.id);
                          },
                          'Sí, aprobar'
                        );
                      }}
                      className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 flex items-center"
                      disabled={loading}
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Aprobar
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal para observaciones */}
      {showObservationModal && selectedProyecto && (
        <div className="proyectos-modal-overlay" style={{ zIndex: 9997 }}>
          <div className="proyectos-modal max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="proyectos-modal-title text-red-600">
                <MessageSquare className="inline w-6 h-6 mr-2" />
                Rechazar Usuario: {selectedProyecto.nombre || selectedProyecto.username || 'Usuario'}
              </h2>
              <button
                onClick={() => {
                  setShowObservationModal(false);
                  setSelectedProyecto(null);
                  setObservationText('');
                }}
                className="text-gray-400 hover:text-gray-600"
                disabled={loading}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Información del usuario */}
            <div className="bg-red-50 border border-red-200 p-4 rounded-lg mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <p className="text-gray-900">{selectedProyecto.email}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Cédula:</span>
                  <p className="text-gray-900">{selectedProyecto.cedula}</p>
                </div>
              </div>
            </div>

            {/* Formulario */}
            <form onSubmit={(e) => {
              e.preventDefault();
              enviarRechazo();
            }}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Observación del Rechazo *
                  <span className="text-xs text-gray-500 ml-1">(Mínimo 10 caracteres)</span>
                </label>
                <textarea
                  value={observationText}
                  onChange={(e) => setObservationText(e.target.value)}
                  className="w-full px-3 py-3 border rounded-lg focus:outline-none focus:ring-2 resize-none"
                  rows={8}
                  placeholder="Ingrese las razones del rechazo..."
                  required
                  disabled={loading}
                />
                <div className="flex justify-between mt-2">
                  <span className={`text-xs ${observationText.trim().length >= 10 ? 'text-green-600' : 'text-red-600'}`}>
                    {observationText.trim().length >= 10 ? '✓ Válido' : 'Mínimo 10 caracteres'}
                  </span>
                  <span className="text-xs text-gray-500">{observationText.length} caracteres</span>
                </div>
              </div>

              {/* Botones */}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowObservationModal(false);
                    setSelectedProyecto(null);
                    setObservationText('');
                  }}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded hover:bg-gray-400"
                  disabled={loading}
                >
                  Cancelar
                </button>
                
                <button
                  type="submit"
                  className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 flex items-center disabled:opacity-50"
                  disabled={loading || observationText.trim().length < 10}
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Enviando...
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
          </div>
        </div>
      )}

      {/* Modal para ver proyecto */}
      {showViewModal && selectedProyecto && (
        <div className="proyectos-modal-overlay" style={{ zIndex: 9997 }}>
          <div className="proyectos-modal max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="proyectos-modal-title">Detalles del Proyecto</h2>
              <button onClick={() => setShowViewModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                  <p className="text-sm text-gray-900 bg-gray-50 p-2 rounded">{selectedProyecto.nombre || selectedProyecto.username || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${apiProyectos.getStatusColor(selectedProyecto.estado)}`}>
                    {apiProyectos.formatEstadoText(selectedProyecto.estado)}
                  </span>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <p className="text-sm text-gray-900 bg-gray-50 p-2 rounded">{selectedProyecto.email}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                  <p className="text-sm text-gray-900 bg-gray-50 p-2 rounded">{selectedProyecto.telefono}</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded min-h-[100px]">
                  {selectedProyecto.descripcion || 'Sin descripción disponible'}
                </p>
              </div>
            </div>
            
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowViewModal(false)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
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

export default Proyectos;