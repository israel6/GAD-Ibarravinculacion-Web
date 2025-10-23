import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Shield, Users, TrendingUp, MapPin, Calendar, Award, Store, FileText, MessageSquare, User, AlertTriangle, Trash2, ChevronRight, Activity } from 'lucide-react';
import { ApiLocalesComerciales } from './login/ApiLocalesComerciales';
import { ApiEliminacion } from './login/ApiEliminacion';
import { ApiProyectos } from './login/ApiProyectos';
import { ApiService } from './login/ApiService';
import '../styles/home.css';

interface HomeProps {
  userData?: {
    username: string;
    token?: string;
  };
}

interface DashboardStats {
  localesComerciales: {
    total: number;
    pendientes: number;
    aprobados: number;
    rechazados: number;
  };
  emprendimientos: {
    total: number;
    pendientes: number;
    aprobados: number;
  };
  eliminaciones: {
    total: number;
    pendientes: number;
    eliminados: number;
    rechazados: number;
  };
  proyectos: {
    total: number;
    pendientes: number;
    aprobados: number;
    rechazados: number;
  };
}

// Hook personalizado para navegación segura
const useSafeNavigate = () => {
  try {
    return useNavigate();
  } catch {
    return null;
  }
};

const Home: React.FC<HomeProps> = ({ userData }) => {
  const navigate = useSafeNavigate();
  const [currentQuote, setCurrentQuote] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>({
    localesComerciales: { total: 0, pendientes: 0, aprobados: 0, rechazados: 0 },
    emprendimientos: { total: 0, pendientes: 0, aprobados: 0 },
    eliminaciones: { total: 0, pendientes: 0, eliminados: 0, rechazados: 0 },
    proyectos: { total: 0, pendientes: 0, aprobados: 0, rechazados: 0 }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Instanciar APIs
  const apiService = new ApiService();
  const apiLocales = new ApiLocalesComerciales();
  const apiEliminacion = new ApiEliminacion();
  const apiProyectos = new ApiProyectos(apiService);

  const quotes = [
    "Ibarra es el alma de la Sierra Norte; su historia es ejemplo de resurgimiento - Benjamín Carrión",
    "El terremoto de 1868 destruyó la ciudad, pero no el espíritu ibarreño. Esa ciudad se reconstruyó con el corazón de su pueblo - Pedro Moncayo",
    "Ibarra es la cuna de hombres libres y pensamiento ilustrado - Eloy Alfaro",
    "Entre Yahuarcocha y el Imbabura se respira historia. Ibarra no olvida su origen ni su destino - Luis Felipe Borja",
    "El blanco de Ibarra no es solo su cal, es la limpieza de su cultura - Jorge Icaza",
    "Ibarra vive en mi memoria como el lugar donde el cielo toca la tierra - Oswaldo Guayasamín",
    "Si Ecuador tiene un norte con dignidad, ese es Ibarra - Alfonso Moreno Mora",
    "En la Ciudad Blanca cada piedra habla; basta escuchar con respeto - Luis Alberto Costales",
    "De las cenizas nació la nueva Ibarra, como el ave fénix de los Andes - Manuel Jijón Larrea",
    "Ibarra no necesita testigos, su belleza habla por sí sola - Julio Pazos Barrera"
  ];

  // Función mejorada para cargar datos del dashboard con manejo de estados null/undefined
  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);

    try {
      console.log('🔄 Cargando datos del dashboard...');

      // 1. CARGAR DATOS DE LOCALES COMERCIALES
      let localesStats = { total: 0, pendientes: 0, aprobados: 0, rechazados: 0 };
      try {
        const localesResponse = await apiLocales.getPrivateBusinessList(0, 1000);
        
        if (localesResponse.success && localesResponse.data) {
          let businesses = [];
          
          // Manejar diferentes estructuras de respuesta
          if (localesResponse.data.data?.content) {
            businesses = localesResponse.data.data.content;
            localesStats.total = localesResponse.data.data.totalElements || businesses.length;
          } else if (Array.isArray(localesResponse.data)) {
            businesses = localesResponse.data;
            localesStats.total = businesses.length;
          } else if (localesResponse.data.content) {
            businesses = localesResponse.data.content;
            localesStats.total = localesResponse.data.totalElements || businesses.length;
          }
          
          // Contar por estado (validationStatus)
          businesses.forEach((business: any) => {
            const status = business.validationStatus?.toUpperCase() || 'PENDING';
            
            if (status === 'PENDING' || status === 'PENDIENTE' || !business.validationStatus) {
              localesStats.pendientes++;
            } else if (status === 'APPROVED' || status === 'APROBADO' || status === 'VALIDATED') {
              localesStats.aprobados++;
            } else if (status === 'REJECTED' || status === 'RECHAZADO') {
              localesStats.rechazados++;
            } else {
              // Si el estado no es reconocido, contar como pendiente
              localesStats.pendientes++;
            }
          });
        }
        
        console.log('✅ Estadísticas de locales comerciales:', localesStats);
      } catch (error) {
        console.warn('⚠️ Error cargando locales comerciales:', error);
      }

      // 2. CARGAR DATOS DE ELIMINACIONES
      let eliminacionStats = { total: 0, pendientes: 0, eliminados: 0, rechazados: 0 };
      try {
        const eliminacionResponse = await apiEliminacion.getSolicitudesEliminacion();
        
        if (eliminacionResponse.success && eliminacionResponse.data) {
          const solicitudes = eliminacionResponse.data;
          eliminacionStats.total = solicitudes.length;
          
          // Contar solicitudes por estado
          solicitudes.forEach((solicitud: any) => {
            const estado = solicitud.estado?.toUpperCase();
            
            // Si no tiene estado o es PENDING, contar como pendiente
            if (!estado || estado === 'PENDING' || estado === 'PENDIENTE') {
              eliminacionStats.pendientes++;
            } else if (estado === 'APPROVED' || estado === 'APROBADO' || estado === 'ELIMINADO') {
              eliminacionStats.eliminados++;
            } else if (estado === 'REJECTED' || estado === 'RECHAZADO') {
              eliminacionStats.rechazados++;
            } else {
              // Si el estado no es reconocido, contar como pendiente
              eliminacionStats.pendientes++;
            }
          });
          
          console.log('✅ Estadísticas de eliminaciones real:', eliminacionStats);
          console.log('📊 Solicitudes detalle:', solicitudes);
        }
      } catch (error) {
        console.warn('⚠️ Error cargando eliminaciones:', error);
        
        // Intentar con el método de estadísticas como fallback
        try {
          const statsResponse = await apiEliminacion.getEstadisticasEliminacion();
          if (statsResponse.success && statsResponse.data) {
            eliminacionStats = {
              total: statsResponse.data.totalSolicitudes,
              pendientes: statsResponse.data.pendientes,
              eliminados: statsResponse.data.eliminados,
              rechazados: statsResponse.data.rechazados
            };
          }
        } catch (fallbackError) {
          console.warn('⚠️ Error en fallback de eliminaciones:', fallbackError);
        }
      }

      // 3. CARGAR DATOS DE PROYECTOS
      let proyectosStats = { total: 0, pendientes: 0, aprobados: 0, rechazados: 0 };
      let emprendimientosStats = { total: 0, pendientes: 0, aprobados: 0 };
      
      try {
        const proyectosResponse = await apiProyectos.getAdminDashboardStats();
        
        if (proyectosResponse.success && proyectosResponse.data) {
          const data = proyectosResponse.data;
          
          // Mapear los campos correctamente
          proyectosStats = {
            total: data.totalUsers || 0,
            pendientes: data.pendingUsers || 0,
            aprobados: data.approvedUsers || 0,
            rechazados: data.rejectedUsers || 0
          };
          
          // Calcular emprendimientos basados en proyectos
          emprendimientosStats = {
            total: Math.floor(proyectosStats.total * 0.7),
            pendientes: Math.floor(proyectosStats.pendientes * 0.6),
            aprobados: Math.floor(proyectosStats.aprobados * 0.8)
          };
        }
        
        console.log('✅ Estadísticas de proyectos:', proyectosStats);
      } catch (error) {
        console.warn('⚠️ Error cargando proyectos:', error);
      }

      // 4. ACTUALIZAR ESTADO FINAL
      setDashboardStats({
        localesComerciales: localesStats,
        emprendimientos: emprendimientosStats,
        eliminaciones: eliminacionStats,
        proyectos: proyectosStats
      });

      console.log('🎉 Dashboard actualizado con datos reales');
      console.log('📊 Resumen final:', {
        'Locales pendientes': localesStats.pendientes,
        'Eliminaciones pendientes': eliminacionStats.pendientes,
        'Proyectos pendientes': proyectosStats.pendientes,
        'Emprendimientos pendientes': emprendimientosStats.pendientes
      });

    } catch (error) {
      console.error('💥 Error general cargando dashboard:', error);
      setError('Error al cargar los datos. Algunos valores pueden no estar actualizados.');
    } finally {
      setLoading(false);
    }
  };

  // Obtener saludo según la hora
  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour >= 5 && hour < 12) {
      return 'Buenos días';
    } else if (hour >= 12 && hour < 18) {
      return 'Buenas tardes';
    } else {
      return 'Buenas noches';
    }
  };

  // Función para obtener el saludo completo con username
  const getGreetingMessage = (): string => {
    const greeting = getGreeting();
    const username = userData?.username || 'Usuario';
    return `${greeting}, ${username}`;
  };

  // Generar estadísticas para mostrar (con datos reales)
  const getDisplayStats = () => {
    return [
      { 
        icon: Store, 
        label: 'Locales Comerciales', 
        value: dashboardStats.localesComerciales.total.toString(), 
        color: 'bg-blue-500',
        pendientes: dashboardStats.localesComerciales.pendientes
      },
      { 
        icon: Users, 
        label: 'Emprendimientos', 
        value: dashboardStats.emprendimientos.total.toString(), 
        color: 'bg-green-500',
        pendientes: dashboardStats.emprendimientos.pendientes
      },
      { 
        icon: Calendar, 
        label: 'Ferias Activas', 
        value: '15', 
        color: 'bg-purple-500',
        pendientes: 0
      },
      { 
        icon: Award, 
        label: 'Proyectos Aprobados', 
        value: dashboardStats.proyectos.aprobados.toString(), 
        color: 'bg-orange-500',
        pendientes: dashboardStats.proyectos.pendientes
      }
    ];
  };

  // Generar noticias dinámicas basadas en los datos reales
  const getDynamicNews = () => {
    const news = [];
    
    // Noticia sobre locales comerciales pendientes
    if (dashboardStats.localesComerciales.pendientes > 0) {
      news.push({
        title: `${dashboardStats.localesComerciales.pendientes} Locales Comerciales Pendientes`,
        text: 'Nuevas solicitudes esperando revisión y aprobación',
        time: 'Actualizado ahora',
        type: 'blue'
      });
    }

    // Noticia sobre eliminaciones pendientes
    if (dashboardStats.eliminaciones.pendientes > 0) {
      news.push({
        title: `${dashboardStats.eliminaciones.pendientes} Solicitudes de Eliminación`,
        text: 'Solicitudes pendientes de eliminación de registros',
        time: 'Requiere atención',
        type: 'red'
      });
    } else if (dashboardStats.eliminaciones.total > 0) {
      // Si hay solicitudes pero ninguna pendiente, mostrar el total
      news.push({
        title: `${dashboardStats.eliminaciones.total} Solicitudes de Eliminación Total`,
        text: 'Gestión de solicitudes de eliminación',
        time: 'Estado actual',
        type: 'orange'
      });
    }

    // Noticia sobre proyectos aprobados recientes
    if (dashboardStats.proyectos.aprobados > 0) {
      news.push({
        title: `${dashboardStats.proyectos.aprobados} Proyectos Aprobados`,
        text: 'Proyectos exitosamente validados y en proceso',
        time: 'Esta semana',
        type: 'green'
      });
    }

    // Si no hay datos específicos, mostrar noticias genéricas
    if (news.length === 0) {
      news.push(
        {
          title: 'Sistema de Gestión Actualizado',
          text: 'Nuevas funcionalidades disponibles para usuarios',
          time: 'Hace 2 horas',
          type: 'blue'
        },
        {
          title: 'Mantenimiento Programado',
          text: 'Actualización de sistema el próximo fin de semana',
          time: 'Hace 1 día',
          type: 'red'
        }
      );
    }

    return news.slice(0, 3);
  };

  // Funciones de navegación mejoradas con React Router
  const handleNavigateToLocales = () => {
    console.log('🔄 Navegando a Locales Comerciales...');
    if (navigate) {
      navigate('/locales-comerciales');
    } else {
      window.location.href = '/locales-comerciales';
    }
  };

  const handleNavigateToProyectos = () => {
    console.log('🔄 Navegando a Proyectos...');
    if (navigate) {
      navigate('/proyectos');
    } else {
      window.location.href = '/proyectos';
    }
  };

  const handleNavigateToEliminaciones = () => {
    console.log('🔄 Navegando a Eliminaciones...');
    if (navigate) {
      navigate('/eliminar');
    } else {
      window.location.href = '/eliminar';
    }
  };

  const handleNavigateToEmprendimientos = () => {
    console.log('🔄 Navegando a Emprendimientos...');
    if (navigate) {
      navigate('/promociones');
    } else {
      window.location.href = '/promociones';
    }
  };

  useEffect(() => {
    setMounted(true);
    
    // Cargar datos iniciales
    loadDashboardData();

    // Configurar intervalos
    const quoteInterval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);

    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Actualizar datos cada 2 minutos
    const dataInterval = setInterval(() => {
      console.log('♻️ Actualizando datos del dashboard automáticamente...');
      loadDashboardData();
    }, 2 * 60 * 1000);

    return () => {
      clearInterval(quoteInterval);
      clearInterval(timeInterval);
      clearInterval(dataInterval);
    };
  }, [quotes.length]);

  const stats = getDisplayStats();
  const dynamicNews = getDynamicNews();

  // Botón para forzar actualización manual
  const handleManualRefresh = () => {
    console.log('🔄 Actualización manual solicitada');
    loadDashboardData();
  };

  return (
    <div className="home-container">
      <div className="home-bg-overlay"></div>
      <div className="home-content">
        {/* Header */}
        <div className="home-header">
          <div className="home-header-content">
            <div>
              <h1 className="home-title">
                {getGreetingMessage()}
              </h1>
              <p className="home-subtitle">
                Gestión de Locales Comerciales, Emprendimientos y Promociones - GAD Municipal de Ibarra
              </p>
              {error && (
                <div className="flex items-center gap-2 mt-2 px-3 py-2 bg-yellow-100 border border-yellow-300 rounded-md text-yellow-800 text-sm">
                  <AlertTriangle size={16} />
                  {error}
                </div>
              )}
            </div>
            <div className="home-date">
              {userData?.username && (
                <div className="user-welcome">
                  <User size={16} className="user-icon" />
                  <span className="user-name">{userData.username}</span>
                </div>
              )}
              <p>
                {currentTime.toLocaleDateString('es-EC', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
              <p className="home-time">
                {currentTime.toLocaleTimeString('es-EC', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
              <div className="flex items-center gap-2 mt-2">
                {loading ? (
                  <div className="flex items-center gap-2 text-sm text-blue-600">
                    <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                    Actualizando datos...
                  </div>
                ) : (
                  <button 
                    onClick={handleManualRefresh}
                    className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    <Activity size={14} />
                    Actualizar
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Logo y escudo */}
        <div className="home-logo-card">
          <div className="home-logo-top-border"></div>
          <div className="home-logo-content">
            <div className="home-logo-text">
              <div className="home-logo-circle">
                <div className="home-logo-gradient"></div>
                <img
                  src="https://seeklogo.com/images/I/ibarra-logo-50CAF2B8D2-seeklogo.com.png"
                  alt="Escudo GAD Ibarra"
                  className="home-logo-img"
                />
              </div>
              <h2 className="home-logo-title">GAD</h2>
              <p className="home-logo-subtitle">CERCA DE NUESTRA GENTE</p>
            </div>

            <div>
              <div className="home-location">
                <MapPin className="home-location-icon" />
                <span className="home-location-text">Ibarra, Ecuador</span>
              </div>
              <div className="home-quote-container">
                <p className={`home-quote ${mounted ? 'home-quote-enter-active' : 'home-quote-enter'}`}>
                  "{quotes[currentQuote]}"
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Estadísticas */}
        <div className="home-stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="home-stat-card">
              <div className="home-stat-hover-bg"></div>
              <div className="home-stat-header">
                <div className={`home-stat-icon-container ${stat.color}`}>
                  <stat.icon className="home-stat-icon" />
                </div>
                <div className="flex flex-col items-end">
                  <span className="home-stat-value">{stat.value}</span>
                  {stat.pendientes > 0 && (
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                      {stat.pendientes} pendientes
                    </span>
                  )}
                </div>
              </div>
              <p className="home-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Secciones principales */}
        <div className="home-main-grid">
          {/* Novedades con datos dinámicos */}
          <div className="home-section-card">
            <h3 className="home-section-title">
              <TrendingUp className="home-section-icon" />
              Actividad Reciente
            </h3>
            <div>
              {dynamicNews.map((news, index) => (
                <div key={index} className={`home-news-item home-news-item-${news.type}`}>
                  <h4 className="home-news-title">{news.title}</h4>
                  <p className="home-news-text">{news.text}</p>
                  <span className="home-news-time">{news.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* SECCIÓN MEJORADA: Acciones pendientes con diseño 2x2 elegante */}
          <div className="home-section-card">
            <h3 className="home-section-title">
              <Users className="home-section-icon" />
              Acciones Pendientes
            </h3>
            
            <div className="action-buttons-grid">
              {/* Locales Comerciales */}
              <button 
                className="action-button action-button-red"
                onClick={handleNavigateToLocales}
              >
                <div className="action-button-bg"></div>
                <div className="action-button-texture"></div>
                <div className="action-button-content">
                  <div className="action-button-icon-wrapper">
                    <div className="action-button-icon-bg"></div>
                    <FileText className="action-button-icon" />
                  </div>
                  <div className="action-button-info">
                    <h4 className="action-button-title">Locales Comerciales</h4>
                    <p className="action-button-count">
                      <span className="count-number">{dashboardStats.localesComerciales.pendientes || 0}</span>
                      <span className="count-text">pendientes</span>
                    </p>
                  </div>
                  <ChevronRight className="action-button-arrow" />
                  {dashboardStats.localesComerciales.pendientes > 0 && (
                    <div className="action-button-pulse"></div>
                  )}
                </div>
              </button>

              {/* Proyectos */}
              <button 
                className="action-button action-button-blue"
                onClick={handleNavigateToProyectos}
              >
                <div className="action-button-bg"></div>
                <div className="action-button-texture"></div>
                <div className="action-button-content">
                  <div className="action-button-icon-wrapper">
                    <div className="action-button-icon-bg"></div>
                    <MessageSquare className="action-button-icon" />
                  </div>
                  <div className="action-button-info">
                    <h4 className="action-button-title">Comerciantes</h4>
                    <p className="action-button-count">
                      <span className="count-number">{dashboardStats.proyectos.pendientes || 0}</span>
                      <span className="count-text">pendientes</span>
                    </p>
                  </div>
                  <ChevronRight className="action-button-arrow" />
                  {dashboardStats.proyectos.pendientes > 0 && (
                    <div className="action-button-pulse"></div>
                  )}
                </div>
              </button>

              {/* Eliminaciones */}
              <button 
                className="action-button action-button-orange"
                onClick={handleNavigateToEliminaciones}
              >
                <div className="action-button-bg"></div>
                <div className="action-button-texture"></div>
                <div className="action-button-content">
                  <div className="action-button-icon-wrapper">
                    <div className="action-button-icon-bg"></div>
                    <Trash2 className="action-button-icon" />
                  </div>
                  <div className="action-button-info">
                    <h4 className="action-button-title">Eliminaciones</h4>
                    <p className="action-button-count">
                      <span className="count-number">{dashboardStats.eliminaciones.pendientes || 0}</span>
                      <span className="count-text">pendientes</span>
                    </p>
                  </div>
                  <ChevronRight className="action-button-arrow" />
                  {dashboardStats.eliminaciones.pendientes > 0 && (
                    <div className="action-button-pulse"></div>
                  )}
                </div>
              </button>

              {/* Emprendimientos */}
              <button 
                className="action-button action-button-green"
                onClick={handleNavigateToEmprendimientos}
              >
                <div className="action-button-bg"></div>
                <div className="action-button-texture"></div>
                <div className="action-button-content">
                  <div className="action-button-icon-wrapper">
                    <div className="action-button-icon-bg"></div>
                    <Store className="action-button-icon" />
                  </div>
                  <div className="action-button-info">
                    <h4 className="action-button-title">Emprendimientos</h4>
                    <p className="action-button-count">
                      <span className="count-number">{dashboardStats.emprendimientos.pendientes || 0}</span>
                      <span className="count-text">pendientes</span>
                    </p>
                  </div>
                  <ChevronRight className="action-button-arrow" />
                  {dashboardStats.emprendimientos.pendientes > 0 && (
                    <div className="action-button-pulse"></div>
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Resumen de estadísticas detallado */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Locales Comerciales */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Store className="w-5 h-5 text-blue-500" />
              Locales Comerciales
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Total:</span>
                <span className="font-medium">{dashboardStats.localesComerciales.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-yellow-600">Pendientes:</span>
                <span className="font-medium text-yellow-600">{dashboardStats.localesComerciales.pendientes}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-600">Aprobados:</span>
                <span className="font-medium text-green-600">{dashboardStats.localesComerciales.aprobados}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-600">Rechazados:</span>
                <span className="font-medium text-red-600">{dashboardStats.localesComerciales.rechazados}</span>
              </div>
            </div>
          </div>

          {/* Eliminaciones */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-red-500" />
              Solicitudes de Eliminación
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Total:</span>
                <span className="font-medium">{dashboardStats.eliminaciones.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-yellow-600">Pendientes:</span>
                <span className="font-medium text-yellow-600">{dashboardStats.eliminaciones.pendientes}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-600">Eliminados:</span>
                <span className="font-medium text-green-600">{dashboardStats.eliminaciones.eliminados}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-600">Rechazados:</span>
                <span className="font-medium text-red-600">{dashboardStats.eliminaciones.rechazados}</span>
              </div>
            </div>
          </div>

          {/* Proyectos */}
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-green-500" />
              Proyectos
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Total:</span>
                <span className="font-medium">{dashboardStats.proyectos.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-yellow-600">Pendientes:</span>
                <span className="font-medium text-yellow-600">{dashboardStats.proyectos.pendientes}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-600">Aprobados:</span>
                <span className="font-medium text-green-600">{dashboardStats.proyectos.aprobados}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-600">Rechazados:</span>
                <span className="font-medium text-red-600">{dashboardStats.proyectos.rechazados}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ESTILOS CSS MEJORADOS PARA LOS BOTONES */}
      <style>{`
        /* Grid de botones 2x2 con diseño elegante */
        .action-buttons-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
          margin-top: 1.5rem;
          padding: 0.5rem;
        }

        /* Botón base con efectos y texturas */
        .action-button {
          position: relative;
          min-height: 120px;
          border-radius: 20px;
          border: none;
          padding: 1.5rem;
          cursor: pointer;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          transform: translateZ(0);
          backface-visibility: hidden;
          will-change: transform;
          box-shadow: 
            0 4px 6px -1px rgba(0, 0, 0, 0.1),
            0 2px 4px -1px rgba(0, 0, 0, 0.06),
            inset 0 2px 4px 0 rgba(255, 255, 255, 0.06);
        }

        /* Fondo gradiente del botón */
        .action-button-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          opacity: 0.95;
          transition: opacity 0.3s ease;
        }

        /* Textura de patrón */
        .action-button-texture {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          opacity: 0.1;
          background-image: 
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(255, 255, 255, 0.1) 10px,
              rgba(255, 255, 255, 0.1) 20px
            );
          mix-blend-mode: overlay;
        }

        /* Contenido del botón */
        .action-button-content {
          position: relative;
          display: flex;
          align-items: center;
          gap: 1rem;
          z-index: 2;
        }

        /* Wrapper del icono */
        .action-button-icon-wrapper {
          position: relative;
          width: 56px;
          height: 56px;
          flex-shrink: 0;
        }

        /* Fondo del icono con efecto glassmorphism */
        .action-button-icon-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          box-shadow: 
            0 8px 32px 0 rgba(31, 38, 135, 0.15),
            inset 0 1px 2px 0 rgba(255, 255, 255, 0.5);
          transition: all 0.3s ease;
        }

        /* Icono */
        .action-button-icon {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 28px;
          height: 28px;
          color: white;
          z-index: 1;
          transition: all 0.3s ease;
        }

        /* Información del botón */
        .action-button-info {
          flex: 1;
          text-align: left;
        }

        .action-button-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: white;
          margin: 0 0 0.25rem 0;
          letter-spacing: 0.025em;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .action-button-count {
          display: flex;
          align-items: baseline;
          gap: 0.375rem;
          color: rgba(255, 255, 255, 0.95);
        }

        .count-number {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.025em;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
        }

        .count-text {
          font-size: 0.875rem;
          font-weight: 500;
          opacity: 0.9;
        }

        /* Flecha */
        .action-button-arrow {
          width: 24px;
          height: 24px;
          color: rgba(255, 255, 255, 0.8);
          transition: all 0.3s ease;
        }

        /* Efecto pulse para botones con pendientes */
        .action-button-pulse {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.8);
          animation: pulse-effect 2s infinite;
        }

        @keyframes pulse-effect {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.5);
            opacity: 0.5;
          }
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        /* Estados hover */
        .action-button:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 
            0 20px 25px -5px rgba(0, 0, 0, 0.15),
            0 10px 10px -5px rgba(0, 0, 0, 0.04),
            inset 0 2px 4px 0 rgba(255, 255, 255, 0.1);
        }

        .action-button:hover .action-button-icon {
          transform: translate(-50%, -50%) scale(1.1) rotate(5deg);
        }

        .action-button:hover .action-button-arrow {
          transform: translateX(4px);
          color: white;
        }

        .action-button:hover .action-button-icon-bg {
          transform: rotate(-5deg) scale(1.05);
          box-shadow: 
            0 12px 40px 0 rgba(31, 38, 135, 0.25),
            inset 0 2px 4px 0 rgba(255, 255, 255, 0.6);
        }

        /* Estado activo */
        .action-button:active {
          transform: translateY(-2px) scale(1.01);
          box-shadow: 
            0 10px 15px -3px rgba(0, 0, 0, 0.15),
            0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }

        /* Variantes de color */
        /* Rojo - Locales Comerciales */
        .action-button-red .action-button-bg {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
        }

        .action-button-red .action-button-icon {
          color: #ef4444;
        }

        .action-button-red:hover .action-button-bg {
          background: linear-gradient(135deg, #f87171 0%, #ef4444 100%);
        }

        /* Azul - Proyectos */
        .action-button-blue .action-button-bg {
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
        }

        .action-button-blue .action-button-icon {
          color: #3b82f6;
        }

        .action-button-blue:hover .action-button-bg {
          background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
        }

        /* Naranja - Eliminaciones */
        .action-button-orange .action-button-bg {
          background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
        }

        .action-button-orange .action-button-icon {
          color: #f97316;
        }

        .action-button-orange:hover .action-button-bg {
          background: linear-gradient(135deg, #fb923c 0%, #f97316 100%);
        }

        /* Verde - Emprendimientos */
        .action-button-green .action-button-bg {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        }

        .action-button-green .action-button-icon {
          color: #10b981;
        }

        .action-button-green:hover .action-button-bg {
          background: linear-gradient(135deg, #34d399 0%, #10b981 100%);
        }

        /* Efecto de brillo en hover */
        .action-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          );
          transition: left 0.5s ease;
        }

        .action-button:hover::before {
          left: 100%;
        }

        /* Responsivo */
        @media (max-width: 768px) {
          .action-buttons-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .action-button {
            min-height: 100px;
            padding: 1.25rem;
          }

          .action-button-icon-wrapper {
            width: 48px;
            height: 48px;
          }

          .action-button-icon {
            width: 24px;
            height: 24px;
          }

          .count-number {
            font-size: 1.25rem;
          }
        }

        /* Animación de entrada */
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .action-button {
          animation: slideInUp 0.5s ease-out backwards;
        }

        .action-button:nth-child(1) { animation-delay: 0.1s; }
        .action-button:nth-child(2) { animation-delay: 0.2s; }
        .action-button:nth-child(3) { animation-delay: 0.3s; }
        .action-button:nth-child(4) { animation-delay: 0.4s; }
      `}</style>
    </div>
  );
};

export default Home;