// Formaciones de Lilly Reyes — textos de sus PDFs «INFO PÁGINA WEB» y «DIGITAL BUSINESS» (8 dic 2026)
// Stripe: función de Supabase que crea el cobro del depósito (50 %). Vacío = botón de WhatsApp.
var PAGO_API = "https://uhfpwamazcqdjerwhhkf.supabase.co/functions/v1/pago-lilly";
// Calendario: función que devuelve las fechas ocupadas. Vacío = sin calendario (el depósito se paga sin elegir fecha).
var RESERVA_API = PAGO_API;
var CURSOS = [
 {
  "id": "rusa",
  "cat": "Uñas naturales",
  "nombre": "Manicura Rusa",
  "sub": "Perfeccionamiento de la técnica de limpieza de cutículas",
  "desc": "Una clase personalizada para profesionales que desean perfeccionar la limpieza de cutículas y elevar la calidad de sus servicios, logrando resultados limpios, precisos y delicados.",
  "dur": "4 horas",
  "precio": "$450",
  "foto": "img/curso-rusa.jpg",
  "incluye": [
   [
    "Materiales de práctica",
    "Materiales necesarios para realizar la práctica durante la clase."
   ],
   [
    "Mini kit",
    "Un mini kit de regalo para la alumna."
   ],
   [
    "Libro teórico",
    "Material de apoyo con el contenido de la formación."
   ],
   [
    "Certificado",
    "Certificado de finalización de la clase."
   ],
   [
    "Regalo LR Pro Line",
    "Un detalle especial de nuestra marca LR Pro Line."
   ],
   [
    "Regalo Book with Roma",
    "Un regalo especial de Book with Roma."
   ],
   [
    "Coffee break",
    "Una pausa de café durante la jornada."
   ],
   [
    "Asesoría post clase",
    "Acompañamiento y asesoría después de finalizar la formación."
   ]
  ],
  "temario": [
   [
    "sub",
    "Contenido teórico"
   ],
   [
    "li",
    "Anatomía de la uña natural"
   ],
   [
    "li",
    "Tipos de pieles y sus características."
   ],
   [
    "li",
    "Herramientas utilizadas en la manicura rusa: funciones y características."
   ],
   [
    "li",
    "Cómo elegir las mejores opciones de herramientas."
   ],
   [
    "li",
    "Algoritmo completo de la manicura rusa."
   ],
   [
    "li",
    "Manejo y trabajo correcto con cada herramienta."
   ],
   [
    "li",
    "Paso a paso de la técnica."
   ],
   [
    "li",
    "Errores comunes durante la ejecución y cómo evitarlos."
   ],
   [
    "li",
    "Tips para conseguir mejores resultados y un efecto de piel de porcelana."
   ],
   [
    "li",
    "Fotografía de resultados: cómo mostrar los detalles de la manicura y las cutículas en redes sociales, incluso con lente macro."
   ],
   [
    "sub",
    "Demostración y práctica guiada"
   ],
   [
    "p",
    "Realizaré una demostración completa del paso a paso, explicando cada procedimiento mientras desarrollamos la teoría. Después, la alumna realizará su propia práctica bajo mi supervisión. Estaré pendiente de cada movimiento, corrigiendo errores y ofreciendo tips para perfeccionar la técnica y ganar seguridad para trabajar con sus clientas."
   ]
  ]
 },
 {
  "id": "builder",
  "cat": "Uñas naturales",
  "nombre": "Manicura Rusa y Balance con Builder Gel",
  "sub": "Balance · Reforzamiento · Reconstrucción en uñas naturales",
  "desc": "Una formación integral para dominar la preparación de la uña natural y crear estructuras equilibradas, resistentes y cuidadas.",
  "dur": "7 horas",
  "precio": "$950",
  "foto": "img/curso-builder.jpg",
  "incluye": [
   [
    "Materiales de práctica",
    "Materiales necesarios para realizar la práctica durante la clase."
   ],
   [
    "Kit de regalo",
    "Un kit especial para la alumna."
   ],
   [
    "Certificado",
    "Certificado de finalización de la formación."
   ],
   [
    "Regalo LR Pro Line",
    "Un detalle especial de nuestra marca LR Pro Line."
   ],
   [
    "Regalo Book with Roma",
    "Un regalo especial de Book with Roma."
   ],
   [
    "Coffee break + lunch",
    "Pausa de café y almuerzo incluidos."
   ],
   [
    "Asesoría post clase",
    "Acompañamiento y asesoría después de finalizar la formación."
   ]
  ],
  "temario": [
   [
    "sub",
    "Teoría"
   ],
   [
    "p",
    "Incluye todos los contenidos teóricos y prácticos de la modalidad de Manicura Rusa: tipos de pieles, herramientas y sus características, selección y manejo de cada herramienta, algoritmo de trabajo, paso a paso, errores frecuentes, tips para mejores resultados, efecto de piel de porcelana y fotografía de los resultados para redes sociales."
   ],
   [
    "li",
    "Anatomía de la uña y características de las uñas naturales."
   ],
   [
    "li",
    "Química de los productos y preparación física y química de la uña."
   ],
   [
    "li",
    "Herramientas que se utilizan y características de cada una."
   ],
   [
    "li",
    "Builder Gel como sistema versátil para trabajar sobre la uña natural."
   ],
   [
    "li",
    "Cómo realizar reforzamientos y reconstrucciones en uñas naturales."
   ],
   [
    "li",
    "Cómo conseguir un balance perfecto y una nivelación equilibrada."
   ],
   [
    "li",
    "Limado, arquitectura y estructura de la uña natural."
   ],
   [
    "li",
    "Cómo evitar desprendimientos y mejorar la adherencia."
   ],
   [
    "li",
    "Estructuras redonda, cuadrada y almendra."
   ],
   [
    "li",
    "Organización del servicio para lograr un resultado completo y duradero, orientado a ofrecer hasta tres semanas de servicio."
   ],
   [
    "sub",
    "Demostración y práctica guiada"
   ],
   [
    "p",
    "La clase se desarrolla al ritmo de una teoría extensa que se acompaña de demostraciones. Cada explicación se conecta con la ejecución para que la alumna pueda comprender el procedimiento y ponerlo en práctica en el momento."
   ],
   [
    "h",
    "01 · TEORÍA APLICADA"
   ],
   [
    "p",
    "Abordaremos los fundamentos de la manicura rusa y del sistema Builder Gel, explicando las características de la uña natural, los productos, las herramientas y los criterios de trabajo necesarios para cada etapa."
   ],
   [
    "h",
    "02 · DEMOSTRACIÓN PASO A PASO"
   ],
   [
    "p",
    "Realizaré demostraciones de las técnicas, mostrando exactamente cómo se ejecuta cada procedimiento y explicando los detalles importantes, las decisiones técnicas y los puntos que requieren atención."
   ],
   [
    "h",
    "03 · PRÁCTICA PERSONALIZADA"
   ],
   [
    "p",
    "La alumna realizará su práctica durante la formación. Estaré a su lado guiando el proceso, observando cada paso y corrigiendo errores de manera individual."
   ],
   [
    "h",
    "04 · CORRECCIONES Y TIPS"
   ],
   [
    "p",
    "A lo largo de la práctica compartiré recomendaciones para mejorar la técnica, perfeccionar la estructura y resolver las dificultades que puedan aparecer. La formación está diseñada para que la alumna se sienta acompañada y preparada para llevar lo aprendido a sus servicios."
   ]
  ]
 },
 {
  "id": "tip",
  "cat": "Extensiones",
  "nombre": "Manicura Rusa y Extensión con Tip",
  "sub": "Half tip · Builder Gel · Nivelación · Arquitectura",
  "desc": "Una clase diseñada para manicuristas que desean perfeccionar su técnica, conseguir manicuras rusas impecables y realizar extensiones con tip y Builder Gel de una manera fácil, práctica y eficiente.\n\nAprenderás a crear estructuras estéticas, estilizadas y equilibradas, optimizando tus tiempos de trabajo en mesa sin sacrificar la calidad ni los detalles. Descubrirás técnicas que simplifican el proceso de extensión, permitiéndote lograr resultados profesionales, limpios y elegantes con mayor facilidad.",
  "dur": "7 horas",
  "precio": "$950",
  "foto": "img/curso-tip.jpg",
  "incluye": [
   [
    "Materiales de práctica",
    "Materiales necesarios para realizar la práctica durante la clase."
   ],
   [
    "Kit de regalo",
    "Un kit especial para la alumna."
   ],
   [
    "Libro teórico",
    "Material de apoyo con el contenido completo de la formación."
   ],
   [
    "Certificado",
    "Certificado de finalización de la formación."
   ],
   [
    "Regalo LR Pro Line",
    "Un detalle especial de nuestra marca LR Pro Line."
   ],
   [
    "Regalo Book with Roma",
    "Un regalo especial de Book with Roma."
   ],
   [
    "Coffee break + lunch",
    "Pausa de café y almuerzo incluidos."
   ],
   [
    "Asesoría post clase",
    "Acompañamiento y asesoría después de finalizar la formación."
   ]
  ],
  "temario": [
   [
    "h",
    "01 · Manicura rusa — fundamentos completos"
   ],
   [
    "p",
    "Esta modalidad incluye de manera independiente todo el contenido teórico y práctico de la manicura rusa, para que la alumna cuente con la información completa dentro de esta misma carpeta."
   ],
   [
    "sub",
    "Teoría, herramientas y dominio de la técnica"
   ],
   [
    "li",
    "Tipos de pieles y sus características."
   ],
   [
    "li",
    "Herramientas utilizadas en la manicura rusa."
   ],
   [
    "li",
    "Características, funciones y diferencias entre las herramientas."
   ],
   [
    "li",
    "Cómo seleccionar las mejores opciones de herramientas según el trabajo."
   ],
   [
    "li",
    "Algoritmo completo de la manicura rusa."
   ],
   [
    "li",
    "Cómo trabajar correctamente con cada herramienta."
   ],
   [
    "li",
    "Paso a paso de la técnica."
   ],
   [
    "li",
    "Errores más comunes al realizar manicura rusa y cómo evitarlos."
   ],
   [
    "li",
    "Tips para conseguir mejores resultados en el servicio."
   ],
   [
    "li",
    "Cómo lograr el efecto de piel de porcelana."
   ],
   [
    "li",
    "Cómo conseguir una limpieza precisa, delicada y uniforme."
   ],
   [
    "li",
    "Cómo preparar las manos para fotografiar."
   ],
   [
    "li",
    "Cómo tomar fotografías de manicura rusa y mostrar los detalles de la piel y las cutículas."
   ],
   [
    "li",
    "Cómo destacar los resultados en redes sociales, incluso bajo el lente macro."
   ],
   [
    "h",
    "02 · Anatomía y preparación de la uña natural"
   ],
   [
    "p",
    "Antes de realizar la extensión, la alumna aprenderá a observar las características de la uña natural y a preparar correctamente la superficie de trabajo."
   ],
   [
    "li",
    "Anatomía de la uña natural y sus partes."
   ],
   [
    "li",
    "Características y tipos de uñas naturales."
   ],
   [
    "li",
    "Identificación de uñas planas, curvas, anchas, estrechas y asimétricas."
   ],
   [
    "li",
    "Lechos ungueales cortos y largos."
   ],
   [
    "li",
    "Uñas con crecimiento hacia arriba o hacia abajo."
   ],
   [
    "li",
    "Preparación física y química de la uña."
   ],
   [
    "li",
    "Herramientas utilizadas durante la preparación y características de cada una."
   ],
   [
    "li",
    "Cómo preparar correctamente la superficie para recibir los productos."
   ],
   [
    "h",
    "03 · Química y características de los productos"
   ],
   [
    "li",
    "Química de los productos utilizados durante el servicio."
   ],
   [
    "li",
    "Características y comportamiento del Builder Gel."
   ],
   [
    "li",
    "Diferentes viscosidades y consistencias."
   ],
   [
    "li",
    "Propiedades y funciones del gel constructor."
   ],
   [
    "li",
    "Cómo seleccionar el Builder Gel adecuado para nivelar y construir sobre el half tip."
   ],
   [
    "li",
    "Herramientas necesarias para trabajar con Builder Gel."
   ],
   [
    "li",
    "Características de los pinceles y selección del pincel adecuado."
   ],
   [
    "li",
    "Productos de preparación y adherencia."
   ],
   [
    "li",
    "Compatibilidad entre productos y lámparas."
   ],
   [
    "li",
    "Importancia de la polimerización correcta y de seguir las indicaciones del fabricante."
   ],
   [
    "h",
    "04 · Half Tip — tipos, características y selección"
   ],
   [
    "p",
    "La alumna aprenderá a seleccionar el half tip según la anatomía de la uña natural, su anchura y curvatura, para conseguir una adaptación correcta antes de construir con Builder Gel."
   ],
   [
    "sub",
    "Tipos de tips y criterios de selección"
   ],
   [
    "li",
    "Qué es el half tip y en qué consiste este sistema de extensión."
   ],
   [
    "li",
    "Diferencias entre half tips y tips de cobertura completa."
   ],
   [
    "li",
    "Tipos de half tips, materiales y características."
   ],
   [
    "li",
    "Formas, longitudes y diseños disponibles."
   ],
   [
    "li",
    "Cómo seleccionar el ancho correcto según la uña natural."
   ],
   [
    "li",
    "Cómo evaluar la curvatura y los laterales."
   ],
   [
    "li",
    "Cómo adaptar el tip a uñas anchas, estrechas o asimétricas."
   ],
   [
    "li",
    "Cómo comprobar el ajuste de lateral a lateral."
   ],
   [
    "li",
    "Cómo identificar un tip incompatible con la anatomía de la uña."
   ],
   [
    "li",
    "Cómo organizar las medidas para agilizar el servicio."
   ],
   [
    "h",
    "05 · Preparación y aplicación del half tip"
   ],
   [
    "p",
    "Este bloque desarrolla el procedimiento de preparación y fijación del tip, desde la selección hasta la integración con la uña natural."
   ],
   [
    "sub",
    "Adaptación, fijación e integración"
   ],
   [
    "li",
    "Preparación del half tip antes de la aplicación."
   ],
   [
    "li",
    "Preparación de la uña natural y del área de contacto."
   ],
   [
    "li",
    "Selección del producto adecuado para fijar el tip."
   ],
   [
    "li",
    "Cantidad correcta de producto de fijación."
   ],
   [
    "li",
    "Colocación y ángulo de aplicación."
   ],
   [
    "li",
    "Adaptación de lateral a lateral."
   ],
   [
    "li",
    "Cómo conseguir una unión uniforme y estable."
   ],
   [
    "li",
    "Cómo evitar burbujas y espacios de aire."
   ],
   [
    "li",
    "Cómo evitar levantamientos en la zona de unión."
   ],
   [
    "li",
    "Cómo cortar y ajustar la longitud del tip."
   ],
   [
    "li",
    "Cómo adaptar el tip al borde libre de la uña natural."
   ],
   [
    "li",
    "Cómo integrar el tip con la uña natural."
   ],
   [
    "li",
    "Perfeccionamiento de la unión cuando corresponda."
   ],
   [
    "li",
    "Revisión de la aplicación antes de continuar con la construcción."
   ],
   [
    "h",
    "06 · Builder Gel sobre half tip — nivelación y arquitectura"
   ],
   [
    "p",
    "Una vez colocado el half tip, la alumna aprenderá a realizar la nivelación y construcción con Builder Gel para integrar el tip y conseguir una extensión con balance, resistencia y una arquitectura correcta."
   ],
   [
    "li",
    "Preparación del tip para recibir Builder Gel."
   ],
   [
    "li",
    "Aplicación de productos de adherencia según el sistema utilizado."
   ],
   [
    "li",
    "Aplicación del Builder Gel sobre el tip y la uña natural."
   ],
   [
    "li",
    "Distribución y control del producto."
   ],
   [
    "li",
    "Nivelación y balance de la estructura."
   ],
   [
    "li",
    "Ubicación del apex y puntos de tensión."
   ],
   [
    "li",
    "Curvatura longitudinal y transversal."
   ],
   [
    "li",
    "Grosor adecuado de la estructura y del borde libre."
   ],
   [
    "li",
    "Construcción de laterales y zona de cutícula."
   ],
   [
    "li",
    "Cómo integrar visualmente la unión entre tip y uña natural."
   ],
   [
    "li",
    "Polimerización correcta según las indicaciones del fabricante."
   ],
   [
    "h",
    "07 · Limado y perfeccionamiento"
   ],
   [
    "li",
    "Técnica de limado para extensiones con half tip."
   ],
   [
    "li",
    "Perfeccionamiento de laterales."
   ],
   [
    "li",
    "Definición del borde libre."
   ],
   [
    "li",
    "Limado y perfeccionamiento de la superficie."
   ],
   [
    "li",
    "Arquitectura y balance final de la extensión."
   ],
   [
    "li",
    "Formas redonda, cuadrada, almendra y coffin."
   ],
   [
    "li",
    "Corrección de imperfecciones."
   ],
   [
    "li",
    "Cómo evitar exceso de grosor."
   ],
   [
    "li",
    "Cómo conseguir acabados prolijos y uniformes."
   ],
   [
    "h",
    "08 · Retención, mantenimiento y errores comunes"
   ],
   [
    "li",
    "Causas de desprendimientos y levantamientos."
   ],
   [
    "li",
    "Cómo evitar fallas en la preparación y fijación del tip."
   ],
   [
    "li",
    "Problemas de adaptación y ajuste."
   ],
   [
    "li",
    "Burbujas y espacios de aire."
   ],
   [
    "li",
    "Errores en la aplicación del producto de fijación."
   ],
   [
    "li",
    "Errores durante la nivelación con Builder Gel."
   ],
   [
    "li",
    "Mantenimiento de las extensiones."
   ],
   [
    "li",
    "Rellenos y rebalance."
   ],
   [
    "li",
    "Reparaciones y correcciones."
   ],
   [
    "li",
    "Retirada segura del producto según el sistema utilizado."
   ],
   [
    "h",
    "09 · Velocidad y organización del servicio"
   ],
   [
    "li",
    "Organización del espacio de trabajo y preparación de materiales."
   ],
   [
    "li",
    "Cómo organizar los tips por tamaños."
   ],
   [
    "li",
    "Cómo agilizar la selección y adaptación."
   ],
   [
    "li",
    "Control de cantidades de producto."
   ],
   [
    "li",
    "Cómo reducir el tiempo de limado mediante una aplicación precisa."
   ],
   [
    "li",
    "Cómo organizar el trabajo de las diez uñas."
   ],
   [
    "li",
    "Cómo conseguir uniformidad entre ambas manos."
   ],
   [
    "li",
    "Cómo mejorar los tiempos sin comprometer la calidad."
   ]
  ]
 },
 {
  "id": "dual",
  "cat": "Extensiones",
  "nombre": "Manicura Rusa y Dual System",
  "sub": "Preparación · Selección de cápsulas · Construcción · Arquitectura · Perfeccionamiento",
  "desc": "Una formación integral para dominar el Dual System y crear extensiones con estructuras perfectas, equilibradas y profesionales.",
  "dur": "8 horas",
  "precio": "$1,100",
  "foto": "img/curso-dual.jpg",
  "incluye": [
   [
    "Materiales de práctica",
    "Materiales necesarios para realizar la práctica durante la clase."
   ],
   [
    "Kit de regalo",
    "Un kit especial para la alumna."
   ],
   [
    "Libro teórico",
    "Material de apoyo con el contenido completo de la formación."
   ],
   [
    "Certificado",
    "Certificado de finalización de la formación."
   ],
   [
    "Regalo LR Pro Line",
    "Un detalle especial de nuestra marca LR Pro Line."
   ],
   [
    "Regalo Book with Roma",
    "Un regalo especial de Book with Roma."
   ],
   [
    "Coffee break + lunch",
    "Pausa de café y almuerzo incluidos."
   ],
   [
    "Asesoría post clase",
    "Acompañamiento y asesoría después de finalizar la formación."
   ]
  ],
  "temario": [
   [
    "h",
    "01 · Manicura rusa — fundamentos completos"
   ],
   [
    "sub",
    "Teoría, herramientas y dominio de la técnica"
   ],
   [
    "li",
    "Tipos de pieles y sus características."
   ],
   [
    "li",
    "Herramientas utilizadas en la manicura rusa."
   ],
   [
    "li",
    "Características, funciones y diferencias entre las herramientas."
   ],
   [
    "li",
    "Cómo seleccionar las mejores opciones de herramientas según el trabajo."
   ],
   [
    "li",
    "Algoritmo completo de la manicura rusa."
   ],
   [
    "li",
    "Cómo trabajar correctamente con cada herramienta."
   ],
   [
    "li",
    "Paso a paso de la técnica."
   ],
   [
    "li",
    "Errores más comunes al realizar manicura rusa y cómo evitarlos."
   ],
   [
    "li",
    "Tips para conseguir mejores resultados en el servicio."
   ],
   [
    "li",
    "Cómo lograr el efecto de piel de porcelana."
   ],
   [
    "li",
    "Cómo conseguir una limpieza precisa, delicada y uniforme."
   ],
   [
    "li",
    "Cómo preparar las manos para fotografiar."
   ],
   [
    "li",
    "Cómo tomar fotografías de manicura rusa y mostrar los detalles de la piel y las cutículas."
   ],
   [
    "li",
    "Cómo destacar los resultados en redes sociales, incluso bajo el lente macro."
   ],
   [
    "h",
    "02 · Anatomía y preparación de la uña natural"
   ],
   [
    "p",
    "Antes de realizar una extensión, la alumna aprenderá a observar las características de la uña natural y a preparar correctamente la superficie de trabajo."
   ],
   [
    "li",
    "Anatomía de la uña natural y sus partes."
   ],
   [
    "li",
    "Características y tipos de uñas naturales."
   ],
   [
    "li",
    "Identificación de uñas planas, curvas, anchas, estrechas y asimétricas."
   ],
   [
    "li",
    "Lechos ungueales cortos y largos."
   ],
   [
    "li",
    "Uñas con crecimiento hacia arriba o hacia abajo."
   ],
   [
    "li",
    "Preparación física y química de la uña."
   ],
   [
    "li",
    "Herramientas utilizadas durante la preparación y características de cada una."
   ],
   [
    "li",
    "Cómo preparar correctamente la superficie para recibir los productos."
   ],
   [
    "h",
    "03 · Builder Gel — química y características"
   ],
   [
    "li",
    "Química de los productos utilizados durante el servicio."
   ],
   [
    "li",
    "Características y comportamiento del Builder Gel."
   ],
   [
    "li",
    "Diferentes viscosidades y consistencias."
   ],
   [
    "li",
    "Propiedades y funciones del gel constructor."
   ],
   [
    "li",
    "Cómo seleccionar el Builder Gel adecuado para realizar extensiones con Dual System."
   ],
   [
    "li",
    "Herramientas necesarias para trabajar con Builder Gel."
   ],
   [
    "li",
    "Características de los pinceles y selección del pincel adecuado."
   ],
   [
    "li",
    "Productos de preparación y adherencia."
   ],
   [
    "li",
    "Compatibilidad entre productos y lámparas."
   ],
   [
    "li",
    "Importancia de la polimerización correcta y de seguir las indicaciones del fabricante."
   ],
   [
    "h",
    "04 · Dual System — cápsulas y selección"
   ],
   [
    "p",
    "La selección de la cápsula es una de las decisiones más importantes del procedimiento. La alumna aprenderá a elegirla según la anatomía, anchura y curvatura de cada uña, y no solamente por el número indicado en el molde."
   ],
   [
    "sub",
    "Tipos de cápsulas y criterios de selección"
   ],
   [
    "li",
    "Qué es el Dual System y cómo funciona el sistema de cápsulas duales."
   ],
   [
    "li",
    "Tipos de cápsulas disponibles y diferencias entre sus formas."
   ],
   [
    "li",
    "Características de las cápsulas según su diseño y curvatura."
   ],
   [
    "li",
    "Cápsulas para estructuras almendra, cuadrada, ovalada y coffin o ballerina."
   ],
   [
    "li",
    "Selección de la cápsula según la anchura y la curvatura de la uña natural."
   ],
   [
    "li",
    "Cómo identificar la medida correcta."
   ],
   [
    "li",
    "Cómo comprobar el ajuste de lateral a lateral."
   ],
   [
    "li",
    "Cómo evaluar el ajuste desde la vista superior y el perfil."
   ],
   [
    "li",
    "Cómo adaptar la selección a uñas asimétricas o con características particulares."
   ],
   [
    "li",
    "Cómo reconocer cuándo una cápsula no es compatible con la uña."
   ],
   [
    "li",
    "Cómo organizar las cápsulas por tamaños para trabajar con mayor rapidez."
   ],
   [
    "h",
    "05 · Aplicación y construcción con Builder Gel"
   ],
   [
    "p",
    "En este bloque se desarrolla el procedimiento de aplicación de principio a fin, prestando atención al control del producto, la colocación de la cápsula y la creación de una estructura equilibrada."
   ],
   [
    "sub",
    "Preparación, carga y colocación"
   ],
   [
    "li",
    "Preparación de la cápsula antes de comenzar."
   ],
   [
    "li",
    "Cantidad adecuada de Builder Gel según la longitud y el tipo de extensión."
   ],
   [
    "li",
    "Distribución del producto dentro de la cápsula."
   ],
   [
    "li",
    "Cómo crear la estructura desde el molde."
   ],
   [
    "li",
    "Control de la cantidad de producto en zona de cutícula, laterales y borde libre."
   ],
   [
    "li",
    "Cómo colocar la cápsula sin crear burbujas ni espacios vacíos."
   ],
   [
    "li",
    "Ángulo correcto de aplicación."
   ],
   [
    "li",
    "Cómo controlar la presión al colocar la cápsula."
   ],
   [
    "li",
    "Cómo evitar desplazar el producto hacia los laterales."
   ],
   [
    "li",
    "Cómo prevenir desbordamientos en cutícula y laterales."
   ],
   [
    "li",
    "Cómo revisar la colocación antes de polimerizar."
   ],
   [
    "li",
    "Polimerización correcta según el producto y las indicaciones del fabricante."
   ],
   [
    "li",
    "Retirada correcta de la cápsula una vez curado el material."
   ],
   [
    "h",
    "06 · Arquitectura, limado y perfeccionamiento"
   ],
   [
    "p",
    "La alumna aprenderá a evaluar la extensión desde diferentes ángulos y a realizar los ajustes necesarios para conseguir una estructura proporcionada, resistente y visualmente prolija."
   ],
   [
    "li",
    "Anatomía y arquitectura de una extensión."
   ],
   [
    "li",
    "Balance y distribución del producto."
   ],
   [
    "li",
    "Ubicación del apex y puntos de tensión."
   ],
   [
    "li",
    "Curvatura longitudinal y transversal."
   ],
   [
    "li",
    "Grosor adecuado de la estructura y del borde libre."
   ],
   [
    "li",
    "Perfeccionamiento de laterales y zona de cutícula."
   ],
   [
    "li",
    "Limado y definición del borde libre."
   ],
   [
    "li",
    "Revisión de la estructura desde diferentes ángulos."
   ],
   [
    "li",
    "Corrección de imperfecciones y exceso de producto."
   ],
   [
    "li",
    "Cómo evitar desprendimientos y mejorar la adherencia."
   ],
   [
    "li",
    "Cómo conseguir extensiones resistentes y duraderas."
   ],
   [
    "h",
    "07 · Formas y acabados"
   ],
   [
    "li",
    "Construcción de extensiones en forma almendra."
   ],
   [
    "li",
    "Construcción de extensiones en forma cuadrada."
   ],
   [
    "li",
    "Construcción de extensiones en forma ovalada."
   ],
   [
    "li",
    "Construcción de extensiones en forma coffin o ballerina."
   ],
   [
    "li",
    "Adaptación de las formas según la anatomía de la uña y de la mano."
   ],
   [
    "li",
    "Esmaltado y acabados prolijos."
   ],
   [
    "li",
    "Preparación de la extensión para diseños y decoración."
   ],
   [
    "h",
    "08 · Velocidad y organización del servicio"
   ],
   [
    "p",
    "La formación también se enfoca en optimizar el procedimiento para conseguir extensiones prolijas en menos tiempo, sin comprometer la preparación, la estructura ni la calidad del resultado."
   ],
   [
    "li",
    "Organización del espacio y preparación de materiales."
   ],
   [
    "li",
    "Selección anticipada de cápsulas."
   ],
   [
    "li",
    "Cómo identificar rápidamente la cápsula adecuada."
   ],
   [
    "li",
    "Control de las cantidades de producto."
   ],
   [
    "li",
    "Cómo distribuir el material para reducir el limado."
   ],
   [
    "li",
    "Cómo optimizar la colocación de la cápsula."
   ],
   [
    "li",
    "Cómo evitar errores que hacen perder tiempo."
   ],
   [
    "li",
    "Cómo organizar el trabajo de las diez uñas."
   ],
   [
    "li",
    "Cómo conseguir uniformidad entre ambas manos."
   ],
   [
    "li",
    "Cómo mejorar los tiempos sin comprometer la calidad del servicio."
   ],
   [
    "h",
    "09 · Metodología de aprendizaje"
   ],
   [
    "p",
    "La clase se desarrolla mediante una teoría extensa acompañada de demostraciones. La alumna realizará su práctica al ritmo de cada explicación, con guía y correcciones individuales durante todo el proceso."
   ],
   [
    "sub",
    "Demostración + práctica personalizada y guiada"
   ],
   [
    "li",
    "Demostración completa de manicura rusa."
   ],
   [
    "li",
    "Demostración de preparación de la uña natural."
   ],
   [
    "li",
    "Demostración de selección de cápsulas según las características de cada uña."
   ],
   [
    "li",
    "Demostración de aplicación de Builder Gel con Dual System."
   ],
   [
    "li",
    "Demostración de construcción, arquitectura, limado y perfeccionamiento."
   ],
   [
    "li",
    "Práctica individual de la alumna durante la formación."
   ],
   [
    "li",
    "Supervisión constante de cada movimiento y procedimiento."
   ],
   [
    "li",
    "Corrección de errores durante la práctica."
   ],
   [
    "li",
    "Tips personalizados para mejorar la ejecución de la técnica."
   ],
   [
    "li",
    "Acompañamiento durante toda la formación para que la alumna se sienta preparada para realizar el servicio a sus clientas."
   ]
  ]
 },
 {
  "id": "foto",
  "cat": "Digital business",
  "nombre": "Fotografía profesional y edición",
  "sub": "Cámara y equipo · Setup · Toma · Edición",
  "desc": "Una formación práctica para aprender a fotografiar servicios de uñas con calidad profesional, destacar los detalles del trabajo y crear imágenes atractivas que transmitan confianza y ayuden a convertir el interés de las redes sociales en reservas.",
  "dur": "2 horas",
  "precio": "$250",
  "foto": "img/curso-foto.jpg",
  "detalle": "Modalidad presencial y personalizada. La clase se orienta a practicar el proceso completo: preparar el espacio, fotografiar, seleccionar, editar y preparar imágenes listas para publicar.",
  "temario": [
   [
    "h",
    "MÓDULO 1 · CÁMARA Y EQUIPO"
   ],
   [
    "li",
    "Cómo funciona la cámara del teléfono y qué ajustes conviene conocer antes de fotografiar."
   ],
   [
    "li",
    "Qué características buscar en un teléfono para fotografía de uñas: resolución, enfoque, estabilización, control de exposición y procesamiento de imagen."
   ],
   [
    "li",
    "Comparación de las cámaras de teléfonos actuales y cómo elegir según presupuesto y necesidades, sin depender únicamente de la cantidad de megapíxeles."
   ],
   [
    "li",
    "Cuándo utilizar la cámara principal y cuándo conviene utilizar el teleobjetivo."
   ],
   [
    "li",
    "Lentes macro externos: para qué sirven, diferencias entre lentes, distancia de enfoque, compatibilidad y cómo evitar distorsiones."
   ],
   [
    "li",
    "Cómo mantener el enfoque en cutículas, superficie, brillo y detalles del acabado."
   ],
   [
    "li",
    "Accesorios útiles: trípode, soporte para teléfono, disparador remoto y difusores."
   ],
   [
    "h",
    "MÓDULO 2 · SETUP DE FOTOGRAFÍA PARA UÑAS"
   ],
   [
    "li",
    "Cómo crear un espacio de fotografía funcional en el estudio."
   ],
   [
    "li",
    "Elección del fondo, superficies y elementos de apoyo."
   ],
   [
    "li",
    "Iluminación natural y artificial: dirección, intensidad, temperatura y difusión."
   ],
   [
    "li",
    "Cómo evitar sombras duras, reflejos quemados y dominantes de color."
   ],
   [
    "li",
    "Posición de la mano, ángulos de cámara y composición."
   ],
   [
    "li",
    "Cómo preparar la mano y el entorno antes de fotografiar."
   ],
   [
    "li",
    "Cómo crear una estética consistente para que las fotografías se reconozcan como parte de la misma marca."
   ],
   [
    "h",
    "MÓDULO 3 · TOMA FOTOGRÁFICA"
   ],
   [
    "li",
    "Configuración básica de cámara y exposición."
   ],
   [
    "li",
    "Enfoque, distancia y estabilidad."
   ],
   [
    "li",
    "Fotografía general del set y fotografía macro de detalles."
   ],
   [
    "li",
    "Cómo fotografiar diferentes tonos, acabados y formas de uñas."
   ],
   [
    "li",
    "Cómo capturar brillo, textura y limpieza sin alterar el color real del servicio."
   ],
   [
    "li",
    "Errores frecuentes al tomar fotografías y cómo corregirlos."
   ],
   [
    "h",
    "MÓDULO 4 · EDICIÓN Y PRESENTACIÓN"
   ],
   [
    "li",
    "Selección de fotografías y criterios para elegir la mejor toma."
   ],
   [
    "li",
    "Edición de luz, exposición, contraste, sombras, temperatura y color."
   ],
   [
    "li",
    "Corrección de encuadre, perspectiva y recorte."
   ],
   [
    "li",
    "Cómo mejorar nitidez y detalle sin exagerar la textura ni modificar el resultado real."
   ],
   [
    "li",
    "Retoque discreto y limpieza visual sin falsear el servicio realizado."
   ],
   [
    "li",
    "Cómo mantener una edición coherente entre publicaciones."
   ],
   [
    "li",
    "Exportación en calidad adecuada para Instagram y otras redes."
   ],
   [
    "h",
    "MÓDULO 5 · FOTOGRAFÍAS QUE AYUDAN A VENDER"
   ],
   [
    "li",
    "Cómo elegir la foto de portada para una publicación."
   ],
   [
    "li",
    "Cómo mostrar el resultado desde el punto de vista de una futura clienta."
   ],
   [
    "li",
    "Cómo utilizar fotografías en publicaciones, historias, carruseles y perfil de reservas."
   ],
   [
    "li",
    "Cómo crear una pequeña biblioteca de imágenes de tus servicios."
   ],
   [
    "li",
    "Cómo acompañar las fotografías con mensajes claros y llamados a reservar."
   ]
  ]
 },
 {
  "id": "contenido",
  "cat": "Digital business",
  "nombre": "Creación de contenido y redes sociales",
  "sub": "Estrategia · Ideas · Producción · Planificación",
  "desc": "Una formación enfocada en utilizar las redes sociales como herramienta de atracción y captación de nuevas clientas para un negocio de manicura. Aprenderás a pensar como tu clienta ideal: qué necesita ver, qué dudas tiene, qué le genera confianza y qué la motiva a reservar.",
  "dur": "3 horas",
  "precio": "$400",
  "foto": "img/curso-contenido.jpg",
  "detalle": "La formación se trabaja desde la realidad de un negocio de manicura y busca que la alumna salga con ideas concretas, pilares de contenido y una dirección clara para atraer nuevas clientas y generar reservas.",
  "temario": [
   [
    "h",
    "MÓDULO 1 · ESTRATEGIA DIGITAL PARA UN NEGOCIO DE UÑAS"
   ],
   [
    "li",
    "Definir el objetivo de las redes sociales: visibilidad local, confianza, consultas y reservas."
   ],
   [
    "li",
    "Identificar a la clienta ideal: necesidades, hábitos, gustos, dudas y motivos de compra."
   ],
   [
    "li",
    "Pensar como clienta antes de crear una publicación: qué busca, qué observa y qué necesita saber para elegir un estudio."
   ],
   [
    "li",
    "Cómo comunicar beneficios y experiencia de servicio desde la perspectiva de la clienta."
   ],
   [
    "li",
    "Definir pilares de contenido alineados con los servicios, la experiencia y los objetivos del negocio."
   ],
   [
    "li",
    "Diferenciar contenido para atraer, generar confianza, resolver dudas y convertir en reservas."
   ],
   [
    "li",
    "Cómo comunicar ubicación, disponibilidad, precios desde cuando corresponda, políticas y proceso de reserva."
   ],
   [
    "h",
    "MÓDULO 2 · IDEAS DE CONTENIDO QUE ATRAEN CLIENTAS"
   ],
   [
    "li",
    "Antes y después que muestran una transformación clara."
   ],
   [
    "li",
    "Resultados finales: close-ups, diferentes ángulos y detalles del servicio."
   ],
   [
    "li",
    "Videos cortos del proceso que transmiten higiene, precisión, cuidado y profesionalismo."
   ],
   [
    "li",
    "Contenido que responde preguntas frecuentes de clientas."
   ],
   [
    "li",
    "Cómo explicar la duración, mantenimiento y cuidados posteriores de los servicios."
   ],
   [
    "li",
    "Presentación del estudio, ambiente, experiencia y atención."
   ],
   [
    "li",
    "Disponibilidad de citas, espacios de agenda y formas de reservar."
   ],
   [
    "li",
    "Testimonios y experiencias de clientas, con su autorización."
   ],
   [
    "li",
    "Contenido estacional, tendencias y diseños relacionados con ocasiones especiales."
   ],
   [
    "li",
    "Cómo crear publicaciones que despierten deseo sin depender de descuentos constantes."
   ],
   [
    "h",
    "MÓDULO 3 · PRODUCCIÓN DE CONTENIDO"
   ],
   [
    "li",
    "Qué herramientas utilizar: teléfono, trípode, iluminación, micrófono y soportes."
   ],
   [
    "li",
    "Cómo grabar clips durante una jornada real de trabajo sin interrumpir el servicio."
   ],
   [
    "li",
    "Planos, ángulos, movimientos y secuencias para mostrar el trabajo."
   ],
   [
    "li",
    "Cómo crear Reels, Stories, carruseles y publicaciones fotográficas."
   ],
   [
    "li",
    "Cómo escribir ganchos y mensajes pensados para las necesidades de las clientas."
   ],
   [
    "li",
    "Cómo usar llamadas a la acción claras: consultar, conocer servicios o reservar."
   ],
   [
    "li",
    "Cómo reutilizar una misma sesión de grabación en varias piezas de contenido."
   ],
   [
    "h",
    "MÓDULO 4 · PERFIL Y COMUNICACIÓN QUE CONVIERTEN"
   ],
   [
    "li",
    "Optimización de la biografía: qué haces, dónde estás y cómo reservar."
   ],
   [
    "li",
    "Foto de perfil, nombre visible, enlaces y botones de contacto."
   ],
   [
    "li",
    "Organización de historias destacadas: servicios, trabajos, ubicación, preguntas y reservas."
   ],
   [
    "li",
    "Cómo crear una primera impresión clara y profesional."
   ],
   [
    "li",
    "Cómo responder consultas y orientar a la clienta hacia la reserva."
   ],
   [
    "li",
    "Cómo mantener coherencia entre lo que se publica y la experiencia real del servicio."
   ],
   [
    "h",
    "MÓDULO 5 · PLANIFICACIÓN Y CONSTANCIA"
   ],
   [
    "li",
    "Cómo crear un calendario de contenido semanal y mensual."
   ],
   [
    "li",
    "Cómo organizar ideas y preparar una lista de grabación."
   ],
   [
    "li",
    "Cómo planificar contenido según temporadas, disponibilidad y objetivos de agenda."
   ],
   [
    "li",
    "Cómo mantener un ritmo sostenible de publicaciones."
   ],
   [
    "li",
    "Cómo medir resultados: alcance local, visitas al perfil, mensajes, clics y reservas."
   ],
   [
    "li",
    "Cómo identificar qué publicaciones generan consultas y cuáles generan reservas."
   ],
   [
    "li",
    "Cómo ajustar el contenido a partir de los resultados."
   ],
   [
    "h",
    "MÓDULO 6 · PLAN DE CONTENIDO PARA LLENAR LA AGENDA"
   ],
   [
    "li",
    "Cómo combinar contenido de atracción, confianza y conversión."
   ],
   [
    "li",
    "Cómo presentar servicios prioritarios y espacios disponibles."
   ],
   [
    "li",
    "Cómo comunicar valor y diferenciar la experiencia del estudio."
   ],
   [
    "li",
    "Cómo crear una secuencia de historias que conduzca a una reserva."
   ],
   [
    "li",
    "Cómo preparar una semana de contenido con objetivos concretos."
   ],
   [
    "li",
    "Cómo convertir preguntas frecuentes en publicaciones útiles."
   ],
   [
    "li",
    "Cómo evitar publicar sin intención: cada pieza debe cumplir un objetivo para el negocio."
   ]
  ]
 },
 {
  "id": "marca",
  "cat": "Digital business",
  "nombre": "Creación de marca personal desde cero",
  "sub": "Esencia · Identidad visual · Perfil · Lanzamiento",
  "desc": "Una formación para construir una marca personal desde sus bases y convertirla en una identidad reconocible, coherente y profesional. Trabajaremos la esencia de la marca, su imagen visual y la manera de presentarla en redes sociales, integrando fundamentos de fotografía, edición y creación de contenido.",
  "dur": "4 horas",
  "precio": "$500",
  "foto": "img/curso-marca.jpg",
  "detalle": "Esta modalidad integra una introducción práctica a fotografía y edición y una introducción a creación de contenido y redes sociales. El foco principal es construir la marca personal y aprender a gestionarla con coherencia.",
  "resultado": "Al finalizar, la alumna tendrá una dirección definida para su marca personal, una propuesta de identidad visual, criterios para utilizar su logotipo, paleta de colores y tipografías, una estructura inicial de perfil digital y una guía básica para crear contenido que represente su marca y atraiga clientas.",
  "temario": [
   [
    "h",
    "MÓDULO 1 · ESENCIA Y DIRECCIÓN DE MARCA"
   ],
   [
    "li",
    "Qué es una marca personal y cómo se diferencia de un nombre o un logotipo."
   ],
   [
    "li",
    "Definir propósito, visión, valores y personalidad de marca."
   ],
   [
    "li",
    "Identificar fortalezas, estilo de trabajo y propuesta de valor."
   ],
   [
    "li",
    "Definir el tipo de clienta a la que se quiere atraer."
   ],
   [
    "li",
    "Cómo diferenciar la marca en un mercado competitivo."
   ],
   [
    "li",
    "Definir tono de voz, estilo de comunicación y mensajes principales."
   ],
   [
    "li",
    "Construir una presentación clara de quién eres y qué experiencia ofreces."
   ],
   [
    "h",
    "MÓDULO 2 · IDENTIDAD VISUAL"
   ],
   [
    "li",
    "Elección del nombre y presentación de la marca."
   ],
   [
    "li",
    "Creación y concepto del logotipo."
   ],
   [
    "li",
    "Versiones del logo y usos básicos."
   ],
   [
    "li",
    "Selección de paleta de colores principal y secundaria."
   ],
   [
    "li",
    "Selección de tipografías y jerarquías."
   ],
   [
    "li",
    "Estilo fotográfico y referencias visuales."
   ],
   [
    "li",
    "Elementos gráficos, patrones, iconos y recursos complementarios."
   ],
   [
    "li",
    "Cómo crear una identidad visual coherente y fácil de reconocer."
   ],
   [
    "li",
    "Cómo aplicar la identidad en publicaciones, historias, tarjetas y materiales digitales."
   ],
   [
    "h",
    "MÓDULO 3 · PERFIL DIGITAL Y PRESENCIA EN REDES"
   ],
   [
    "li",
    "Configuración y optimización del perfil profesional."
   ],
   [
    "li",
    "Nombre visible, biografía, foto de perfil y enlaces."
   ],
   [
    "li",
    "Organización de historias destacadas."
   ],
   [
    "li",
    "Cómo presentar servicios, ubicación y vías de reserva."
   ],
   [
    "li",
    "Coherencia visual entre el perfil y la identidad de marca."
   ],
   [
    "li",
    "Cómo construir una primera impresión que transmita confianza."
   ],
   [
    "h",
    "MÓDULO 4 · CONTENIDO Y COMUNICACIÓN DE MARCA"
   ],
   [
    "li",
    "Definir pilares de contenido de acuerdo con la identidad y los objetivos."
   ],
   [
    "li",
    "Cómo comunicar la propuesta de valor."
   ],
   [
    "li",
    "Ideas de contenido que conecten con potenciales clientas."
   ],
   [
    "li",
    "Cómo pensar desde la perspectiva de la clienta."
   ],
   [
    "li",
    "Creación de Reels, Stories, carruseles y publicaciones."
   ],
   [
    "li",
    "Mensajes, llamadas a la acción y comunicación de reservas."
   ],
   [
    "li",
    "Planificación básica de contenido semanal."
   ],
   [
    "h",
    "MÓDULO 5 · FOTOGRAFÍA Y ESTÉTICA VISUAL"
   ],
   [
    "li",
    "Fundamentos de fotografía para mostrar servicios y productos."
   ],
   [
    "li",
    "Setup básico de iluminación y fondos."
   ],
   [
    "li",
    "Cómo fotografiar trabajos de uñas con teléfono."
   ],
   [
    "li",
    "Encuadres, ángulos y detalles que reflejan la identidad de marca."
   ],
   [
    "li",
    "Edición básica de fotografías para mantener coherencia visual."
   ],
   [
    "li",
    "Cómo seleccionar imágenes para publicaciones y perfil."
   ],
   [
    "h",
    "MÓDULO 6 · ORGANIZACIÓN Y GESTIÓN DE LA MARCA"
   ],
   [
    "li",
    "Cómo mantener consistencia en colores, tipografías, fotografías y tono de voz."
   ],
   [
    "li",
    "Organización de archivos, logotipos, plantillas y recursos."
   ],
   [
    "li",
    "Cómo preparar plantillas reutilizables para redes sociales."
   ],
   [
    "li",
    "Cómo actualizar la identidad sin perder reconocimiento."
   ],
   [
    "li",
    "Rutina básica de gestión de redes y comunicación."
   ],
   [
    "li",
    "Cómo revisar la presencia digital y detectar oportunidades de mejora."
   ],
   [
    "h",
    "MÓDULO 7 · PLAN DE LANZAMIENTO Y PRIMEROS PASOS"
   ],
   [
    "li",
    "Cómo presentar la marca en redes sociales."
   ],
   [
    "li",
    "Qué publicar primero para explicar quién eres y qué ofreces."
   ],
   [
    "li",
    "Cómo presentar servicios y experiencia."
   ],
   [
    "li",
    "Cómo organizar una primera semana de publicaciones."
   ],
   [
    "li",
    "Cómo dirigir a las personas desde el contenido hacia la consulta o reserva."
   ],
   [
    "li",
    "Definir próximos pasos para desarrollar y fortalecer la marca."
   ]
  ]
 }
];
