/* ============================================================
   ri-corpus.js — Corpus único del curso de Recuperación de Información
   ------------------------------------------------------------
   Los ocho documentos (d1..d8) se usan en TODOS los módulos,
   ejercicios y laboratorios. Si un ejemplo numérico de un módulo
   cita un documento, debe ser uno de estos y con este texto exacto.
   El espejo en Python es laboratorio/datos.py.
   ============================================================ */
window.RI_CORPUS = {
  docs: [
    { id: "d1", title: "Qué es recuperar información", text: "La recuperación de información busca documentos relevantes para una necesidad de información. Un sistema de recuperación representa cada documento, construye un índice del vocabulario y ordena los resultados por relevancia. La consulta del usuario se compara con la representación de los documentos. La calidad del sistema se mide con precisión y exhaustividad." },
    { id: "d2", title: "El modelo booleano", text: "El modelo booleano responde consultas formadas con los operadores AND, OR y NOT. Un documento es relevante si satisface exactamente la expresión lógica. El modelo no ordena los resultados y no distingue entre un documento muy relevante y otro apenas relevante. Su fortaleza es el control preciso de la consulta." },
    { id: "d3", title: "El índice invertido", text: "El índice invertido asocia cada término del vocabulario con la lista de documentos que lo contienen. Esa lista se llama lista de posteo e incluye la frecuencia del término en cada documento. Con el índice invertido, una consulta se responde sin recorrer la colección completa. Las posiciones permiten responder consultas de frase." },
    { id: "d4", title: "Recuperación tolerante", text: "La recuperación tolerante acepta errores de escritura en la consulta. El diccionario del índice se organiza para buscar términos parecidos con distancia de edición o con índices de k-gramas. La corrección ortográfica propone el término más probable. El índice de k-gramas también sirve para consultas con comodines." },
    { id: "d5", title: "Construcción y compresión", text: "La construcción de índices procesa la colección en bloques. Cada bloque se ordena por término y se escribe en disco; después se fusionan las listas de posteo. La compresión reduce el tamaño del índice y el coste de lectura. Un índice comprimido ocupa menos memoria y responde más rápido." },
    { id: "d6", title: "El modelo vectorial", text: "El modelo de espacio vectorial representa documentos y consultas como vectores de pesos. El peso combina la frecuencia del término y su frecuencia inversa en la colección. La similitud del coseno mide el ángulo entre el vector de la consulta y el vector del documento. El sistema ordena los documentos por similitud." },
    { id: "d7", title: "Evaluar el sistema", text: "La evaluación de un sistema de recuperación compara los resultados con un juicio de relevancia. La precisión mide la proporción de documentos recuperados que son relevantes; la exhaustividad, la proporción de relevantes que se recuperaron. La precisión media promedio resume el ranking en un solo número." },
    { id: "d8", title: "Retroalimentación y expansión", text: "La retroalimentación de relevancia reformula la consulta a partir de documentos que el usuario marcó como relevantes. La expansión de la consulta añade términos relacionados tomados de un tesauro o de los propios documentos. Ambas técnicas mejoran la exhaustividad, pero pueden introducir ruido y desviar la consulta." }
  ],

  /* Consultas de referencia (los laboratorios pueden usar otras). */
  queries: {
    q1: "índice invertido",
    q2: "recuperación de relevancia",
    q3: "consulta AND relevancia",
    q4: "compresión del índice"
  },

  /* Juicios de relevancia graduados para el laboratorio de evaluación.
     La consulta evaluada es qEval; 0 significa no juzgado o no relevante. */
  qEval: "índice y documentos",
  judgments: { d1: 1, d3: 3, d4: 1, d5: 2 },

  /* Dos sistemas ficticios que devuelven los ocho documentos en distinto orden.
     Sirven para comparar MAP y NDCG con los mismos juicios. */
  systems: {
    A: ["d3", "d1", "d5", "d2", "d4", "d6", "d7", "d8"],
    B: ["d2", "d6", "d7", "d3", "d8", "d1", "d4", "d5"]
  }
};