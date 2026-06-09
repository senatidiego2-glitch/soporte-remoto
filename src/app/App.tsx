import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Search, 
  ChevronDown, 
  ChevronUp, 
  FileText, 
  Download, 
  ExternalLink, 
  X, 
  BookOpen, 
  Calendar,
  Info,
  Pencil,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Video,
  Image as ImageIcon,
  Trash2
} from 'lucide-react';
import { tutoriales as initialTutoriales, Tutorial } from './data';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { saveFile } from './utils/indexeddb'

export default function App() {
  const [tutorials, setTutorials] = useState<Tutorial[]>(initialTutoriales);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCats, setExpandedCats] = useState<string[]>([]);
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(null);
  
  // Admin Mode States
  const [isAdmin, setIsAdmin] = useState(false);
  const [editingTutorial, setEditingTutorial] = useState<Tutorial | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const categorias = useMemo(() => {
    return Array.from(new Set(tutorials.map(t => t.categoria)));
  }, [tutorials]);

  // Filter tutorials based on search query
  const filteredTutorials = useMemo(() => {
    if (!searchQuery.trim()) return tutorials;
    const query = searchQuery.toLowerCase();
    return tutorials.filter(t => 
      t.titulo.toLowerCase().includes(query) || 
      t.descripcion.toLowerCase().includes(query) || 
      t.categoria.toLowerCase().includes(query) ||
      (t.subcategoria && t.subcategoria.toLowerCase().includes(query))
    );
  }, [searchQuery, tutorials]);

  const visibleCategories = useMemo(() => {
    if (!searchQuery.trim()) return categorias;
    const catsWithResults = new Set(filteredTutorials.map(t => t.categoria));
    return categorias.filter(c => catsWithResults.has(c));
  }, [searchQuery, categorias, filteredTutorials]);

  React.useEffect(() => {
    if (searchQuery.trim() === '') {
      setExpandedCats([]);
    }
  }, [searchQuery]);

  // Cargar tutorials persistidos desde localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem('tutoriales_persist_v1')
      if (raw) {
        const parsed = JSON.parse(raw) as Tutorial[]
        if (Array.isArray(parsed) && parsed.length > 0) {
          setTutorials(parsed)
        }
      }
    } catch (e) {
      console.error('Error cargando tutoriales persistidos', e)
    }
  }, [])

  const toggleCategory = (cat: string) => {
    setExpandedCats(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const handleSaveTutorial = (savedTutorial: Tutorial) => {
    if (isAdding) {
      setTutorials([savedTutorial, ...tutorials]);
      setIsAdding(false);
    } else {
      setTutorials(tutorials.map(t => t.id === savedTutorial.id ? savedTutorial : t));
      setEditingTutorial(null);
    }
    // Persistir al localStorage
    setTimeout(() => {
      try {
        const next = isAdding ? [savedTutorial, ...tutorials] : tutorials.map(t => t.id === savedTutorial.id ? savedTutorial : t)
        localStorage.setItem('tutoriales_persist_v1', JSON.stringify(next))
      } catch (e) {
        console.error('Error guardando tutoriales en localStorage', e)
      }
    }, 0);
  };

  const handleDeleteTutorial = (id: string) => {
    const updated = tutorials.filter(t => t.id !== id);
    setTutorials(updated);
    setSelectedTutorial(null);
    setEditingTutorial(null);
    // Persistir al localStorage
    setTimeout(() => {
      try {
        localStorage.setItem('tutoriales_persist_v1', JSON.stringify(updated))
      } catch (e) {
        console.error('Error guardando tutoriales en localStorage', e)
      }
    }, 0);
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] font-sans text-[#2B2B2B]">
      {/* HEADER */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#E52B36] rounded-lg flex items-center justify-center shrink-0">
                <BookOpen className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#2B2B2B] tracking-tight">Centro de Ayuda y Tutoriales</h1>
                <p className="text-sm text-gray-500 mt-1">Encuentra rápidamente manuales, procedimientos y documentación operativa.</p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-gray-100 px-4 py-2 rounded-full border border-gray-200 flex items-center gap-2">
                <FileText className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">
                  {tutorials.length} Tutoriales disponibles
                </span>
              </div>
              
              <button
                onClick={() => setIsAdmin(!isAdmin)}
                className={`px-4 py-2 rounded-full border flex items-center gap-2 text-sm font-medium transition-colors ${
                  isAdmin 
                    ? 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100' 
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {isAdmin ? <ShieldCheck className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
                {isAdmin ? 'Modo Admin: ON' : 'Modo Admin: OFF'}
              </button>

              {isAdmin && (
                <button
                  onClick={() => setIsAdding(true)}
                  className="bg-[#E52B36] hover:bg-[#d0242e] text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#E52B36]"
                >
                  <Plus className="w-4 h-4" />
                  Agregar
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* BUSCADOR GLOBAL */}
        <div className="relative mb-10 group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-6 w-6 text-gray-400 group-focus-within:text-[#E52B36] transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-2xl bg-white shadow-sm focus:ring-0 focus:border-[#E52B36] transition-all outline-none"
            placeholder="Buscar tutorial, guía o procedimiento..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* CATEGORÍAS EN GRILLA DE 3 COLUMNAS */}
        {visibleCategories.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 shadow-sm">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No se encontraron resultados</h3>
            <p className="text-gray-500 mt-1">Intenta con otros términos de búsqueda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
            {visibleCategories.map(categoria => {
              const catTutorials = filteredTutorials.filter(t => t.categoria === categoria);
              const isExpanded = expandedCats.includes(categoria);
              const hasSubcategories = catTutorials.some(t => t.subcategoria);

              return (
                <div
                  key={categoria}
                  className={`bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md ${
                    isExpanded ? 'lg:col-span-3 md:col-span-2' : ''
                  }`}
                >
                  {/* Encabezado de Categoría */}
                  <button
                    onClick={() => toggleCategory(categoria)}
                    className="w-full px-6 py-5 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors focus:outline-none"
                  >
                    <div className="flex items-center gap-4 text-left">
                      <h2 className="text-lg font-bold text-[#2B2B2B]">{categoria}</h2>
                      <span className="bg-[#E52B36]/10 text-[#E52B36] py-1 px-3 rounded-full text-xs font-bold">
                        {catTutorials.length}
                      </span>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-[#E52B36]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </button>

                  {/* Contenido Expandible con Grilla de Tarjetas */}
                  <div className={`transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[5000px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    <div className="p-6 border-t border-gray-100 bg-gray-50/50">

                      {!hasSubcategories ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                          {catTutorials.map(tut => (
                            <TutorialCard
                              key={tut.id}
                              tutorial={tut}
                              onView={() => setSelectedTutorial(tut)}
                              isAdmin={isAdmin}
                              onEdit={() => setEditingTutorial(tut)}
                              onDelete={() => handleDeleteTutorial(tut.id)}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-8">
                          {Array.from(new Set(catTutorials.map(t => t.subcategoria || 'General'))).map(subcat => (
                            <div key={subcat}>
                              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">{subcat}</h3>
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {catTutorials.filter(t => (t.subcategoria || 'General') === subcat).map(tut => (
                                  <TutorialCard
                                    key={tut.id}
                                    tutorial={tut}
                                    onView={() => setSelectedTutorial(tut)}
                                    isAdmin={isAdmin}
                                    onEdit={() => setEditingTutorial(tut)}
                                    onDelete={() => handleDeleteTutorial(tut.id)}
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* MODAL DE VISUALIZACIÓN */}
      {selectedTutorial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setSelectedTutorial(null)}></div>
          
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="bg-red-100 p-2 rounded-lg">
                  <FileText className="w-5 h-5 text-[#E52B36]" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 pr-4 truncate">{selectedTutorial.titulo}</h3>
              </div>
              <button 
                onClick={() => setSelectedTutorial(null)}
                className="p-2 rounded-full hover:bg-gray-200 transition-colors text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6 bg-white">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Info Column */}
                <div className="md:w-1/3 flex flex-col gap-4">
                  <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden border border-gray-200 relative">
                    <ImageWithFallback 
                      src={selectedTutorial.imagen} 
                      alt={selectedTutorial.titulo}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Descripción</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">{selectedTutorial.descripcion}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <BookOpen className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-gray-900">{selectedTutorial.categoria}</span>
                    </div>
                    {selectedTutorial.fecha && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>Actualizado: {selectedTutorial.fecha}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Content Viewer Placeholder (PDF/Video) */}
                <div className="md:w-2/3 bg-gray-100 rounded-xl border border-gray-200 flex flex-col items-center justify-center p-8 min-h-[400px]">
                  {selectedTutorial.video ? (
                    <>
                       <Video className="w-16 h-16 text-gray-300 mb-4" />
                       <p className="text-gray-500 font-medium text-center">Vista previa de Video</p>
                       <p className="text-gray-400 text-sm mt-2 text-center max-w-xs truncate">{selectedTutorial.video}</p>
                    </>
                  ) : (
                    <>
                      <FileText className="w-16 h-16 text-gray-300 mb-4" />
                      <p className="text-gray-500 font-medium text-center">Vista previa del documento PDF</p>
                      <p className="text-gray-400 text-sm mt-2 text-center max-w-xs truncate">{selectedTutorial.pdf}</p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3">
              <button 
                onClick={() => setSelectedTutorial(null)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200"
              >
                Cerrar
              </button>
              {selectedTutorial.pdf && (
                <a 
                  href={selectedTutorial.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200"
                >
                  <ExternalLink className="w-4 h-4" />
                  Nueva pestaña
                </a>
              )}
              {selectedTutorial.pdf && (
                 <a 
                 href={selectedTutorial.pdf}
                 download
                 className="px-4 py-2 text-sm font-medium text-white bg-[#E52B36] border border-transparent rounded-lg hover:bg-[#d0242e] transition-colors flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#E52B36]"
               >
                 <Download className="w-4 h-4" />
                 Descargar
               </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ADMIN MODAL (ADD / EDIT) */}
      {(isAdding || editingTutorial) && (
        <TutorialFormModal 
          tutorial={editingTutorial}
          onClose={() => {
            setIsAdding(false);
            setEditingTutorial(null);
          }}
          onSave={handleSaveTutorial}
          existingCategories={categorias}
        />
      )}
    </div>
  );
}

function TutorialCard({
  tutorial,
  onView,
  isAdmin,
  onEdit,
  onDelete
}: {
  tutorial: Tutorial,
  onView: () => void,
  isAdmin: boolean,
  onEdit: () => void,
  onDelete: () => void
}) {
  // Determinar el estado badge color
  const getEstadoBadge = (estado?: string) => {
    if (!estado) return null;

    const estadoLower = estado.toLowerCase();
    let bgColor = 'bg-gray-50';
    let textColor = 'text-gray-700';
    let borderColor = 'border-gray-200';

    if (estadoLower.includes('revisado')) {
      bgColor = 'bg-orange-50';
      textColor = 'text-orange-700';
      borderColor = 'border-orange-200';
    } else if (estadoLower.includes('crítico')) {
      bgColor = 'bg-red-50';
      textColor = 'text-red-700';
      borderColor = 'border-red-200';
    }

    return (
      <span className={`${bgColor} ${textColor} ${borderColor} px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wide shadow-sm border`}>
        {estado}
      </span>
    );
  };

  return (
    <div className="bg-white border-2 border-gray-200 rounded-[20px] overflow-hidden hover:shadow-xl hover:border-[#E52B36]/30 transition-all duration-300 flex flex-col aspect-[3/4] group hover:-translate-y-1 relative">

      {/* Botón Editar y Eliminar (Solo Admin) */}
      {isAdmin && (
        <div className="absolute top-3 left-3 z-10 flex gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); onEdit(); }}
            className="bg-white/95 backdrop-blur-sm p-2 rounded-full shadow-md text-blue-600 hover:text-blue-800 hover:bg-blue-50 transition-colors border border-blue-200"
            title="Editar tutorial"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => { 
              e.stopPropagation(); 
              if(confirm(`¿Estás seguro de que deseas eliminar "${tutorial.titulo}"?`)) {
                onDelete();
              }
            }}
            className="bg-white/95 backdrop-blur-sm p-2 rounded-full shadow-md text-red-600 hover:text-red-800 hover:bg-red-50 transition-colors border border-red-200"
            title="Eliminar tutorial"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Image Container */}
      <div className="h-[45%] bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
        <ImageWithFallback
          src={tutorial.imagen}
          alt={tutorial.titulo}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {tutorial.video && (
          <div className="absolute bottom-3 right-3 bg-[#E52B36] backdrop-blur-sm text-white p-2 rounded-lg shadow-lg">
            <Video className="w-4 h-4" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 h-[55%]">
        <h3 className="font-bold text-gray-900 text-base mb-2 line-clamp-2 leading-tight group-hover:text-[#E52B36] transition-colors">
          {tutorial.titulo}
        </h3>
        <p className="text-gray-500 text-xs line-clamp-3 mb-auto">
          {tutorial.descripcion}
        </p>

        {/* Buttons */}
        <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
          <button
            onClick={onView}
            className="flex-1 bg-[#E52B36] hover:bg-[#d0242e] text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#E52B36] hover:shadow-lg"
          >
            Ver Tutorial
          </button>
          <button
            onClick={(e) => {
               e.stopPropagation();
               if(tutorial.pdf === '#') {
                 alert("PDF no disponible en esta demo.");
               } else {
                 window.open(tutorial.pdf, '_blank');
               }
            }}
            title="Descargar PDF"
            className="p-2.5 border-2 border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-[#E52B36] hover:border-[#E52B36] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200 flex items-center justify-center"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// COMPONENTE FORMULARIO ADMIN
function TutorialFormModal({ 
  tutorial, 
  onClose, 
  onSave,
  existingCategories
}: { 
  tutorial: Tutorial | null, 
  onClose: () => void, 
  onSave: (t: Tutorial) => void,
  existingCategories: string[]
}) {
  const [formData, setFormData] = useState<Tutorial>(
    tutorial || {
      id: `tut-${Date.now()}`,
      titulo: '',
      descripcion: '',
      categoria: '',
      subcategoria: '',
      imagen: 'https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRvY3VtZW50cyUyMGRlc2t8ZW58MXx8fHwxNzgwMzM0MDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      pdf: '#',
      video: '',
      fecha: new Date().toISOString().split('T')[0]
    }
  );

  const [isNewCategory, setIsNewCategory] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      const key = `${formData.id}-imagen`
      // Guardar en IndexedDB (async) y referenciar con idb:// key
      saveFile(key, file).then(() => {
        setFormData({ ...formData, imagen: `idb://${key}` })
      }).catch(err => {
        console.error('Error guardando imagen en IndexedDB', err)
        const url = URL.createObjectURL(file)
        setFormData({ ...formData, imagen: url })
      })
    }
  };

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setFormData({ ...formData, pdf: url });
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setFormData({ ...formData, video: url });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.titulo || !formData.categoria) {
      alert("Título y Categoría son obligatorios.");
      return;
    }
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Pencil className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-bold text-lg text-gray-900">
              {tutorial ? 'Editar Tutorial' : 'Agregar Nuevo Tutorial'}
            </h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 transition-colors text-gray-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 bg-white">
          <form id="tutorial-form" onSubmit={handleSubmit} className="space-y-6">
            
            {/* Título y Estado */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Título del Tutorial *</label>
                <input 
                  type="text" 
                  name="titulo"
                  value={formData.titulo}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-[#E52B36] focus:border-[#E52B36] outline-none"
                  required
                />
              </div>
            </div>

            {/* Categoría y Subcategoría */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div>
                <div className="flex justify-between mb-1">
                  <label className="block text-sm font-medium text-gray-700">Categoría *</label>
                  <button type="button" onClick={() => setIsNewCategory(!isNewCategory)} className="text-xs text-blue-600 hover:underline">
                    {isNewCategory ? 'Seleccionar existente' : '+ Nueva categoría'}
                  </button>
                </div>
                {isNewCategory ? (
                   <input 
                    type="text" 
                    name="categoria"
                    value={formData.categoria}
                    onChange={handleChange}
                    placeholder="Escribe la nueva categoría"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-[#E52B36] focus:border-[#E52B36] outline-none"
                    required
                  />
                ) : (
                  <select 
                    name="categoria"
                    value={formData.categoria}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-[#E52B36] focus:border-[#E52B36] outline-none bg-white"
                    required
                  >
                    <option value="" disabled>Selecciona una categoría</option>
                    {existingCategories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subcategoría (Opcional)</label>
                <input 
                  type="text" 
                  name="subcategoria"
                  value={formData.subcategoria || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-[#E52B36] focus:border-[#E52B36] outline-none"
                />
              </div>
            </div>

            {/* Descripción */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
              <textarea 
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-[#E52B36] focus:border-[#E52B36] outline-none resize-none"
              ></textarea>
            </div>

            {/* Archivos */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900 border-b border-gray-200 pb-2">Archivos Multimedia</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Imagen */}
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors">
                  <ImageIcon className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="text-sm font-medium text-gray-700">Portada del Tutorial</span>
                  <label className="mt-2 cursor-pointer bg-white border border-gray-300 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50">
                    Subir Imagen
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                  {formData.imagen && formData.imagen !== '#' && !formData.imagen.includes('unsplash') && (
                    <span className="text-xs text-green-600 mt-2 truncate w-full px-4">✓ Imagen cargada</span>
                  )}
                </div>

                {/* PDF */}
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors">
                  <FileText className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="text-sm font-medium text-gray-700">Documento PDF</span>
                  <label className="mt-2 cursor-pointer bg-white border border-gray-300 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50">
                    Subir PDF
                    <input type="file" accept=".pdf" className="hidden" onChange={handlePdfUpload} />
                  </label>
                   {formData.pdf && formData.pdf !== '#' && (
                    <span className="text-xs text-green-600 mt-2 truncate w-full px-4">✓ PDF cargado</span>
                  )}
                </div>

                {/* Video */}
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors md:col-span-2">
                  <Video className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="text-sm font-medium text-gray-700">Video Instructivo (Opcional)</span>
                  <label className="mt-2 cursor-pointer bg-white border border-gray-300 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50">
                    Subir Video
                    <input type="file" accept="video/*" className="hidden" onChange={handleVideoUpload} />
                  </label>
                   {formData.video && (
                    <span className="text-xs text-green-600 mt-2 truncate w-full px-4">✓ Video cargado</span>
                  )}
                </div>
              </div>
            </div>
            
          </form>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3">
          <button 
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button 
            type="submit"
            form="tutorial-form"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            Guardar Tutorial
          </button>
        </div>
      </div>
    </div>
  );
}