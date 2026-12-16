/* ============================================================
   modelos.js — Exámenes modelo (simulacros fijos y reproducibles)

   Todos los modelos tienen ~60 preguntas y reparten la selección por
   disciplina y por módulo, para abarcar la mayor cantidad de temario
   posible en cada intento.

   Cada modelo declara:
     count    número de preguntas
     minutes  tiempo límite (0 = sin límite, para medir el ritmo real)
     seed     semilla del generador determinista
     weights  reparto por disciplina (opcional; por defecto, horas)

   La misma semilla produce siempre la misma selección: los intentos
   son comparables entre sí.
   ============================================================ */
window.EXAM_MODELS = window.EXAM_MODELS || [
  {
    id: "ritmo-60",
    title: "Diagnóstico de ritmo (60 preguntas, sin límite)",
    desc: "Sin reloj: sirve para medir cuánto tardas de verdad por pregunta. Con ese dato el resultado proyecta cuántas preguntas harías en 3 horas.",
    count: 60,
    minutes: 0,
    seed: 1101,
    weights: {
      arquitecturas: 1, software: 1, complejidad: 1, proyectos: 1, fundamentos: 1,
      programacion: 1, redes: 1, ia: 1, vision: 1, cientifica: 1
    }
  },
  {
    id: "modelo-a",
    title: "Modelo A (60 preguntas, 90 min)",
    desc: "Reparto proporcional a las horas del temario, 90 segundos por pregunta. El primer examen completo recomendado.",
    count: 60,
    minutes: 90,
    seed: 2202
  },
  {
    id: "modelo-b",
    title: "Modelo B (60 preguntas, 90 min)",
    desc: "Mismo tamaño, con más peso en fundamentos, algoritmos y arquitecturas, y selección distinta: úsalo para no memorizar el examen anterior.",
    count: 60,
    minutes: 90,
    seed: 3303,
    weights: {
      fundamentos: 12, complejidad: 10, arquitecturas: 9, redes: 7, ia: 7,
      programacion: 6, software: 6, vision: 6, cientifica: 5, proyectos: 4
    }
  },
  {
    id: "modelo-c",
    title: "Modelo C (60 preguntas, 90 min)",
    desc: "Selección distinta con más peso en las áreas aplicadas: redes, inteligencia artificial, visión, programación y software.",
    count: 60,
    minutes: 90,
    seed: 4404,
    weights: {
      redes: 10, ia: 10, vision: 9, programacion: 9, software: 8,
      arquitecturas: 7, complejidad: 6, fundamentos: 6, cientifica: 5, proyectos: 4
    }
  },
  {
    id: "prueba-3h",
    title: "Prueba de 3 horas (60 preguntas, 180 min)",
    desc: "Las condiciones reales de la prueba: tres horas de reloj. Compara tu tiempo final con los 180 minutos disponibles.",
    count: 60,
    minutes: 180,
    seed: 5505
  },
  {
    id: "resistencia-120",
    kind: "resistencia",
    title: "Examen de resistencia (120 preguntas, 180 min)",
    desc: "Banco largo con tope de 3 horas: no se trata de acertar todo, sino de ver cuántas preguntas alcanzas a responder en el tiempo real de la prueba. Al agotarse el reloj se entrega solo.",
    count: 120,
    minutes: 180,
    seed: 6606
  }
];
