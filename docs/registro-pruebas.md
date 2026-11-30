# Registro de Pruebas — Vestir para la Ocasión (PWA)

> **Nota:** Esta es una plantilla editable para registrar los resultados reales durante la sesión de pruebas con un compañero/a. Completa los campos entre corchetes `[ ... ]` tras ejecutar cada prueba.

**Proyecto:** Vestir para la Ocasión  
**Autor/a:** `[Escribir nombre del estudiante]`  
**Compañero/a evaluador/a:** `[Escribir nombre del compañero/a]`  
**Fecha de prueba:** `[DD/MM/AAAA]`  
**Dispositivo / Navegador utilizado:** `[Ej. Smartphone Android - Chrome / Laptop - Edge]`

---

## 1. Pruebas de las Cinco Rutas de Ocasión

| # | Ocasión | Ruta | ¿Cargan los 2 conjuntos? | Resultado (`Sí` / `No`) | Comentarios de la prueba |
|---|---------|------|--------------------------|-------------------------|--------------------------|
| 1 | Entrevista de trabajo | `/ocasiones/entrevista` | Formal y profesional / Profesional casual | `[ Pendiente ]` | `[ Completar tras probar ]` |
| 2 | Evento formal | `/ocasiones/evento-formal` | Elegancia clásica / Estilo sofisticado | `[ Pendiente ]` | `[ Completar tras probar ]` |
| 3 | Salida casual | `/ocasiones/salida-casual` | Casual urbano / Casual relajado | `[ Pendiente ]` | `[ Completar tras probar ]` |
| 4 | Fiesta de graduación escolar | `/ocasiones/graduacion` | Graduación de noche / Graduación de día | `[ Pendiente ]` | `[ Completar tras probar ]` |
| 5 | Presentación escolar | `/ocasiones/presentacion-escolar` | Formal académico / Casual académico | `[ Pendiente ]` | `[ Completar tras probar ]` |

---

## 2. Carga de Imágenes y Legibilidad en Móvil

| Criterio Evaluado | Ruta / Pantalla Revisada | Resultado (`Sí` / `No`) | Observaciones Reales |
|-------------------|--------------------------|-------------------------|----------------------|
| Las 10 fotografías (`.webp`) cargan sin errores ni enlaces rotos | Todas las rutas de `/ocasiones/*` | `[ Pendiente ]` | `[ Completar tras probar ]` |
| Proporción vertical 4:5 y encuadre de cuerpo completo visibles | Tarjetas `OutfitCard` | `[ Pendiente ]` | `[ Completar tras probar ]` |
| Textos, títulos y descripciones son legibles en pantalla móvil sin desbordamiento horizontal | Vista móvil (`< 768px`) | `[ Pendiente ]` | `[ Completar tras probar ]` |
| Los botones `"Elegir este conjunto"` y `"Volver a las ocasiones"` tienen tamaño táctil cómodo | Vista móvil (`< 768px`) | `[ Pendiente ]` | `[ Completar tras probar ]` |

---

## 3. Confirmación Correcta del Conjunto (`/confirmacion`)

| # | Conjunto Seleccionado | Parámetro `nombreConjunto` en URL | ¿Muestra el nombre dinámico correcto? | ¿Funciona "Volver a los conjuntos"? |
|---|-----------------------|-----------------------------------|---------------------------------------|-------------------------------------|
| 1 | Formal y profesional | `?nombreConjunto=Formal%20y%20profesional` | `[ Pendiente ]` | `[ Pendiente ]` |
| 2 | Profesional casual | `?nombreConjunto=Profesional%20casual` | `[ Pendiente ]` | `[ Pendiente ]` |
| 3 | Elegancia clásica | `?nombreConjunto=Elegancia%20cl%C3%A1sica` | `[ Pendiente ]` | `[ Pendiente ]` |
| 4 | Estilo sofisticado | `?nombreConjunto=Estilo%20sofisticado` | `[ Pendiente ]` | `[ Pendiente ]` |
| 5 | Casual urbano | `?nombreConjunto=Casual%20urbano` | `[ Pendiente ]` | `[ Pendiente ]` |
| 6 | Casual relajado | `?nombreConjunto=Casual%20relajado` | `[ Pendiente ]` | `[ Pendiente ]` |
| 7 | Graduación de noche | `?nombreConjunto=Graduaci%C3%B3n%20de%20noche` | `[ Pendiente ]` | `[ Pendiente ]` |
| 8 | Graduación de día | `?nombreConjunto=Graduaci%C3%B3n%20de%20d%C3%ADa` | `[ Pendiente ]` | `[ Pendiente ]` |
| 9 | Formal académico | `?nombreConjunto=Formal%20acad%C3%A9mico` | `[ Pendiente ]` | `[ Pendiente ]` |
| 10 | Casual académico | `?nombreConjunto=Casual%20acad%C3%A9mico` | `[ Pendiente ]` | `[ Pendiente ]` |

---

## 4. Escenario de Prueba: Graduación Nocturna de Mariana

**Contexto del escenario:** Mariana asistirá a su fiesta de graduación escolar por la noche y necesita utilizar la aplicación para comparar las dos opciones disponibles y elegir el conjunto adecuado para una celebración nocturna.

1. **Paso 1:** Mariana entra a `/` y pulsa **"Elegir ocasión"**.
   - *Resultado observado:* `[ Pendiente de registrar ]`
2. **Paso 2:** En `/ocasiones`, selecciona la tarjeta **"Fiesta de graduación escolar"** (`/ocasiones/graduacion`).
   - *Resultado observado:* `[ Pendiente de registrar ]`
3. **Paso 3:** Revisa las dos propuestas (*Graduación de noche* con `graduacion_noche.webp` y *Graduación de día* con `graduacion_dia.webp`) y pulsa **"Elegir este conjunto"** en **Graduación de noche**.
   - *Resultado observado:* `[ Pendiente de registrar ]`
4. **Paso 4:** Verifica que la página `/confirmacion?nombreConjunto=Graduaci%C3%B3n%20de%20noche` muestre **"¡Excelente elección!"**, **"Tu conjunto elegido"** y el nombre **"Graduación de noche"**.
   - *Resultado observado:* `[ Pendiente de registrar ]`

---

## 5. Observaciones del Compañero/a (Primera Prueba)

> Registra aquí los comentarios reales recibidos por parte de tu compañero/a al probar la aplicación:

- **Facilidad de navegación:** `[ Escribir observación real del compañero/a ]`
- **Claridad visual y diseño editorial:** `[ Escribir observación real del compañero/a ]`
- **Sugerencia o área de mejora detectada:** `[ Escribir sugerencia real del compañero/a ]`

---

## 6. Mejora Implementada

> Describe el ajuste o mejora aplicada al proyecto a partir de la retroalimentación recibida en la primera prueba:

- **Problema o sugerencia identificada:** `[ Describir qué se decidió mejorar ]`
- **Cambio realizado en el código / interfaz:** `[ Describir archivos o componentes modificados ]`

---

## 7. Resultado de la Segunda Prueba

> Registra el resultado tras volver a probar la aplicación con la mejora aplicada:

- **Fecha / Hora de la segunda prueba:** `[ DD/MM/AAAA - HH:MM ]`
- **Verificación de la mejora:** `[ Describir cómo respondió la aplicación tras el cambio ]`
- **Conclusión final del compañero/a:** `[ Escribir validación final ]`
