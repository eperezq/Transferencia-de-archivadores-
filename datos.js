
```javascript
// ==========================================
// DATOS INICIALES DEL PROYECTO (EXTERNOS)
// Archivo: datos.js
// ==========================================

window.DEFAULT_COLORS = [
    { name: 'Rosado', hex: '#ec4899' },
    { name: 'Amarillo', hex: '#eab308' },
    { name: 'Azul', hex: '#2563eb' },
    { name: 'Verde', hex: '#16a34a' },
    { name: 'Celeste', hex: '#0ea5e9' },
    { name: 'Naranja', hex: '#f97316' },
    { name: 'Blanco', hex: '#94a3b8' },
    { name: 'Rojo', hex: '#dc2626' }
];

window.SAMPLE_RECORDS = [
    // AÑO 2025
    { id: 'r25_01', numArchivador: '01', color: '', anio: '2025', tipoDocumento: 'Emitido Reporte', folioInicio: '1', folioFin: '566', fechaInicio: '17/07/2025', fechaFin: '13/10/2025', folios: 566, custom: {} },
    { id: 'r25_02', numArchivador: '02', color: '', anio: '2025', tipoDocumento: 'Emitido Reporte Informe', folioInicio: '1', folioFin: '444', fechaInicio: '23/10/2025', fechaFin: '31/12/2025', folios: 444, custom: {} },
    { id: 'r25_03', numArchivador: '03', color: '', anio: '2025', tipoDocumento: 'Memorando Interno múltiple', folioInicio: '1', folioFin: '352', fechaInicio: '25/04/2025', fechaFin: '14/11/2025', folios: 352, custom: {} },
    { id: 'r25_04', numArchivador: '04', color: '', anio: '2025', tipoDocumento: '', folioInicio: '', folioFin: '', fechaInicio: '', fechaFin: '', folios: 0, custom: {} },
    { id: 'r25_05', numArchivador: '05', color: '', anio: '2025', tipoDocumento: 'Manifiesto de Pasajero y hoja de Ruta', folioInicio: '1', folioFin: '220', fechaInicio: '14/04/2025', fechaFin: '31/12/2025', folios: 220, custom: {} },
    { id: 'r25_06', numArchivador: '06', color: '', anio: '2025', tipoDocumento: 'Documento Interno UCA, UO, UIO, UL', folioInicio: '1', folioFin: '102', fechaInicio: '26/02/2024', fechaFin: '24/07/2025', folios: 102, custom: {} },
    { id: 'r25_07', numArchivador: '07', color: '', anio: '2025', tipoDocumento: 'Documento Recibido memorando, múltiple', folioInicio: '1', folioFin: '465', fechaInicio: '22/11/2024', fechaFin: '31/12/2025', folios: 465, custom: {} },
    // AÑO 2026
    { id: 'r26_01i', numArchivador: '01-I', color: '', anio: '2026', tipoDocumento: 'Reportes', folioInicio: '1', folioFin: '549', fechaInicio: '19/02/2026', fechaFin: '15/05/2026', folios: 549, custom: {} },
    { id: 'r26_01ii', numArchivador: '01-II', color: '', anio: '2026', tipoDocumento: 'Reportes', folioInicio: '1', folioFin: '564', fechaInicio: '19/05/2026', fechaFin: '01/10/2026', folios: 564, custom: {} },
    { id: 'r26_02', numArchivador: '02', color: '', anio: '2026', tipoDocumento: 'Internos, M. Interno, memorando, rol de turno', folioInicio: '1', folioFin: '170', fechaInicio: '05/01/2026', fechaFin: '11/02/2026', folios: 170, custom: {} },
    { id: 'r26_03', numArchivador: '03', color: '', anio: '2026', tipoDocumento: 'Memorando múltiple', folioInicio: '1', folioFin: '256', fechaInicio: '05/01/2026', fechaFin: '18/03/2026', folios: 256, custom: {} },
    { id: 'r26_04', numArchivador: '04', color: '', anio: '2026', tipoDocumento: 'D. Internos: UGA, UO, UUB, UIE, UII, USO, Reportes Arch.', folioInicio: '1', folioFin: '116', fechaInicio: '08/01/2026', fechaFin: '14/05/2026', folios: 116, custom: {} },
    { id: 'r26_05', numArchivador: '05', color: '', anio: '2026', tipoDocumento: 'Recibido Reporte informe, Resoluciones', folioInicio: '1', folioFin: '260', fechaInicio: '03/12/2025', fechaFin: '15/05/2026', folios: 260, custom: {} },
    { id: 'r26_06', numArchivador: '06', color: '', anio: '2026', tipoDocumento: 'Documentos Emitidos manifiestos', folioInicio: '1', folioFin: '239', fechaInicio: '02/01/2026', fechaFin: '08/04/2026', folios: 239, custom: {} }
];

window.SAMPLE_OBSERVATIONS = [
    // AÑO 2025
    { id: 'o25_1', numArchivador: '01', color: 'Rosado', anio: '2025', text: 'Faltan 257-258-259-261 / Repetido: 304.' },
    { id: 'o25_2', numArchivador: '03', color: '', anio: '2025', text: 'Faltan 99-100-101-102-103-104-105.' },
    { id: 'o25_3', numArchivador: '01', color: 'Amarillo', anio: '2025', text: 'Repetido 86.' },
    { id: 'o25_4', numArchivador: '03', color: 'Amarillo', anio: '2025', text: 'Hay dos bloques, inicia del 1-218, el folio 61 se duplica, falta el folio 139. Del bloque 209-352 falta el folio 350.' },
    { id: 'o25_5', numArchivador: '07', color: '', anio: '2025', text: 'Hoja no escrita entre folio 171-170.' },
    { id: 'o25_6', numArchivador: '07', color: '', anio: '2025', text: '30 hojas foliado entre 425 y 426.' },
    { id: 'o25_7', numArchivador: '07', color: '', anio: '2025', text: '5 hojas foliado entre 426 y 427.' },
    { id: 'o25_8', numArchivador: '07', color: '', anio: '2025', text: '6 hojas incluidos entre 430 y 429.' },
    { id: 'o25_9', numArchivador: '07', color: '', anio: '2025', text: '6 hojas incluidos entre 437 y 438.' },
    { id: 'o25_10', numArchivador: '07', color: '', anio: '2025', text: '2 hojas incluidos entre 439 y 440.' },
    // AÑO 2026
    { id: 'o26_1', numArchivador: '02', color: '', anio: '2026', text: 'Hoja no foliada número 87 (Falta foliar).' },
    { id: 'o26_2', numArchivador: '03', color: '', anio: '2026', text: '3 hojas entre 87-88.' },
    { id: 'o26_3', numArchivador: '03', color: '', anio: '2026', text: '2 hojas entre 98-99.' },
    { id: 'o26_4', numArchivador: '03', color: '', anio: '2026', text: '6 hojas entre 102-103.' },
    { id: 'o26_5', numArchivador: '03', color: '', anio: '2026', text: '33 hojas entre 199-200.' },
    { id: 'o26_6', numArchivador: '03', color: '', anio: '2026', text: 'Entre 248 y 249 hay una hoja sin foliar.' },
    { id: 'o26_7', numArchivador: '04', color: '', anio: '2026', text: 'Documentos faltantes 61-62 y 77-78.' },
    { id: 'o26_8', numArchivador: '04', color: '', anio: '2026', text: 'Documentos no correlativos: Reporte N° 093-2026, Informe Técnico N° 036-2026 (05 folios extra), Reporte N° 017-2026.' },
    { id: 'o26_9', numArchivador: '04', color: '', anio: '2026', text: 'Informe N° 011-2026: Documento extra (05 folios).' },
    { id: 'o26_10', numArchivador: '05', color: '', anio: '2026', text: 'Del folio 23 al 84 faltan folios correspondientes.' },
    { id: 'o26_11', numArchivador: '05', color: '', anio: '2026', text: 'Del 108 al 109: 7 hojas incluidas.' },
    { id: 'o26_12', numArchivador: '05', color: '', anio: '2026', text: 'Del 168 al 169: 4 hojas incluidas.' },
    { id: 'o26_13', numArchivador: '05', color: '', anio: '2026', text: 'Del 201 al 202: 17 hojas incluidas.' },
    { id: 'o26_14', numArchivador: '05', color: '', anio: '2026', text: 'Del 211 al 213: falta foliar el 212.' },
    { id: 'o26_15', numArchivador: '05', color: '', anio: '2026', text: 'Faltan folios 247-248-249.' }
];
```