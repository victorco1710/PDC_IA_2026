import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, Download, Copy, Moon, Sun, Loader2, Save, History, 
  CheckCircle, AlertCircle, RefreshCw, BookOpen, GraduationCap,
  Sparkles, Eye, Info, Calendar, User, FileSpreadsheet
} from 'lucide-react';

export default function App() {
  // --- STATE ---
  const [theme, setTheme] = useState('light');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [generatedPDC, setGeneratedPDC] = useState(null);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [copied, setCopied] = useState(false);

  // Form State - Fully customizable including school and district info
  const [formData, setFormData] = useState({
    distrito: 'Riberalta',
    unidadEducativa: '1 de diciembre',
    nivel: 'Primaria',
    anoEscolaridad: '1ro "C"',
    trimestre: 'Segundo Trimestre',
    fechaInicio: '2026-02-02',
    fechaFin: '2026-05-08',
    director: '',
    maestro: '',
    area: 'Comunicación y Lenguaje',
    valor: 'Respeto recíproco y convivencia biocéntrica',
    adaptaciones: ''
  });

  // Semanas State
  const [semanas, setSemanas] = useState([
    { tema: 'La comunicación oral y corporal en la familia y comunidad', actividades: 4 },
    { tema: 'Lectura comprensiva de textos icónicos y del entorno', actividades: 4 },
    { tema: 'Escritura creativa de las vocales en la cotidianidad', actividades: 4 },
    { tema: 'La narración de cuentos y leyendas locales de Riberalta', actividades: 4 },
  ]);

  const documentRef = useRef(null);

  const AREAS = [
    'Comunicación y Lenguaje', 
    'Ciencias Sociales', 
    'Artes Plásticas y Visuales',
    'Educación Física y Deportes', 
    'Educación Musical', 
    'Matemáticas',
    'Técnica Tecnológica', 
    'Ciencias Naturales', 
    'Valores Espirituales Religiones'
  ];

  const OBJETIVO_HOLISTICO = "Fortalecemos la práctica de valores sociocomunitarios y principios ético-morales, en el desarrollo del pensamiento crítico; lectura comprensiva, escritura creativa; el pensamiento lógico matemático, resolución de problemas; a través de la convivencia comunitaria biocéntrica; la sensibilidad en las manifestaciones culturales de arte, música, danza, deporte; el uso adecuado de las Tecnologías de Información y Comunicación, la exploración, experimentación e investigación para contribuir a la educación intracultural, intercultural y plurilingüe del Estado Plurinacional, en complementariedad, diálogo de saberes, conocimientos propios y universales.";

  // --- HANDLERS ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSemanaChange = (index, field, value) => {
    const newSemanas = [...semanas];
    newSemanas[index][field] = value;
    setSemanas(newSemanas);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const generatePDC = async () => {
    // Basic validation
    if (!formData.maestro || !formData.valor || semanas.some(s => !s.tema)) {
      setError("Por favor, completa los campos obligatorios: Maestro/a, Valor del trimestre y todos los Temas de las semanas.");
      return;
    }

    setLoading(true);
    setError(null);

    const apiKey = ""; // Injected by the system runtime

    const prompt = `
      Actúa como un experto en planificación pedagógica curricular del Sistema Educativo Plurinacional de Bolivia.
      Genera un Plan de Desarrollo Curricular (PDC) completo estructurado bajo la Ley 070 Avelino Siñani - Elizardo Pérez.

      CONTEXTO INSTITUCIONAL:
      - Distrito Educativo: ${formData.distrito}
      - Unidad Educativa: ${formData.unidadEducativa}
      - Nivel: ${formData.nivel}, Año de escolaridad: ${formData.anoEscolaridad}
      - Área Curricular: ${formData.area}
      - Valor Sociocomunitario: ${formData.valor}
      - Adaptaciones curriculares: ${formData.adaptaciones || 'Ninguna. Indicar que no se requieren adaptaciones específicas en el aula en este periodo.'}

      PLANIFICACIÓN DETALLADA POR SEMANAS:
      - Semana 1: Tema "${semanas[0].tema}". Genera exactamente ${semanas[0].actividades} actividades metodológicas.
      - Semana 2: Tema "${semanas[1].tema}". Genera exactamente ${semanas[1].actividades} actividades metodológicas.
      - Semana 3: Tema "${semanas[2].tema}". Genera exactamente ${semanas[2].actividades} actividades metodológicas.
      - Semana 4: Tema "${semanas[3].tema}". Genera exactamente ${semanas[3].actividades} actividades metodológicas.

      INSTRUCCIONES METODOLÓGICAS BOLIVIANAS:
      1. Genera un "Objetivo de Aprendizaje" (Objetivo Holístico de aula) articulado con el área, contenidos y el valor trimestral. Debe usar verbos en primera persona del plural (Asumimos, Desarrollamos, Analizamos, etc.).
      2. Para cada semana, divide las actividades según los momentos metodológicos (Práctica, Teoría, Valoración y Producción) sumando el total exacto solicitado. Deben ser realistas para niños de 1ro de Primaria.
      3. Proporciona una lista detallada de Recursos (analógicos, para la vida, de producción de conocimientos, TICs).
      4. Genera criterios de evaluación claros en:
         - SER: Práctica de valores socio-comunitarios articulados a la temática y el valor indicado (${formData.valor}).
         - SABER: Comprensión cognitiva de los contenidos.
         - HACER: Habilidades prácticas, destrezas, manipulación y aplicación.
      5. Genera estrategias de adaptaciones curriculares en base al campo "adaptaciones" si se provee información, sino, provee lineamientos universales de inclusión.

      FORMATO DE RETORNO (DEBE SER JSON PURO, SIN CODE BLOCKS DE MARKDOWN NI EXPLICACIONES EXTRA):
      {
        "objetivo_aprendizaje": "...",
        "semanas": [
          {
            "numero": 1,
            "tema": "...",
            "momentos": {
              "practica": ["..."],
              "teoria": ["..."],
              "valoracion": ["..."],
              "produccion": ["..."]
            }
          },
          {
            "numero": 2,
            "tema": "...",
            "momentos": {
              "practica": ["..."],
              "teoria": ["..."],
              "valoracion": ["..."],
              "produccion": ["..."]
            }
          },
          {
            "numero": 3,
            "tema": "...",
            "momentos": {
              "practica": ["..."],
              "teoria": ["..."],
              "valoracion": ["..."],
              "produccion": ["..."]
            }
          },
          {
            "numero": 4,
            "tema": "...",
            "momentos": {
              "practica": ["..."],
              "teoria": ["..."],
              "valoracion": ["..."],
              "produccion": ["..."]
            }
          }
        ],
        "recursos": ["...", "...", "...", "..."],
        "periodos": "32 Periodos (8 por semana)",
        "criterios": {
          "ser": ["..."],
          "saber": ["..."],
          "hacer": ["..."]
        },
        "adaptaciones_generadas": "..."
      }
    `;

    try {
      let resultText = "";
      
      const fetchWithRetry = async (retries = 5, delay = 1000) => {
        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                responseMimeType: "application/json",
              }
            })
          });

          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
          const data = await response.json();
          return data.candidates[0].content.parts[0].text;
        } catch (err) {
          if (retries > 0) {
            await new Promise(res => setTimeout(res, delay));
            return fetchWithRetry(retries - 1, delay * 2);
          } else {
            throw err;
          }
        }
      };

      resultText = await fetchWithRetry();
      
      const cleanedJson = resultText.replace(/```json\n/g, '').replace(/```\n/g, '').replace(/```/g, '').trim();
      const parsedData = JSON.parse(cleanedJson);
      
      const newPdcEntry = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        formData: { ...formData },
        semanas: [ ...semanas ],
        result: parsedData
      };

      setGeneratedPDC(newPdcEntry);
      setHistory(prev => [newPdcEntry, ...prev]);

    } catch (err) {
      console.error("Error generating PDC:", err);
      setError("Ocurrió un error al estructurar el PDC con la Inteligencia Artificial. Por favor verifica los datos e intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  const exportToWord = () => {
    if (!documentRef.current) return;

    const htmlContent = documentRef.current.innerHTML;
    
    const template = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>Plan de Desarrollo Curricular 2026</title>
        <style>
          body { font-family: 'Arial', sans-serif; font-size: 10pt; line-height: 1.3; }
          table { border-collapse: collapse; width: 100%; margin-bottom: 20px; }
          th, td { border: 1px solid #000000; padding: 6px; vertical-align: top; text-align: left; }
          th { background-color: #f2f2f2; font-weight: bold; font-size: 10pt; }
          h1, h2, h3, h4 { text-align: center; margin-top: 5px; margin-bottom: 5px; }
          .title-container { text-align: center; font-weight: bold; margin-bottom: 15px; }
          .section-title { font-weight: bold; margin-top: 15px; margin-bottom: 5px; text-decoration: underline; }
          .bold { font-weight: bold; }
          ul { margin-top: 2px; margin-bottom: 6px; padding-left: 15px; }
          li { margin-bottom: 3px; }
          .moment-title { font-weight: bold; font-style: italic; margin-top: 4px; margin-bottom: 2px; display: block; text-decoration: underline; }
        </style>
      </head>
      <body>
        ${htmlContent}
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', template], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `PDC_Trimestre_${formData.area.replace(/\s+/g, '_')}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = () => {
    if (!documentRef.current) return;
    const text = documentRef.current.innerText;
    
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Error al copiar: ', err);
    }
    document.body.removeChild(textArea);
  };

  const loadHistoryItem = (item) => {
    setFormData(item.formData);
    setSemanas(item.semanas);
    setGeneratedPDC(item);
    setShowHistory(false);
  };

  const isDark = theme === 'dark';
  const bgClass = isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50/70 text-slate-800';
  const cardClass = isDark ? 'bg-slate-900 border-slate-800 shadow-2xl' : 'bg-white border-slate-200/80 shadow-md';
  const inputClass = isDark ? 'bg-slate-800 border-slate-700 text-white focus:ring-blue-500/50 focus:border-blue-500' : 'bg-white border-slate-200 text-slate-900 focus:ring-blue-500/50 focus:border-blue-500';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${bgClass} font-sans pb-16`}>
      {/* HEADER */}
      <header className={`${isDark ? 'bg-slate-900/95 border-b border-slate-800' : 'bg-white/95 border-b border-slate-200/80'} backdrop-blur-sm sticky top-0 z-50 transition-colors`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg shadow-md">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-300">
                PDC Gen IA 2026
              </h1>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Planificación Curricular SEP Bolivia</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setShowHistory(!showHistory)}
              className={`p-2 rounded-lg flex items-center gap-1.5 text-xs font-semibold border transition-all ${isDark ? 'border-slate-800 hover:bg-slate-800 text-slate-300' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
              title="Historial de planificaciones"
            >
              <History className="w-4 h-4 text-blue-500" />
              <span className="hidden sm:inline">Historial ({history.length})</span>
            </button>
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-lg border transition-all ${isDark ? 'border-slate-800 hover:bg-slate-800 text-yellow-400' : 'border-slate-200 hover:bg-slate-50 text-slate-600'}`}
              aria-label="Cambiar Tema"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-col lg:flex-row gap-8">
        
        {/* LEFT COLUMN: CONFIGURATION FORM */}
        <div className="w-full lg:w-5/12 xl:w-4/12 flex flex-col gap-6 relative">
          
          {/* History Overlay */}
          {showHistory && (
            <div className={`absolute inset-0 z-20 p-5 rounded-2xl border ${cardClass} overflow-y-auto transition-all`}>
              <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h3 className="font-bold text-base flex items-center gap-1.5">
                  <History className="w-4 h-4 text-blue-500" /> Historial de Planes
                </h3>
                <button 
                  onClick={() => setShowHistory(false)} 
                  className="text-xs text-red-500 font-bold hover:underline"
                >
                  Cerrar
                </button>
              </div>
              {history.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-700 mb-2" />
                  <p className="text-xs text-slate-500">No hay planes generados aún en esta sesión.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {history.map(item => (
                    <div 
                      key={item.id} 
                      onClick={() => loadHistoryItem(item)}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${isDark ? 'border-slate-800 bg-slate-950 hover:bg-slate-800' : 'border-slate-100 bg-slate-50 hover:bg-blue-50/50'}`}
                    >
                      <p className="font-bold text-xs truncate text-blue-600 dark:text-blue-400">{item.formData.area}</p>
                      <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 mt-1 truncate">Tema 1: {item.semanas[0]?.tema}</p>
                      <p className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {item.date}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Form Card */}
          <div className={`rounded-2xl border p-6 transition-colors ${cardClass}`}>
            <h2 className="text-base font-bold flex items-center gap-2 mb-5 border-b pb-3 text-slate-800 dark:text-slate-100">
              <FileSpreadsheet className="w-5 h-5 text-blue-500" />
              Estructura Referencial PDC
            </h2>

            <div className="space-y-4">
              
              {/* EDITABLE INSTITUTIONAL FIELDS (Fix & Feature Update) */}
              <div className="p-3 bg-blue-50/30 dark:bg-slate-900/40 rounded-xl border border-blue-100/40 dark:border-slate-800 grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-1">DISTRITO</label>
                  <input 
                    type="text" 
                    name="distrito" 
                    value={formData.distrito} 
                    onChange={handleInputChange} 
                    className={`w-full rounded-lg border px-2 py-1 text-xs font-semibold transition-all focus:outline-none ${inputClass}`} 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-1">UNIDAD EDUCATIVA</label>
                  <input 
                    type="text" 
                    name="unidadEducativa" 
                    value={formData.unidadEducativa} 
                    onChange={handleInputChange} 
                    className={`w-full rounded-lg border px-2 py-1 text-xs font-semibold transition-all focus:outline-none ${inputClass}`} 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-1">NIVEL</label>
                  <input 
                    type="text" 
                    name="nivel" 
                    value={formData.nivel} 
                    onChange={handleInputChange} 
                    className={`w-full rounded-lg border px-2 py-1 text-xs font-semibold transition-all focus:outline-none ${inputClass}`} 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-1">AÑO DE ESCOLARIDAD</label>
                  <input 
                    type="text" 
                    name="anoEscolaridad" 
                    value={formData.anoEscolaridad} 
                    onChange={handleInputChange} 
                    className={`w-full rounded-lg border px-2 py-1 text-xs font-semibold transition-all focus:outline-none ${inputClass}`} 
                  />
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-slate-500">Trimestre Escolar</label>
                  <select 
                    name="trimestre" 
                    value={formData.trimestre} 
                    onChange={handleInputChange} 
                    className={`w-full rounded-lg border p-2 text-xs font-medium transition-all focus:outline-none ${inputClass}`}
                  >
                    <option>Primer Trimestre</option>
                    <option>Segundo Trimestre</option>
                    <option>Tercer Trimestre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 text-slate-500">Área de Saberes y Conocimiento</label>
                  <select 
                    name="area" 
                    value={formData.area} 
                    onChange={handleInputChange} 
                    className={`w-full rounded-lg border p-2 text-xs font-medium transition-all focus:outline-none ${inputClass}`}
                  >
                    {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-slate-500">Fecha Inicio</label>
                  <input 
                    type="date" 
                    name="fechaInicio" 
                    value={formData.fechaInicio} 
                    onChange={handleInputChange} 
                    className={`w-full rounded-lg border p-2 text-xs font-medium transition-all focus:outline-none ${inputClass}`} 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 text-slate-500">Fecha Fin</label>
                  <input 
                    type="date" 
                    name="fechaFin" 
                    value={formData.fechaFin} 
                    onChange={handleInputChange} 
                    className={`w-full rounded-lg border p-2 text-xs font-medium transition-all focus:outline-none ${inputClass}`} 
                  />
                </div>
              </div>

              {/* Teacher and Director */}
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-slate-500">
                    Maestro/a <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text" 
                    name="maestro" 
                    value={formData.maestro} 
                    onChange={handleInputChange} 
                    placeholder="Nombre del Docente" 
                    className={`w-full rounded-lg border p-2 text-xs transition-all focus:outline-none ${inputClass}`} 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 text-slate-500">Director/a de U.E.</label>
                  <input 
                    type="text" 
                    name="director" 
                    value={formData.director} 
                    onChange={handleInputChange} 
                    placeholder="Nombre del Director/a" 
                    className={`w-full rounded-lg border p-2 text-xs transition-all focus:outline-none ${inputClass}`} 
                  />
                </div>
              </div>

              {/* Valor Sociocomunitario */}
              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-500">
                  Valor Sociocomunitario del Trimestre <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  name="valor" 
                  value={formData.valor} 
                  onChange={handleInputChange} 
                  placeholder="Ej. Honestidad, Respeto, Solidaridad" 
                  className={`w-full rounded-lg border p-2 text-xs transition-all focus:outline-none ${inputClass}`} 
                />
              </div>

              {/* Semanas Planificadas */}
              <div className="pt-3 border-t border-dashed border-slate-200 dark:border-slate-800">
                <h3 className="font-bold text-xs mb-3 text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Temas Generativos por Semana
                </h3>
                <div className="space-y-2">
                  {semanas.map((sem, idx) => (
                    <div key={idx} className={`p-2.5 rounded-lg border transition-colors ${isDark ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50/50 border-slate-100'}`}>
                      <div className="flex gap-2">
                        <div className="flex-1">
                          <label className="block text-[10px] font-bold text-slate-400 mb-0.5">Tema Semana {idx + 1}</label>
                          <input 
                            type="text" 
                            value={sem.tema} 
                            onChange={(e) => handleSemanaChange(idx, 'tema', e.target.value)} 
                            placeholder="Contenido oficial"
                            className={`w-full rounded-md border px-2 py-1 text-xs transition-all focus:outline-none ${inputClass}`} 
                          />
                        </div>
                        <div className="w-16">
                          <label className="block text-[10px] font-bold text-slate-400 mb-0.5 text-center" title="Número total de actividades formativas">Activ.</label>
                          <input 
                            type="number" 
                            min="1" max="8" 
                            value={sem.actividades} 
                            onChange={(e) => handleSemanaChange(idx, 'actividades', parseInt(e.target.value) || 1)} 
                            className={`w-full rounded-md border py-1 text-xs text-center transition-all focus:outline-none ${inputClass}`} 
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Adaptaciones Curriculares */}
              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-500">Adaptaciones Curriculares (Opcional)</label>
                <textarea 
                  name="adaptaciones" 
                  value={formData.adaptaciones} 
                  onChange={handleInputChange} 
                  placeholder="Ej. Dislexia: Mayor apoyo gráfico y lecturas de corta extensión..." 
                  rows="2"
                  className={`w-full rounded-lg border p-2 text-xs resize-none transition-all focus:outline-none ${inputClass}`} 
                ></textarea>
              </div>

              {/* Error Alert */}
              {error && (
                <div className="p-3 bg-red-500/10 border-l-4 border-red-500 text-red-600 dark:text-red-400 text-xs rounded-lg flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                onClick={generatePDC}
                disabled={loading}
                className="w-full mt-2 py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Estructurando Planificación...</span>
                  </>
                ) : (
                  <>
                    <BookOpen className="w-4 h-4" />
                    <span>Generar Planificación Curricular</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PREVIEW */}
        <div className="w-full lg:w-7/12 xl:w-8/12 flex flex-col">
          
          {/* Action Bar */}
          <div className={`mb-4 p-3 rounded-xl flex flex-wrap justify-between items-center gap-3 border transition-colors ${cardClass}`}>
            <span className="font-bold text-xs flex items-center gap-2 text-slate-700 dark:text-slate-200">
              <Eye className="w-4 h-4 text-emerald-500" />
              Vista Previa Pedagógica (Formato Oficial 2026)
            </span>
            <div className="flex gap-2">
              <button 
                onClick={copyToClipboard}
                disabled={!generatedPDC}
                className={`flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                  !generatedPDC ? 'opacity-40 cursor-not-allowed text-slate-400 border-slate-200 dark:border-slate-800' : 
                  copied ? 'bg-emerald-500 text-white border-emerald-500' :
                  isDark ? 'border-slate-800 hover:bg-slate-800 text-slate-300' : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                }`}
              >
                <Copy className="w-3.5 h-3.5" /> 
                {copied ? '¡Copiado!' : 'Copiar Texto'}
              </button>
              <button 
                onClick={exportToWord}
                disabled={!generatedPDC}
                className={`flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                  !generatedPDC ? 'opacity-40 cursor-not-allowed text-slate-400 border-slate-200 dark:border-slate-800' : 
                  'bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:border-blue-700 shadow-sm'
                }`}
              >
                <Download className="w-3.5 h-3.5" /> Descargar Word (.doc)
              </button>
            </div>
          </div>

          {/* Document Content Box */}
          <div className={`flex-1 rounded-2xl shadow-xl border overflow-hidden transition-colors ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'}`}>
            <div className="w-full h-full p-6 sm:p-10 overflow-auto max-h-[80vh]" style={{ minHeight: '620px' }}>
              
              {!generatedPDC && !loading && (
                <div className="h-full py-24 flex flex-col items-center justify-center text-center opacity-60">
                  <div className="p-4 bg-blue-50 dark:bg-slate-800 rounded-full mb-4 text-blue-500">
                    <FileText className="w-12 h-12" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Planificador listo para diseñar</h3>
                  <p className="text-xs text-slate-400 max-w-sm mt-1.5">
                    Completa los datos de la cabecera, maestro, valor trimestral y presiona generar para estructurar con Inteligencia Artificial.
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-[11px] text-slate-400 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-200/60 dark:border-slate-850">
                    <Info className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    <span>Se apega al formato pedagógico formal del distrito escolar ingresado.</span>
                  </div>
                </div>
              )}

              {loading && (
                <div className="h-full py-24 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                  <h3 className="text-base font-bold animate-pulse text-indigo-600 dark:text-indigo-400">Analizando matrices metodológicas...</h3>
                  <p className="text-xs text-slate-400 max-w-xs mt-1.5">
                    Generando criterios de evaluación SER, SABER, HACER y distribuyendo actividades en momentos de Práctica, Teoría, Valoración y Producción.
                  </p>
                </div>
              )}

              {/* BOLIVIAN PDC RENDER AREA */}
              <div 
                ref={documentRef} 
                id="pdc-document" 
                className={`text-[11px] leading-relaxed tracking-wide ${isDark ? 'text-slate-200' : 'text-black'} ${!generatedPDC || loading ? 'hidden' : 'block'}`}
                style={{ fontFamily: 'Arial, sans-serif' }}
              >
                {generatedPDC && (
                  <>
                    <h3 style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '13pt', marginBottom: '14px', lineHeight: '1.4' }}>
                      EDUCACIÓN PRIMARIA COMUNITARIA VOCACIONAL<br/>
                      PLAN DE DESARROLLO CURRICULAR Nº 1<br/>
                      GESTIÓN ACADÉMICA 2026
                    </h3>

                    {/* 1. DATOS REFERENCIALES */}
                    <div style={{ marginBottom: '18px' }}>
                      <p style={{ fontWeight: 'bold', fontSize: '11pt', textDecoration: 'underline', marginBottom: '8px' }}>1. DATOS REFERENCIALES</p>
                      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '12px', fontSize: '10px' }}>
                        <tbody>
                          <tr>
                            <td style={{ border: '1px solid #000', padding: '5px', fontWeight: 'bold', width: '25%' }}>Distrito educativo</td>
                            <td style={{ border: '1px solid #000', padding: '5px', width: '25%' }}>{formData.distrito}</td>
                            <td style={{ border: '1px solid #000', padding: '5px', fontWeight: 'bold', width: '25%' }}>Unidad educativa</td>
                            <td style={{ border: '1px solid #000', padding: '5px', width: '25%' }}>{formData.unidadEducativa}</td>
                          </tr>
                          <tr>
                            <td style={{ border: '1px solid #000', padding: '5px', fontWeight: 'bold' }}>Nivel</td>
                            <td style={{ border: '1px solid #000', padding: '5px' }}>{formData.nivel}</td>
                            <td style={{ border: '1px solid #000', padding: '5px', fontWeight: 'bold' }}>Año de escolaridad</td>
                            <td style={{ border: '1px solid #000', padding: '5px' }}>{formData.anoEscolaridad}</td>
                          </tr>
                          <tr>
                            <td style={{ border: '1px solid #000', padding: '5px', fontWeight: 'bold' }}>Director/a</td>
                            <td style={{ border: '1px solid #000', padding: '5px' }}>{generatedPDC.formData.director || 'Lic. Director UE'}</td>
                            <td style={{ border: '1px solid #000', padding: '5px', fontWeight: 'bold' }}>Maestro/a</td>
                            <td style={{ border: '1px solid #000', padding: '5px' }}>{generatedPDC.formData.maestro}</td>
                          </tr>
                          <tr>
                            <td style={{ border: '1px solid #000', padding: '5px', fontWeight: 'bold' }}>Áreas</td>
                            <td colSpan="3" style={{ border: '1px solid #000', padding: '5px' }}>{generatedPDC.formData.area}</td>
                          </tr>
                          <tr>
                            <td style={{ border: '1px solid #000', padding: '5px', fontWeight: 'bold' }}>Trimestre</td>
                            <td style={{ border: '1px solid #000', padding: '5px' }}>{generatedPDC.formData.trimestre.toUpperCase()}</td>
                            <td style={{ border: '1px solid #000', padding: '5px', fontWeight: 'bold' }}>Fecha</td>
                            <td style={{ border: '1px solid #000', padding: '5px' }}>
                              Del: {generatedPDC.formData.fechaInicio ? new Date(generatedPDC.formData.fechaInicio).toLocaleDateString('es-BO') : '...'} al: {generatedPDC.formData.fechaFin ? new Date(generatedPDC.formData.fechaFin).toLocaleDateString('es-BO') : '...'}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* 2. DESARROLLO */}
                    <div style={{ marginBottom: '18px' }}>
                      <p style={{ fontWeight: 'bold', fontSize: '11pt', textDecoration: 'underline', marginBottom: '8px' }}>2. DESARROLLO</p>
                      <p style={{ fontWeight: 'bold', marginBottom: '4px' }}>Objetivo holístico de nivel:</p>
                      <p style={{ textAlign: 'justify', marginBottom: '16px', fontSize: '10px', color: '#444444', fontStyle: 'italic', paddingLeft: '8px', borderLeft: '3px solid #ccc' }}>
                        {OBJETIVO_HOLISTICO}
                      </p>
                    </div>

                    {/* MAIN PEDAGOGICAL MATRIX TABLE */}
                    <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #000', fontSize: '9px' }}>
                      <thead>
                        <tr>
                          <th colSpan="6" style={{ border: '1px solid #000', padding: '6px', textAlign: 'left', backgroundColor: '#f2f2f2', fontWeight: 'bold', fontSize: '10px' }}>
                            ÁREA DE SABERES Y CONOCIMIENTO: {generatedPDC.formData.area.toUpperCase()}
                          </th>
                        </tr>
                        <tr style={{ backgroundColor: '#eeeeee', textAlign: 'center', fontWeight: 'bold' }}>
                          <th style={{ border: '1px solid #000', padding: '6px', width: '16%' }}>Objetivo de aprendizaje</th>
                          <th style={{ border: '1px solid #000', padding: '6px', width: '16%' }}>Contenidos</th>
                          <th style={{ border: '1px solid #000', padding: '6px', width: '38%' }}>Momentos del proceso formativo</th>
                          <th style={{ border: '1px solid #000', padding: '6px', width: '12%' }}>Recursos</th>
                          <th style={{ border: '1px solid #000', padding: '6px', width: '6%' }}>Periodos</th>
                          <th style={{ border: '1px solid #000', padding: '6px', width: '12%' }}>Criterios de evaluación</th>
                        </tr>
                      </thead>
                      <tbody>
                        {/* FIRST ROW WITH OBJECTIVE & GLOBAL COLUMNS */}
                        <tr>
                          <td rowSpan="4" style={{ border: '1px solid #000', padding: '6px', verticalAlign: 'top', textAlign: 'justify' }}>
                            <p style={{ fontWeight: 'bold', marginBottom: '4px', textDecoration: 'underline' }}>Objetivo Holístico de Aula:</p>
                            {generatedPDC.result.objetivo_aprendizaje}
                          </td>
                          
                          {/* WEEK 1 CONTENT */}
                          <td style={{ border: '1px solid #000', padding: '6px', verticalAlign: 'top' }}>
                            <strong style={{ textDecoration: 'underline' }}>Semana 1</strong><br/>{generatedPDC.result.semanas[0]?.tema}
                          </td>
                          
                          {/* WEEK 1 METHODOLOGY */}
                          <td style={{ border: '1px solid #000', padding: '6px', verticalAlign: 'top' }}>
                            {generatedPDC.result.semanas[0]?.momentos && (
                              <>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#1d4ed8' }}>PRÁCTICA:</span>
                                <ul style={{ margin: '0 0 6px 0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[0].momentos.practica?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#b45309' }}>TEORÍA:</span>
                                <ul style={{ margin: '0 0 6px 0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[0].momentos.teoria?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#047857' }}>VALORACIÓN:</span>
                                <ul style={{ margin: '0 0 6px 0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[0].momentos.valoracion?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#6d28d9' }}>PRODUCCIÓN:</span>
                                <ul style={{ margin: '0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[0].momentos.produccion?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                              </>
                            )}
                          </td>

                          {/* RECURSOS ROWSPAN */}
                          <td rowSpan="4" style={{ border: '1px solid #000', padding: '6px', verticalAlign: 'top' }}>
                            <ul style={{ margin: '0', paddingLeft: '10px' }}>
                              {generatedPDC.result.recursos?.map((rec, i) => <li key={i} style={{ marginBottom: '4px' }}>- {rec}</li>)}
                            </ul>
                          </td>

                          {/* PERIODS ROWSPAN */}
                          <td rowSpan="4" style={{ border: '1px solid #000', padding: '6px', verticalAlign: 'top', textAlign: 'center', fontWeight: 'bold' }}>
                            {generatedPDC.result.periodos}
                          </td>

                          {/* CRITERIAS ROWSPAN */}
                          <td rowSpan="4" style={{ border: '1px solid #000', padding: '6px', verticalAlign: 'top' }}>
                            <p style={{ fontWeight: 'bold', margin: '0 0 3px 0', color: '#b91c1c', textDecoration: 'underline' }}>SER:</p>
                            <ul style={{ margin: '0 0 8px 0', paddingLeft: '10px' }}>
                              {generatedPDC.result.criterios?.ser?.map((crit, i) => <li key={i} style={{ marginBottom: '3px' }}>- {crit}</li>)}
                            </ul>
                            <p style={{ fontWeight: 'bold', margin: '0 0 3px 0', color: '#1e3a8a', textDecoration: 'underline' }}>SABER:</p>
                            <ul style={{ margin: '0 0 8px 0', paddingLeft: '10px' }}>
                              {generatedPDC.result.criterios?.saber?.map((crit, i) => <li key={i} style={{ marginBottom: '3px' }}>- {crit}</li>)}
                            </ul>
                            <p style={{ fontWeight: 'bold', margin: '0 0 3px 0', color: '#064e3b', textDecoration: 'underline' }}>HACER:</p>
                            <ul style={{ margin: '0', paddingLeft: '10px' }}>
                              {generatedPDC.result.criterios?.hacer?.map((crit, i) => <li key={i} style={{ marginBottom: '3px' }}>- {crit}</li>)}
                            </ul>
                          </td>
                        </tr>

                        {/* WEEK 2 */}
                        <tr>
                          <td style={{ border: '1px solid #000', padding: '6px', verticalAlign: 'top' }}>
                            <strong style={{ textDecoration: 'underline' }}>Semana 2</strong><br/>{generatedPDC.result.semanas[1]?.tema}
                          </td>
                          <td style={{ border: '1px solid #000', padding: '6px', verticalAlign: 'top' }}>
                            {generatedPDC.result.semanas[1]?.momentos && (
                              <>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#1d4ed8' }}>PRÁCTICA:</span>
                                <ul style={{ margin: '0 0 6px 0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[1].momentos.practica?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#b45309' }}>TEORÍA:</span>
                                <ul style={{ margin: '0 0 6px 0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[1].momentos.teoria?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#047857' }}>VALORACIÓN:</span>
                                <ul style={{ margin: '0 0 6px 0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[1].momentos.valoracion?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#6d28d9' }}>PRODUCCIÓN:</span>
                                <ul style={{ margin: '0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[1].momentos.produccion?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                              </>
                            )}
                          </td>
                        </tr>

                        {/* WEEK 3 */}
                        <tr>
                          <td style={{ border: '1px solid #000', padding: '6px', verticalAlign: 'top' }}>
                            <strong style={{ textDecoration: 'underline' }}>Semana 3</strong><br/>{generatedPDC.result.semanas[2]?.tema}
                          </td>
                          <td style={{ border: '1px solid #000', padding: '6px', verticalAlign: 'top' }}>
                            {generatedPDC.result.semanas[2]?.momentos && (
                              <>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#1d4ed8' }}>PRÁCTICA:</span>
                                <ul style={{ margin: '0 0 6px 0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[2].momentos.practica?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#b45309' }}>TEORÍA:</span>
                                <ul style={{ margin: '0 0 6px 0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[2].momentos.teoria?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#047857' }}>VALORACIÓN:</span>
                                <ul style={{ margin: '0 0 6px 0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[2].momentos.valoracion?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#6d28d9' }}>PRODUCCIÓN:</span>
                                <ul style={{ margin: '0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[2].momentos.produccion?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                              </>
                            )}
                          </td>
                        </tr>

                        {/* WEEK 4 */}
                        <tr>
                          <td style={{ border: '1px solid #000', padding: '6px', verticalAlign: 'top' }}>
                            <strong style={{ textDecoration: 'underline' }}>Semana 4</strong><br/>{generatedPDC.result.semanas[3]?.tema}
                          </td>
                          <td style={{ border: '1px solid #000', padding: '6px', verticalAlign: 'top' }}>
                            {generatedPDC.result.semanas[3]?.momentos && (
                              <>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#1d4ed8' }}>PRÁCTICA:</span>
                                <ul style={{ margin: '0 0 6px 0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[3].momentos.practica?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#b45309' }}>TEORÍA:</span>
                                <ul style={{ margin: '0 0 6px 0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[3].momentos.teoria?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#047857' }}>VALORACIÓN:</span>
                                <ul style={{ margin: '0 0 6px 0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[3].momentos.valoracion?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                                <span className="moment-title" style={{ fontWeight: 'bold', display: 'block', color: '#6d28d9' }}>PRODUCCIÓN:</span>
                                <ul style={{ margin: '0', paddingLeft: '12px' }}>
                                  {generatedPDC.result.semanas[3].momentos.produccion?.map((act, i) => <li key={i} style={{ marginBottom: '2px' }}>• {act}</li>)}
                                </ul>
                              </>
                            )}
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    {/* ADAPTACIONES CURRICULARES */}
                    <div style={{ marginTop: '16px', padding: '8px', border: '1px solid #000', fontSize: '9.5px', backgroundColor: '#fafafa' }}>
                      <p style={{ fontWeight: 'bold', textDecoration: 'underline', margin: '0 0 4px 0' }}>
                        ADAPTACIONES CURRICULARES (Estudiantes con dificultades de aprendizaje u otros ritmos distintos):
                      </p>
                      <p style={{ textAlign: 'justify', margin: '0' }}>
                        {generatedPDC.result.adaptaciones_generadas}
                      </p>
                    </div>

                    {/* SIGNATURE FIELDS */}
                    <div style={{ marginTop: '45px', display: 'flex', justifyContent: 'space-between', padding: '0 30px' }}>
                      <div style={{ textAlign: 'center', width: '40%' }}>
                        <div style={{ borderTop: '1px solid #000', width: '100%', marginBottom: '4px' }}></div>
                        <p style={{ fontSize: '9px', fontWeight: 'bold', margin: '0' }}>FIRMA MAESTRO/A</p>
                        <p style={{ fontSize: '8px', margin: '2px 0 0 0', color: '#555' }}>
                          {generatedPDC.formData.maestro || 'Docente de Grado'}
                        </p>
                      </div>
                      <div style={{ textAlign: 'center', width: '40%' }}>
                        <div style={{ borderTop: '1px solid #000', width: '100%', marginBottom: '4px' }}></div>
                        <p style={{ fontSize: '9px', fontWeight: 'bold', margin: '0' }}>FIRMA DIRECTOR/A</p>
                        <p style={{ fontSize: '8px', margin: '2px 0 0 0', color: '#555' }}>
                          {generatedPDC.formData.director || 'Dirección de la U.E.'}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}