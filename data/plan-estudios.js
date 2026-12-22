/* ============================================================
   plan-estudios.js — 72 programas del PCIC Tomo II
   AUTOGENERADO por tools/extract-plan.js el 2026-12-22T02:34:36.876Z
   NO editar a mano: regenerar con  node tools/extract-plan.js --pdf <ruta>
   ============================================================ */
window.PLAN = {
  "meta": {
    "source": "pp_computacion_tomo_ii.pdf",
    "extractedAt": "2026-12-22T02:34:36.875Z",
    "examDate": "2027-04-08",
    "totalPages": 208,
    "version": 2
  },
  "sections": [
    {
      "id": "basicas",
      "name": "Básicas (obligatorias)",
      "priority": 1,
      "programs": [
        {
          "id": "prog-arquitectura-de-computadoras",
          "slug": "arquitectura-de-computadoras",
          "name": "ARQUITECTURA DE COMPUTADORAS",
          "nameRaw": "ARQUITECTURA DE COMPUTADORAS",
          "sectionId": "basicas",
          "campoId": null,
          "caracter": "obligatoria",
          "priority": 1,
          "informativo": false,
          "campos": [
            "Teoría de la Computación",
            "Ingeniería de Software y Bases de Datos",
            "Inteligencia Artificial",
            "Computación Científica",
            "Señales, Imágenes y Ambientes Virtuales",
            "Redes y Seguridad en Cómputo"
          ],
          "credits": 6,
          "hoursWeek": 3,
          "hoursSemester": 48,
          "hoursTeoria": 3,
          "hoursPractica": 0,
          "objetivoGeneral": "El alumno comprenderá la organización de las computadoras digitales. Se pretende diseñar desde el punto de vista lógico los diferentes componentes de una computadora, específicamente se diseñara una copia de un microprocesador comercial. El alumno comprenderá también la diferencia entre las computadoras tipo CISC y RISC.",
          "objetivosEspecificos": [
            "Describir los elementos constitutivos y fundamentales de una computadora, así como su funcionamiento lógico y físico.",
            "Construir máquinas de estados usando memorias.",
            "Construir máquinas de estados usando secuenciadores",
            "Diseñar los componentes básicos de un microprocesador",
            "Diseñar un microprocesador comercial tipo CISC, el 6811, usando los componentes diseñados en la unidad anterior",
            "Aprender el concepto de procesamiento encauzado (PIPILINE) en las computadoras tipo RISC",
            "Describir las computadoras paralelas y las supercomputadoras"
          ],
          "units": [
            {
              "id": "u-arquitectura-de-computadoras-1",
              "num": 1,
              "title": "Conceptos basicos",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "1.1",
                  "text": "ESTRUCTURA BÁSICA DE UNA COMPUTADORA"
                },
                {
                  "num": "1.2",
                  "text": "TIPOS DE COMPUTADORAS"
                },
                {
                  "num": "1.2.1",
                  "text": "Computadoras secuenciales (CISC)"
                },
                {
                  "num": "1.2.2",
                  "text": "Computadoras paralelas"
                },
                {
                  "num": "1.2.3",
                  "text": "ProcesadoresEncauzados(RISC)"
                },
                {
                  "num": "1.3",
                  "text": "EL CONTROLADOR DE LA COMPUTADORA"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-arquitectura-de-computadoras-2",
              "num": 2,
              "title": "Construcción de máquinas de estados usando memorias",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "2.1",
                  "text": "DIRECCIONAMIENTO POR TRAYECTORIA"
                },
                {
                  "num": "2.2",
                  "text": "DIRECCIONAMIENTO ENTRADA-ESTADO"
                },
                {
                  "num": "2.3",
                  "text": "DIRECCIONAMIENTO IMPLÍCITO"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-arquitectura-de-computadoras-3",
              "num": 3,
              "title": "Construcción de máquinas de estados usando secuenciadores",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "3.1",
                  "text": "EL SECUENCIADOR BÁSICO"
                },
                {
                  "num": "3.2",
                  "text": "SECUENCIADORES Y MEMORIAS"
                },
                {
                  "num": "3.3",
                  "text": "IMPLANTACIÓN DE CARTAS ASM USANDO SECUENCIADORES"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-arquitectura-de-computadoras-4",
              "num": 4,
              "title": "Componentes básicos de un procesador.",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "4.1",
                  "text": "UNIDAD DE CONTROL DE LA COMPUTADORA"
                },
                {
                  "num": "4.2",
                  "text": "UNIDAD DE PROCESOS ARITMÉTICOS"
                },
                {
                  "num": "4.3",
                  "text": "REGISTROS INTERNOS"
                },
                {
                  "num": "4.4",
                  "text": "UNIDAD DE CONTROL DE PROGRAMA"
                },
                {
                  "num": "4.5",
                  "text": "REGISTRO DE ESTADOS O BANDERAS"
                },
                {
                  "num": "4.6",
                  "text": "UNIDAD DE CONTROL DE INTERRUPCIONES."
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-arquitectura-de-computadoras-5",
              "num": 5,
              "title": "Diseño de un procesador cisc comercial de 8 bits.",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "5.1",
                  "text": "ARQUITECTURA DEL MICROPROCESADOR 6811"
                },
                {
                  "num": "5.2",
                  "text": "TIPOS DE INSTRUCCIONES"
                },
                {
                  "num": "5.3",
                  "text": "MICROPROGRAMACIÓN"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-arquitectura-de-computadoras-6",
              "num": 6,
              "title": "Computadoras tipo risc.",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "6.1",
                  "text": "Definición de procesamiento encauzado (PIPELINE)."
                },
                {
                  "num": "6.2",
                  "text": "Procesamiento encauzado (PIPELINE) en el diseño de ALUs"
                },
                {
                  "num": "6.3",
                  "text": "Procesamiento encauzado (PIPELINE) en los procesadores"
                },
                {
                  "num": "6.3.1",
                  "text": "Microprocesador MIPS"
                },
                {
                  "num": "6.3.2",
                  "text": "Microprocesador Power PC"
                },
                {
                  "num": "6.3.3",
                  "text": "Microprocesador PIC"
                },
                {
                  "num": "6.4",
                  "text": "Restricciones de diseño."
                },
                {
                  "num": "6.4.1",
                  "text": "Dependencias entre los registros"
                },
                {
                  "num": "6.4.2",
                  "text": "Saltos condicionales"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-arquitectura-de-computadoras-7",
              "num": 7,
              "title": "Computadoras paralelas",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "7.1",
                  "text": "Características generales."
                },
                {
                  "num": "7.2",
                  "text": "Arquitecturas SIMD (Matriciales)"
                },
                {
                  "num": "7.3",
                  "text": "Arquitecturas MISD (Superpipeline)"
                },
                {
                  "num": "7.4",
                  "text": "Arquitecturas MIMD (Interconectadas)"
                }
              ],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "Savage, Jesús y Vazquez, Gabriel , Diseño de Microprocesadores , Facultad de Ingeniería, UNAM, México, 2004.",
            "Hennessy, John L. and Patterson David A., Computer organization & design: The hardware-software interface , Kaufmann Publishers, Inc., San Francisco, 1994.",
            "Lynch, Michel A., Microprogrammed state machine design , CRC Press, Boca Raton, 1993.",
            "Mano, Morris M., Computer engineering hardware design , Prentice-Hall, Englewood Cliffs, 1988.",
            "Mano, Morris M., Computer system architecture , Prentice-Hall, Englewood Cliffs, 1999.",
            "Mick, J. and Brick, Bit - slice microprocessor design , McGraw - Hill, New York, 1980."
          ],
          "bibliografiaComplementariaRaw": [
            "Coelho, David R., The VHDL handbook, Kluwer Academic Publishers, Boston, 1989.",
            "Coelho, David R., The VHDL handbook , Kluwer Academic Publishers, Boston, 1989.",
            "Altera Corporation, User configurable logic data book , Santa Clara,1988",
            "Altera Corporation, MAX7000 programmable logic device family data sheet , ,",
            "Xilinx Corporation, User configurable logic data book , ,"
          ],
          "sourcePages": [
            5,
            7
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b001",
            "b002",
            "b003",
            "b004",
            "b005",
            "b006"
          ],
          "bibliografiaComplementariaRefs": [
            "b007",
            "b007",
            "b008",
            "b009",
            "b010"
          ]
        },
        {
          "id": "prog-automatas-y-lenguajes-formales",
          "slug": "automatas-y-lenguajes-formales",
          "name": "AUTÓMATAS Y LENGUAJES FORMALES",
          "nameRaw": "AUTOMATAS Y LENGUAJES FORMALES",
          "sectionId": "basicas",
          "campoId": null,
          "caracter": "obligatoria",
          "priority": 1,
          "informativo": false,
          "campos": [
            "Teoría de la Computación",
            "Ingeniería de Software y Bases de Datos",
            "Inteligencia Artificial",
            "Computación Científica",
            "Señales, Imágenes y Ambientes Virtuales",
            "Redes y Seguridad en Cómputo"
          ],
          "credits": 6,
          "hoursWeek": 3,
          "hoursSemester": 48,
          "hoursTeoria": 3,
          "hoursPractica": 0,
          "objetivoGeneral": "El alumno manejará conocimientos tanto de principios básicos como avanzados de autómatas y lenguajes formales",
          "objetivosEspecificos": [
            "Analizar los lenguajes regulares y autómatas finitos",
            "Analizar los lenguajes libres de contexto y autómatas de pila",
            "Analizar los lenguajes recursivamente enumerables y máquinas de Turing",
            "Aplicar los conceptos de decidibilidad",
            "Desarrollar aplicaciones de lenguajes formales"
          ],
          "units": [
            {
              "id": "u-automatas-y-lenguajes-formales-1",
              "num": 1,
              "title": "Lenguajes regulares y autómatas finitos",
              "hoursT": 10,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "1.1",
                  "text": "Autómatas finitos deterministas, no deterministas y otras variantes"
                },
                {
                  "num": "1.2",
                  "text": "Expresiones regulares y su equivalencia con autómatas finitos"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-automatas-y-lenguajes-formales-2",
              "num": 2,
              "title": "Lenguajes libres de contexto y autómatas de pila",
              "hoursT": 10,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "2.1",
                  "text": "Gramáticas libres de contexto"
                },
                {
                  "num": "2.2",
                  "text": "Autómatas de pila"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-automatas-y-lenguajes-formales-3",
              "num": 3,
              "title": "Lenguajes recursivamente enumerables y máquinas de Turing",
              "hoursT": 10,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "3.1",
                  "text": "Máquinas de Turing"
                },
                {
                  "num": "3.2",
                  "text": "Lenguajes recursivos y recursivamente enumerables"
                },
                {
                  "num": "3.3",
                  "text": "Equivalencia de las máquinas de Turing y las gramáticas sin restricciones"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-automatas-y-lenguajes-formales-4",
              "num": 4,
              "title": "Decidibilidad",
              "hoursT": 9,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "4.1",
                  "text": "Problemas indecidibles"
                },
                {
                  "num": "4.2",
                  "text": "Teorema de Rice"
                },
                {
                  "num": "4.3",
                  "text": "Clasificación de problemas indecidibles"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-automatas-y-lenguajes-formales-5",
              "num": 5,
              "title": "Aplicaciones de lenguajes formales",
              "hoursT": 9,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "5.1",
                  "text": "Aplicaciones en compiladores"
                },
                {
                  "num": "5.2",
                  "text": "Aplicaciones en procesamiento de lenguajes naturales"
                },
                {
                  "num": "5.3",
                  "text": "Aplicaciones en teoría de la concurrencia"
                },
                {
                  "num": "5.4",
                  "text": "Otras aplicaciones"
                }
              ],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "Dexter C. Kozen , Automata and Computability. Undergraduate Texts in Computer Science , Springer,1997.",
            "Michael Sipser, Introduction to the Theory of Computation , PWS Publishing Company, 1997.",
            "Thomas A. Sudkamp y , et_al., Languages and Machines , Addison Wesley, , 1997.",
            "Song Y Yan y , et_al., Formal Languages and Machine Computation , World Scientific, 1, 1998."
          ],
          "bibliografiaComplementariaRaw": [
            "Martin Davis, Computability, Complexity and Languages: Fundamentals of Theoretical Computer Science , Academic Press, 1983.",
            "J.E. Hopcroft and J. Ullman, Introduction to Automata Theory, Languages, and Computation , Addison Wesley,1979.",
            "G. Rozenberg and A. Salomaa, editores., Handbook of Formal Languages, volumen 1 , Springer, 1997.",
            "G. Rozenberg and A. Salomaa, editores, Han dbook of Formal Languages, vol u men 2 , Springer, 1997."
          ],
          "sourcePages": [
            8,
            9
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b011",
            "b012",
            "b013",
            "b014"
          ],
          "bibliografiaComplementariaRefs": [
            "b015",
            "b016",
            "b017",
            "b018"
          ]
        },
        {
          "id": "prog-diseno-y-analisis-de-algoritmos",
          "slug": "diseno-y-analisis-de-algoritmos",
          "name": "DISEÑO Y ANÁLISIS DE ALGORITMOS",
          "nameRaw": "DISEÑO Y ANALISIS DE ALGORITMOS",
          "sectionId": "basicas",
          "campoId": null,
          "caracter": "obligatoria",
          "priority": 1,
          "informativo": false,
          "campos": [
            "Teoría de la Computación",
            "Ingeniería de Software y Bases de Datos",
            "Inteligencia Artificial",
            "Computación Científica",
            "Señales, Imágenes y Ambientes Virtuales",
            "Redes y Seguridad en Cómputo"
          ],
          "credits": 6,
          "hoursWeek": 3,
          "hoursSemester": 48,
          "hoursTeoria": 3,
          "hoursPractica": 0,
          "objetivoGeneral": "El alumno manejará con efectividad conocimientos y habilidades técnicas avanzadas en diseño y análisis de algoritmos.",
          "objetivosEspecificos": [
            "Presentar los conceptos fundamentales del diseño y análisis de algoritmos.",
            "Implementar algoritmos de ordenación y búsquedas.",
            "Aplicar la programación dinámica.",
            "Aplicar los algoritmos greedy.",
            "Analizar los algoritmos en gráficas.",
            "Definir y analizar los problemas NP."
          ],
          "units": [
            {
              "id": "u-diseno-y-analisis-de-algoritmos-1",
              "num": 1,
              "title": "Introducción",
              "hoursT": 8,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "1.1",
                  "text": "Algoritmos"
                },
                {
                  "num": "1.2",
                  "text": "Complejidad"
                },
                {
                  "num": "1.3",
                  "text": "Algunos ejemplos"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-diseno-y-analisis-de-algoritmos-2",
              "num": 2,
              "title": "Ordenación y Búsquedas",
              "hoursT": 8,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "2.1",
                  "text": "Cota inferior"
                },
                {
                  "num": "2.2",
                  "text": "MergeSort"
                },
                {
                  "num": "2.3",
                  "text": "HeapSort"
                },
                {
                  "num": "2.4",
                  "text": "QuickSort"
                },
                {
                  "num": "2.5",
                  "text": "Ordenación en tiempo lineal"
                },
                {
                  "num": "2.6",
                  "text": "Búsquedas binarias"
                },
                {
                  "num": "2.7",
                  "text": "Árboles binarios"
                },
                {
                  "num": "2.8",
                  "text": "Mediana y k-selección"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-diseno-y-analisis-de-algoritmos-3",
              "num": 3,
              "title": "Programación Dinámica",
              "hoursT": 8,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "3.1",
                  "text": "Elementos de la programación dinámica"
                },
                {
                  "num": "3.2",
                  "text": "Multiplicación de matrices"
                },
                {
                  "num": "3.3",
                  "text": "Subsucesión común mas larga"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-diseno-y-analisis-de-algoritmos-4",
              "num": 4,
              "title": "Algoritmos Greedy",
              "hoursT": 8,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "4.1",
                  "text": "La estrategia greedy"
                },
                {
                  "num": "4.2",
                  "text": "Códigos de Huffman"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-diseno-y-analisis-de-algoritmos-5",
              "num": 5,
              "title": "Algoritmos en Gráficas",
              "hoursT": 8,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "5.1",
                  "text": "Representación de Gráficas"
                },
                {
                  "num": "5.2",
                  "text": "Búsquedas en profundidad y amplitud"
                },
                {
                  "num": "5.3",
                  "text": "Árbol generador de peso mínimo"
                },
                {
                  "num": "5.4",
                  "text": "La ruta más corta"
                },
                {
                  "num": "5.5",
                  "text": "Flujos en redes"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-diseno-y-analisis-de-algoritmos-6",
              "num": 6,
              "title": "Problemas NP",
              "hoursT": 8,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "6.1",
                  "text": "Tiempo polinomial"
                },
                {
                  "num": "6.2",
                  "text": "NP-Completez"
                },
                {
                  "num": "6.3",
                  "text": "Reducción de problemas"
                },
                {
                  "num": "6.4",
                  "text": "Pruebas de NP-Completez"
                },
                {
                  "num": "6.5",
                  "text": "Lista de problemas NP-completos Se cubrirán opcionalmente algunos temas extras de relevancia sobre el Diseño y Análisis de Algoritmos como: Geometría Computacional Algoritmos Distribuidos Algoritmos Paralelos Estructuras de Datos Dinámicas"
                }
              ],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "T.H. Cormen, C.E. Leiserson, R. L. Riverst, C. Stein. Introduction to Algorithms, 2nd Ed. The MIT Press, 2003.",
            "J. Kleinberg, E. Tardos. Algorithm Design. Addison-Wesley. 2006.",
            "A.V. Aho, J.E. Hopcroft, J. D. Ullman. Data Strcutures and Algorithms. Addison-Wesley, 1983."
          ],
          "bibliografiaComplementariaRaw": [
            "J.A. Bondy, U.S.R. Murty. Graph Theory with Applications. American Elseiver, 1976.",
            "F.P. Preparata, M.I. Shamos. Computational Geometry: An Introduc¬tion. Springer-Verlag, 1985.",
            "M. de Berg, M. van Kreveld, M. Overmars, 0. Schwarzkopf. Compu¬tational Geometry (3rd ed.), Springer Verlag, Berlin, 2008."
          ],
          "sourcePages": [
            10,
            11
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b019",
            "b020",
            "b021"
          ],
          "bibliografiaComplementariaRefs": [
            "b022",
            "b023",
            "b024"
          ]
        },
        {
          "id": "prog-programacion-avanzada",
          "slug": "programacion-avanzada",
          "name": "PROGRAMACIÓN AVANZADA",
          "nameRaw": "PROGRAMACION AVANZADA",
          "sectionId": "basicas",
          "campoId": null,
          "caracter": "obligatoria",
          "priority": 1,
          "informativo": false,
          "campos": [
            "Teoría de la Computación",
            "Ingeniería de Software y Bases de Datos",
            "Inteligencia Artificial",
            "Computación Científica",
            "Señales, Imágenes y Ambientes Virtuales",
            "Redes y Seguridad en Cómputo"
          ],
          "credits": 6,
          "hoursWeek": 3,
          "hoursSemester": 48,
          "hoursTeoria": 3,
          "hoursPractica": 0,
          "objetivoGeneral": "El alumno dominará los conceptos y técnicas avanzadas de programación, centrando la atención en el paradigma de programación orientada a objetos, concurrencia y el modelo cliente-servidor. Los conceptos se implementarán con el lenguaje de modelado unificado UML. Objetivos espe cíficos: Al término del curso el alumno será capaz de aplicar: 1. Los distintos tipos de lenguajes que existen para programar. 2. Los conceptos básicos de programación orientada a objetos. 3. Los conceptos básicos de concurrencia y sincronización, así como los de distribución de objetos en red. 4. El diseño y programación de una aplicación en internet (WEB) utilizando la arquitectura Modelo-Vista- Controlador (MVC), el lenguaje de programación Java y acceso a base de datos.",
          "objetivosEspecificos": [],
          "units": [
            {
              "id": "u-programacion-avanzada-1",
              "num": 1,
              "title": "Introducción a tipos de lenguajes de programación.",
              "hoursT": 3,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "1.1",
                  "text": "Lenguajes compilados."
                },
                {
                  "num": "1.2",
                  "text": "Lenguajes interpretados"
                },
                {
                  "num": "1.3",
                  "text": "Lenguajes de ?script?"
                },
                {
                  "num": "1.4",
                  "text": "Lenguajes declarativos."
                },
                {
                  "num": "1.5",
                  "text": "Lenguajes visuales"
                },
                {
                  "num": "1.1",
                  "text": "Clases."
                },
                {
                  "num": "1.2",
                  "text": "Objetos."
                },
                {
                  "num": "1.3",
                  "text": "Herencia."
                },
                {
                  "num": "1.4",
                  "text": "Relaciones de uso."
                },
                {
                  "num": "1.5",
                  "text": "Generadores."
                },
                {
                  "num": "1.6",
                  "text": "Iteradores."
                },
                {
                  "num": "1.7",
                  "text": "Manejo de excepciones."
                },
                {
                  "num": "1.8",
                  "text": "Paquetes (módulos)."
                },
                {
                  "num": "1.9",
                  "text": "Interfaces."
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-programacion-avanzada-2",
              "num": 2,
              "title": "Conceptos de programación orientada a objetos.",
              "hoursT": 12,
              "hoursP": 0,
              "subtopics": [],
              "state": "temario"
            },
            {
              "id": "u-programacion-avanzada-3",
              "num": 3,
              "title": "Concurrencia y distribución.",
              "hoursT": 15,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "3.1",
                  "text": "Hilos de control ( threads )."
                },
                {
                  "num": "3.2",
                  "text": "Sincronización."
                },
                {
                  "num": "3.3",
                  "text": "Tipos de datos para la concurrencia (colas concurrentes)."
                },
                {
                  "num": "3.4",
                  "text": "Conexión a servidores."
                },
                {
                  "num": "3.5",
                  "text": "Invocación a métodos remotos."
                },
                {
                  "num": "3.6",
                  "text": "Arquitectura cliente-servidor."
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-programacion-avanzada-4",
              "num": 4,
              "title": "Programación de aplicaciones WEB.",
              "hoursT": 18,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "4.1",
                  "text": "La arquitectura MVC ( Model-View-Controller )."
                },
                {
                  "num": "4.2",
                  "text": "Servlets y JSP´s."
                },
                {
                  "num": "4.3",
                  "text": "Conexión a base de datos."
                }
              ],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "Booch, G., Maksimchuk, R. A., Engel, M. W., Young, Object-Oriented Analysis and Design with Applications , Addison- Wesley, 3rd edition, 2007.",
            "Booch, G., Rumbaugh, J., and Jacobson, I., Unified Modeling Language User Guide , Addison-Wesley, 2005.",
            "Horstmann, C. S. and Cornell, G., Core Java 2: Vol II Advanced Features. Pearson Prentice Hall.,2005.",
            "John Allen Robinson, Software design for engineers and scientists , Newnes.2004.",
            "Smith, M., Java: an Object-Oriented Language , Mac Graw Hill, 2000.",
            "Brian Kernigan & P. J. Plauger, The elements of programming style , Mcgraw-Hill 2nd edition, 1978."
          ],
          "bibliografiaComplementariaRaw": [
            "Aho, A. V., Lam, M. S., Sethi, R., and Ullman, JD Compilers, principles, techniques and tools , Addison Wesley, second edition, 2007.",
            "Herlihy, M. and Shavit, N., The Art of Multiprocessor Programming , Morgan Kaufmann,2008.",
            "Kernighan, B. W. and Pike, R., The Practice of Programming. Addison-Wesley Professional Computing Series , Addison- Wesley,1999.",
            "Martelli, A., Python in a Nutshell , O’Reilly Media, Inc., 2nd edition, 2006.",
            "Steve McConnell, Code Complete , Microsoft-Press 2nd edition,2004.",
            "M. A. Jackson, Principles on Programming Design , Academic Press.",
            "Bundi Kurnhiawn, Java for de Web with Servlets, JSP and EJB , Sams, 2004.",
            "Alan R. Williamson and Ceri L. Moran, Java Database Programming: Servlet & JDBC , Prentice Hall., 1998."
          ],
          "sourcePages": [
            12,
            15
          ],
          "anomalies": [
            "subtema-duplicado-en-u1:1.1",
            "subtema-duplicado-en-u1:1.2",
            "subtema-duplicado-en-u1:1.3",
            "subtema-duplicado-en-u1:1.4",
            "subtema-duplicado-en-u1:1.5",
            "unidad-2-sin-subtemas-en-contenido"
          ],
          "bibliografiaBasicaRefs": [
            "b025",
            "b026",
            "b027",
            "b028",
            "b029",
            "b030"
          ],
          "bibliografiaComplementariaRefs": [
            "b031",
            "b032",
            "b033",
            "b034",
            "b035",
            "b036",
            "b037",
            "b038"
          ]
        }
      ]
    },
    {
      "id": "especializadas",
      "name": "Especializadas (obligatorias de elección)",
      "priority": 2,
      "programs": [
        {
          "id": "prog-ingenieria-de-software",
          "slug": "ingenieria-de-software",
          "name": "INGENIERÍA DE SOFTWARE",
          "nameRaw": "INGENIERÍA DE SOFTWARE",
          "sectionId": "especializadas",
          "campoId": null,
          "caracter": "obligatoria-eleccion",
          "priority": 2,
          "informativo": false,
          "campos": [
            "Ingeniería de Software y Bases de Datos"
          ],
          "credits": 6,
          "hoursWeek": 3,
          "hoursSemester": 48,
          "hoursTeoria": 3,
          "hoursPractica": 0,
          "objetivoGeneral": "El alumno utilizará con efectividad los conceptos principales que conforman la Ingeniería de Software moderna, sus técnicas actuales así como los modelos de referencia de los procesos de desarrollo de software con calidad.",
          "objetivosEspecificos": [
            "Definir los conceptos y el resumen histórico de la Ingeniería de Software",
            "Definir el concepto y presentación de los modelos de procesos más importantes",
            "Definir los conceptos y formas de especificación de los requerimientos de software",
            "Comprender el objetivo de las fases de análisis y diseño, el concepto de patrones de diseño y arquitectura de software",
            "Comprender los conceptos de verificación y validación y el proceso de pruebas",
            "Definir las principales actividades de administración de proyectos",
            "Definir el concepto y principales métricas para proyectos de software",
            "Presentar los aspectos principales de algunos temas novedosos de IS"
          ],
          "units": [
            {
              "id": "u-ingenieria-de-software-1",
              "num": 1,
              "title": "Introducción a la Ingeniería de Software",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "1.1",
                  "text": "¿Qué es la Ingeniería de Software (IS)?"
                },
                {
                  "num": "1.2",
                  "text": "Historia de la IS"
                },
                {
                  "num": "1.3",
                  "text": "Software: su naturaleza y cualidades"
                },
                {
                  "num": "1.4",
                  "text": "Principios de la IS"
                },
                {
                  "num": "1.5",
                  "text": "El rol de Ingeniero de Software"
                },
                {
                  "num": "1.6",
                  "text": "Ingeniería de Sistemas Proces os de desarrollo de software"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-ingenieria-de-software-2",
              "num": 2,
              "title": "Procesos de desarrollo de software",
              "hoursT": 12,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "2.1",
                  "text": "Proceso de software y su modelo de conceptos con UML"
                },
                {
                  "num": "2.2",
                  "text": "Modelos de marcos de ciclo de vida del software"
                },
                {
                  "num": "2.3",
                  "text": "Procesos de ciclo de vida de software ISO/IEC12207"
                },
                {
                  "num": "2.4",
                  "text": "Introducción CMMI y evaluaciones de procesos"
                },
                {
                  "num": "2.5",
                  "text": "Personal Software Process (PSP) y Team Software Process (TSPi)"
                },
                {
                  "num": "2.6",
                  "text": "Proceso Unificado de Desarrollo de Software y RUP"
                },
                {
                  "num": "2.7",
                  "text": "ISO/IEC 15504 y niveles de capacidad de procesos"
                },
                {
                  "num": "2.8",
                  "text": "MoProSoft , Modelo de procesos para la industria de sof ware en México y su método de evaluación EvalProSoft"
                },
                {
                  "num": "2.9",
                  "text": "Mejora de procesos de software"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-ingenieria-de-software-3",
              "num": 3,
              "title": "Requerimientos",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "3.1",
                  "text": "¿Qué son los requerimientos de software?"
                },
                {
                  "num": "3.2",
                  "text": "Ingeniería de Requerimientos"
                },
                {
                  "num": "3.3",
                  "text": "Captura, Especificación y Análisis de"
                },
                {
                  "num": "3.4",
                  "text": "Administración de Requerimientos"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-ingenieria-de-software-4",
              "num": 4,
              "title": "Análisis y diseño de software",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "4.1",
                  "text": "¿Qué es análisis y diseño de software?"
                },
                {
                  "num": "4.2",
                  "text": "Introducción a patrones de arquitectura y diseño de software"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-ingenieria-de-software-5",
              "num": 5,
              "title": "Verificación, validación y pruebas de software",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "5.1",
                  "text": "Conceptos básicos"
                },
                {
                  "num": "5.2",
                  "text": "Proceso de pruebas"
                },
                {
                  "num": "5.3",
                  "text": "Revisiones e Inspecciones"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-ingenieria-de-software-6",
              "num": 6,
              "title": "Administración de proyectos de software",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "6.1",
                  "text": "Inicio"
                },
                {
                  "num": "6.2",
                  "text": "Planeación"
                },
                {
                  "num": "6.3",
                  "text": "Seguimiento"
                },
                {
                  "num": "6.4",
                  "text": "Cierre"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-ingenieria-de-software-7",
              "num": 7,
              "title": "Métricas básicas para proyectos de software",
              "hoursT": 3,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "7.1",
                  "text": "Conceptos"
                },
                {
                  "num": "7.2",
                  "text": "Tiempo, tamaño, defectos"
                },
                {
                  "num": "7.3",
                  "text": "Modelo GQM"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-ingenieria-de-software-8",
              "num": 8,
              "title": "Nuevas tendencias en Ingeniería de Software",
              "hoursT": 3,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "8.1",
                  "text": "Procesos Ágiles"
                },
                {
                  "num": "8.2",
                  "text": "Programación por aspectos"
                },
                {
                  "num": "8.3",
                  "text": "Nuevas tecnologías de desarrollo J2EE y .NET"
                }
              ],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "Shari Lawrence Pfleeger, Joanne M. Atlee y Otros, Software engineering: theory and practice , Pearson Education, New Jersey, 2006.",
            "Sommerville, Ian y y Otros, Ingeniería de Software , Pearson Education, México, 2002.",
            "Endres Albert y Dieter Rombach y Otros, A Handbook of Software and Systems Engineering , Addison-Wesley, 2003.",
            "Mary Beth Chrissis, Mike Konrad, Sandy Shrum y Otros, CMMI: Guidelines For Process Integration And Product Improvement , Addison-Wesley, Mexico City, 2003.",
            "Humphrey, Watts S. y Otros, Introduction To The Personal Software Process , Addison-Wesley, Massachusetts, 1997.",
            "Humphrey, Watts S. y Otros, Introduction To The Team Software Process(Sm) , Addison-Wesley, Massachusetts, 2000.",
            "Jacobson, Grady Booch, James Rumbaugh y Otros, The Unified Software Development Process , Addison-Wesley, Mass, 1999.",
            "Gamma, Erich y Otros, Design Patterns: Elements Of Reusable Object-Oriented Software , Addison-Wesley, Massachusetts, 1995.",
            "Software Engineering Code of Ethics and Professional Practice IEEE-CS/ACM Joint Task on Software Engineering Ethics and Professional Practice , 1998.",
            "Information Technology -- Guide For ISO/IEC 12207 (Software Life Cycle Processes), 1998.",
            "ISO/IEC 15504 Software Process Assesment, part 2, 2003."
          ],
          "bibliografiaComplementariaRaw": [
            "Humphrey, Watts S. y Otros, A Discipline For Software Engineering , Addison-Wesley, Massachusetts, 1995.",
            "Tim Koomen, Martin Pol y Otros, Test Process Improvement: A Practical Step-By-Step Guide To Structured Testing , Addison-Wesley, Pearson Eduction, England, 1999.",
            "Boris Beizer y Otros, Software Is Different , Software Quality Professional, 1998.",
            "PMI Standards Committee y Otros, A Guide To The Project Management Body Of Knowledge , Project Management Institute, Pennsylvania, 1996.",
            "Suzanne And James Robertson y Otros, Mastering The Requirements Process , Addison-Wesley, England; Mexico City, 1999.",
            "Eric J. Braude, Marcia González Osuna, Roberto Val y Otros, Ingeniería de Software: Una Perspectiva Orientada A Objetos , Alfaomega, México, 2003.",
            "Scott W. Ambler y Otros, Agile Modeling, Effective Practices for Extreme Programming and the Unified Process , John Wiley & Sons, New York, 2002.",
            "Mary Shaw, Three Patterns That Help Explain the Development Of Software Engineering, Seminar 9635, History of Software Engineering , Schlob Dagstuhl, 1996.",
            "H. Oktaba, Modelo de Procesos para la Industria de Software-Moprosoft-Versión 1.3 software.net.mx , 2005.",
            "Hanna Oktaba, Guadalupe Ibarguengoitia González, Software Process Modeled With Objects: Static View Iberoamerican Journal of Computer Science, CIC-IPN , México, Vol. 1, No. 4, 228-238, 1998.",
            "www.swebok.com, Softwa SWEBOK, version Trial 1.0re Engineering Body Of Knowledge IEEE , 2001."
          ],
          "sourcePages": [
            16,
            18
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b039",
            "b040",
            "b041",
            "b042",
            "b043",
            "b044",
            "b045",
            "b046",
            "b047",
            "b048",
            "b049"
          ],
          "bibliografiaComplementariaRefs": [
            "b050",
            "b051",
            "b052",
            "b053",
            "b054",
            "b055",
            "b056",
            "b057",
            "b058",
            "b059",
            "b060"
          ]
        },
        {
          "id": "prog-inteligencia-artificial",
          "slug": "inteligencia-artificial",
          "name": "INTELIGENCIA ARTIFICIAL",
          "nameRaw": "INTELIGENCIA ARTIFICIAL",
          "sectionId": "especializadas",
          "campoId": null,
          "caracter": "obligatoria-eleccion",
          "priority": 2,
          "informativo": false,
          "campos": [
            "Inteligencia Artificial"
          ],
          "credits": 6,
          "hoursWeek": 3,
          "hoursSemester": 48,
          "hoursTeoria": 3,
          "hoursPractica": 0,
          "objetivoGeneral": "Al terminar el curso el alumno manejará con efectividad los conceptos básicos de la Inteligencia Artificial correspondientes a las áreas de resolución de problemas, de representación de conocimiento y planificación de soluciones. Será capaz de presentarlos y analizarlos con argumentos propios.",
          "objetivosEspecificos": [
            "Al terminar el curso el alumno será capaz de:",
            "Presentar la problemática general a la que se interesa la inteligencia artificial, de su historia y de los objetivos de la materia",
            "Establecer el marco conceptual general de creación de agentes inteligentes",
            "Describir y análizar los algoritmos y métodos heurísticos de búsqueda de soluciones",
            "Describir y analizar los algoritmos y métodos de búsqueda basados en el manejo de restricciones",
            "Describir y analizar los métodos de programación de juegos bipersonales",
            "Entender la lógica proposicional y su utilización en la representación de conocimiento",
            "Describir y analizar los algoritmos de inferencia más utilizados en la lógica de primer orden",
            "Definir los principales conceptos y modelos de representación del conocimiento",
            "Describir y analizar los principales métodos de planificación",
            "Describir y analizar los problemas y métodos de solución, en el uso práctico de la planificación y ejecución de planes.",
            "Describir y analizar los principales temas filosóficos y éticos relacionados con la inteligencia artificial",
            "Presentar con sus propias palabras los fundamentos filosóficos de la IA"
          ],
          "units": [
            {
              "id": "u-inteligencia-artificial-1",
              "num": 1,
              "title": "Introducción",
              "hoursT": 2,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "1.1",
                  "text": "¿Qué es la inteligencia artificial?"
                },
                {
                  "num": "1.2",
                  "text": "Fundamentos de la inteligencia artificial"
                },
                {
                  "num": "1.3",
                  "text": "Historia de la inteligencia artificial"
                },
                {
                  "num": "1.4",
                  "text": "Panorámica actual de la inteligencia artificial"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-inteligencia-artificial-2",
              "num": 2,
              "title": "Agentes inteligentes",
              "hoursT": 1,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "2.1",
                  "text": "El concepto de racionalidad"
                },
                {
                  "num": "2.2",
                  "text": "La naturaleza del entorno"
                },
                {
                  "num": "2.3",
                  "text": "La estructura de los agentes"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-inteligencia-artificial-3",
              "num": 3,
              "title": "Métodos de búsqueda basados en información",
              "hoursT": 4,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "3.1",
                  "text": "Estrategias heurísticas de búsqueda"
                },
                {
                  "num": "3.2",
                  "text": "Funciones heurísticas"
                },
                {
                  "num": "3.3",
                  "text": "Algoritmos de búsqueda local y problemas de optimización"
                },
                {
                  "num": "3.4",
                  "text": "Búsqueda local en espacios contínuos"
                },
                {
                  "num": "3.5",
                  "text": "Búsquedas en línea de entornos desconocidos"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-inteligencia-artificial-4",
              "num": 4,
              "title": "Soluciones de problemas basados en la satisfacción de restricciones",
              "hoursT": 3,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "4.1",
                  "text": "Problemas de satisfacción de restricciones"
                },
                {
                  "num": "4.2",
                  "text": "Búsqueda con retroceso para problemas de satisfacción de restricciones"
                },
                {
                  "num": "4.3",
                  "text": "Búsqueda local para problemas de satisfacción de restricciones"
                },
                {
                  "num": "4.4",
                  "text": "Estructuración de problemas"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-inteligencia-artificial-5",
              "num": 5,
              "title": "Métodos de búsqueda de soluciones en juegos",
              "hoursT": 3,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "5.1",
                  "text": "Juegos"
                },
                {
                  "num": "5.2",
                  "text": "Decisiones óptimas en juegos"
                },
                {
                  "num": "5.3",
                  "text": "Decisiones imperfectas en tiempo real"
                },
                {
                  "num": "5.4",
                  "text": "Juegos con componentes de azar"
                },
                {
                  "num": "5.5",
                  "text": "Estado del arte de programas de juegos"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-inteligencia-artificial-6",
              "num": 6,
              "title": "Agentes lógicos",
              "hoursT": 3,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "6.1",
                  "text": "Agentes cognitivos"
                },
                {
                  "num": "6.2",
                  "text": "Lógica proposicional como formalismo de"
                },
                {
                  "num": "6.3",
                  "text": "Métodos de inferencia de la lógica proposicional"
                },
                {
                  "num": "6.4",
                  "text": "Agentes basados en lógica proposicional"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-inteligencia-artificial-7",
              "num": 7,
              "title": "Lógica de primer orden",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "7.1",
                  "text": "Sintaxis y semántica de la lógica de primer orden"
                },
                {
                  "num": "7.2",
                  "text": "Lógica de primer orden como formalismo de"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-inteligencia-artificial-8",
              "num": 8,
              "title": "Métodos de inferencia en lógica de primer orden",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "8.1",
                  "text": "Introducción"
                },
                {
                  "num": "8.2",
                  "text": "Unificación"
                },
                {
                  "num": "8.3",
                  "text": "Encadenamiento hacia adelante"
                },
                {
                  "num": "8.4",
                  "text": "Encadenamiento hacia atrás"
                },
                {
                  "num": "8.5",
                  "text": "Método de la Resolución"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-inteligencia-artificial-9",
              "num": 9,
              "title": "Representación de conocimiento",
              "hoursT": 9,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "9.1",
                  "text": "Ontologías"
                },
                {
                  "num": "9.2",
                  "text": "Categorías y objetos"
                },
                {
                  "num": "9.3",
                  "text": "Acciones, situaciones y eventos"
                },
                {
                  "num": "9.4",
                  "text": "Eventos y objetos mentales"
                },
                {
                  "num": "9.5",
                  "text": "Sistemas de razonamiento sobre categorías"
                },
                {
                  "num": "9.6",
                  "text": "Razonamiento por defecto"
                },
                {
                  "num": "9.7",
                  "text": "Sistemas TMS de mantenimiento de consistencia"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-inteligencia-artificial-10",
              "num": 10,
              "title": "Planificación",
              "hoursT": 5,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "10.1",
                  "text": "El problema de la planificación"
                },
                {
                  "num": "10.2",
                  "text": "Planificación basada en búsquedas en espacios de estados"
                },
                {
                  "num": "10.3",
                  "text": "Planificación con orden parcial"
                },
                {
                  "num": "10.4",
                  "text": "Gráficas de planificación"
                },
                {
                  "num": "10.5",
                  "text": "Planificación basada en lógica proposicional"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-inteligencia-artificial-11",
              "num": 11,
              "title": "Planificar y actuar en el mundo real",
              "hoursT": 4,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "11.1",
                  "text": "Calendarizar: tiempo, y asignación de recursos"
                },
                {
                  "num": "11.2",
                  "text": "Planificación jerárquica de tareas"
                },
                {
                  "num": "11.3",
                  "text": "Planificar y actuar en dominios no deterministas"
                },
                {
                  "num": "11.4",
                  "text": "Planificar y actuar en dominios con información incompleta"
                },
                {
                  "num": "11.5",
                  "text": "Monitoreo y replanificación"
                },
                {
                  "num": "11.6",
                  "text": "Planificación multiagente Fundamentos filosóficos"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-inteligencia-artificial-12",
              "num": 12,
              "title": "Fundamentos filosóficos Suma 18",
              "hoursT": 2,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "12.1",
                  "text": "Discusión de las principales objeciones a la inteligencia artificial"
                },
                {
                  "num": "12.2",
                  "text": "Cuestiones éticas del desarrollo de la IA"
                }
              ],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "Stuart J. Russell, Peter Norvig y Otros, Artificial intelligence: a modern approach , Prentice-Hall Series In Artificial Intelligence, Los Ángeles, 1995."
          ],
          "bibliografiaComplementariaRaw": [
            "Nils J Nilsson y Otros, Artificial Intelligence: A New Synthesis , Morgan Kaufmann Publishers, San Francisco, Calif, 1998.",
            "George F. Luger y Otros, Artificial Intelligence: Structures And Strategies For Complex Problem Solving , Pearson Education, Harlow, England, New York, 2002.",
            "David Poole, Alan Mackworth, Randy Goebel y Otros, Computational Intelligence: A Logical Approach , Oxford University, New York, 1998."
          ],
          "sourcePages": [
            19,
            21
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b061"
          ],
          "bibliografiaComplementariaRefs": [
            "b062",
            "b063",
            "b064"
          ]
        },
        {
          "id": "prog-logica-computacional",
          "slug": "logica-computacional",
          "name": "LÓGICA COMPUTACIONAL",
          "nameRaw": "LOGICA COMPUTACIONAL",
          "sectionId": "especializadas",
          "campoId": null,
          "caracter": "obligatoria-eleccion",
          "priority": 2,
          "informativo": false,
          "campos": [
            "Teoría de la Computación",
            "Inteligencia Artificial"
          ],
          "credits": 6,
          "hoursWeek": 3,
          "hoursSemester": 48,
          "hoursTeoria": 3,
          "hoursPractica": 0,
          "objetivoGeneral": "El alumno manejará con efectividad los aspectos fundamentales de la Teoría de la Computación (demostración de programas y algoritmos, semántica de lenguajes de programación, teoría de la concurrencia) y de la Inteligencia Artificial (representación del conocimiento, agentes computacionales, razonamiento humano y computacional). Estas herramientas también pueden ser útiles para los interesados en métodos formales para los campos de conocimiento de Ingeniería de Software y Bases de Datos y Redes y Seguridad en Cómputo.",
          "objetivosEspecificos": [
            "Cálculo de proposiciones",
            "Cálculo de predicados",
            "Lógica modal",
            "Lógicas modales especializadas",
            "Programación lógica",
            "Decidibilidad y complejidad en lógica",
            "Demostración automatizada de teoremas y verificación de modelos",
            "Desarrollo de aplicaciones"
          ],
          "units": [
            {
              "id": "u-logica-computacional-1",
              "num": 1,
              "title": "Cálculo de proposiciones",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "1.1",
                  "text": "Sintaxis y semántica"
                },
                {
                  "num": "1.2",
                  "text": "Sistemas de demostración"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-logica-computacional-2",
              "num": 2,
              "title": "Cálculo de predicados",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "2.1",
                  "text": "Sintaxis y semántica"
                },
                {
                  "num": "2.2",
                  "text": "Sistemas de demostración"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-logica-computacional-3",
              "num": 3,
              "title": "Lógica modal",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "3.1",
                  "text": "Operadores de necesidad y posibilidad"
                },
                {
                  "num": "3.2",
                  "text": "Semántica de mundos posibles"
                },
                {
                  "num": "3.3",
                  "text": "Sistemas axiomáticos"
                },
                {
                  "num": "3.4",
                  "text": "Cálculo de predicados y lógica modal"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-logica-computacional-4",
              "num": 4,
              "title": "Lógicas modales especializadas",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "4.1",
                  "text": "Lógica epistémica"
                },
                {
                  "num": "4.2",
                  "text": "Tiempo lineal y tiempo ramificado"
                },
                {
                  "num": "4.3",
                  "text": "Lógica dinámica"
                },
                {
                  "num": "4.4",
                  "text": "Otras lógicas modales"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-logica-computacional-5",
              "num": 5,
              "title": "Programación lógica",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "5.1",
                  "text": "Cláusulas definidas"
                },
                {
                  "num": "5.2",
                  "text": "Resolución y unificación"
                },
                {
                  "num": "5.3",
                  "text": "Semántica de la programación lógica"
                },
                {
                  "num": "5.4",
                  "text": "La negación: opciones"
                },
                {
                  "num": "5.5",
                  "text": "Temas avanzados de programación lógica"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-logica-computacional-6",
              "num": 6,
              "title": "Decidibilidad y complejidad en lógica",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "6.1",
                  "text": "El problema clásico de la decisión"
                },
                {
                  "num": "6.2",
                  "text": "Decidibilidad en sistemas de demostración"
                },
                {
                  "num": "6.3",
                  "text": "Complejidad de sistemas decidibles"
                },
                {
                  "num": "6.4",
                  "text": "Relación entre lógica y clases de complejidad"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-logica-computacional-7",
              "num": 7,
              "title": "Demostración automatizada de teoremas y verificación de modelos",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "7.1",
                  "text": "Sistemas para lógicas proposicionales"
                },
                {
                  "num": "7.2",
                  "text": "Sistemas para cálculo de predicados"
                },
                {
                  "num": "7.3",
                  "text": "Verificación de modelos"
                },
                {
                  "num": "7.4",
                  "text": "Otros sistemas"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-logica-computacional-8",
              "num": 8,
              "title": "Desarrollo de aplicaciones",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "8.1",
                  "text": "Verificación de programas"
                },
                {
                  "num": "8.2",
                  "text": "Sistemas concurrentes"
                },
                {
                  "num": "8.3",
                  "text": "Representación del conocimiento"
                },
                {
                  "num": "8.4",
                  "text": "Lingüística computacional"
                }
              ],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "K. Apt, From Logic Programming to Prolog , Prentice Hall, 1997.",
            "M.R.A. Huth y M.D. Ryan, Logic in Computer Science , Cambridge University Press, 2000.",
            "María Manzano, Lógica para principiantes , Alianza Editorial, 2004."
          ],
          "bibliografiaComplementariaRaw": [
            "K. Apt y Ernst-Rüdiger Olderog, Verification of Sequential and Concurrent Programs. Texts and Monographs in Computer Science , Springer, 1991.",
            "George S. Boolos, Richard C. Jeffrey y John P. Bur, Computability and Logic. Open University Set Book , Cambridge University Press, 2002.",
            "Egon Börger, Erich Grädel y Yuri Gurevich, The Classical Decision Problem. Universitex , Springer, 2001.",
            "Stefano Ceri, Georg Gottlob, y Letizia Tanca, Logic Programming and Databases. Surveys in Computer Science , Springer, 1998.",
            "Brian F. Chellas, Modal logic: An introduction , Cambridge University Press, 1980.",
            "Edsger W. Dijkstra y Carel S. Scholten, Predicate Calculus and Program Semantics. Texts and Monographs in Computer Science , Springer, 1990.",
            "L. T. F. Gamut. Logic, Language, y Meaning, volume 12 , Cambridge University Press, 2002.",
            "Egon Börger, Erich Grädel y Yuri Gurevic, The Classical Decision Problem Universitext , Springer, 2001.",
            "Stefano Ceri, Georg Gottlob, y Letizia Tanc, Logic Programming and Databases. Surveys in Computer Science , Springer, 1998.",
            "Brian F. Chellas, Modal logic: An introduction , Cambridge University Press, 1980.",
            "Edsger W. Dijkstra y Carel S. Scholten, Predicate Calculus and Program Semantics. Texts and Monographs in Computer Science , Springer 1990.",
            "L. T. F. Gamut, Logic, Language, y Meaning volume 12 , The University of Chicago Press, 1991.",
            "D. Harel, D. Kozen y J. Tiuryn, Dynamic Logic. Foundations of Computing Series , The MIT Press, 2000.",
            "Z. Manna y R. Waldinger, The Logical Basis for Computer Programming, volume 12 , Addison Wesley, 1990.",
            "E. Mendelson, Introduction to Mathematical Logic , Van Nostrand, 1979."
          ],
          "sourcePages": [
            22,
            24
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b065",
            "b066",
            "b067"
          ],
          "bibliografiaComplementariaRefs": [
            "b068",
            "b069",
            "b070",
            "b071",
            "b072",
            "b073",
            "b074",
            "b075",
            "b076",
            "b072",
            "b073",
            "b077",
            "b078",
            "b079",
            "b080"
          ]
        },
        {
          "id": "prog-modelacion-matematica-y-computacional-i",
          "slug": "modelacion-matematica-y-computacional-i",
          "name": "MODELACIÓN MATEMÁTICA Y COMPUTACIONAL I",
          "nameRaw": "MODELACIÓN MATEMÁTICA Y COMPUTACIONAL I",
          "sectionId": "especializadas",
          "campoId": null,
          "caracter": "obligatoria-eleccion",
          "priority": 2,
          "informativo": false,
          "campos": [
            "Computación Científica"
          ],
          "credits": 6,
          "hoursWeek": 3,
          "hoursSemester": 48,
          "hoursTeoria": 3,
          "hoursPractica": 0,
          "objetivoGeneral": "El alumno aplicará conocimientos y habilidades técnicas avanzadas en Modelación Matemática y Computacional I",
          "objetivosEspecificos": [
            "Aplicar el método sistemático para la formulación de los modelos de sistemas contínuos.",
            "Describir y analizar varios aspectos de transporte",
            "Analizar el flujo de fluídos en medios porosos",
            "Entender la mecánica de sólidos",
            "Entender el flujo de fluídos libres",
            "Analizar sistemas de varias fases",
            "Aplicar la simulación numérica (1-d espacial)"
          ],
          "units": [
            {
              "id": "u-modelacion-matematica-y-computacional-i-1",
              "num": 1,
              "title": "Método sistemático para la formulación de los modelos de sistemas contínuos",
              "hoursT": 12,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "1.1",
                  "text": "El concepto de sistema contínuo."
                },
                {
                  "num": "1.2",
                  "text": "Cinemática de los sistemas contínuos."
                },
                {
                  "num": "1.3",
                  "text": "Revisión de resultados matemáticos necesarios."
                },
                {
                  "num": "1.4",
                  "text": "Ejemplo de aplicación: restricciones en el movimiento."
                },
                {
                  "num": "1.5",
                  "text": "Propiedades extensivas e intensivas."
                },
                {
                  "num": "1.6",
                  "text": "Postulado fundamental: balance de propiedades extensivas."
                },
                {
                  "num": "1.7",
                  "text": "Ecuaciones de balance."
                },
                {
                  "num": "1.8",
                  "text": "Sistemas de una y de varias fases."
                },
                {
                  "num": "1.9",
                  "text": "Los modelos contínuos. Estructura del campo finito"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-modelacion-matematica-y-computacional-i-2",
              "num": 2,
              "title": "Transporte",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "2.1",
                  "text": "Ecuación general de transporte monofásico."
                },
                {
                  "num": "2.2",
                  "text": "Transporte conservativo."
                },
                {
                  "num": "2.3",
                  "text": "Transporte no conservativo."
                },
                {
                  "num": "2.4",
                  "text": "Transporte difusivo."
                },
                {
                  "num": "2.5",
                  "text": "Ley de Fick."
                },
                {
                  "num": "2.6",
                  "text": "Transporte en medios porosos."
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-modelacion-matematica-y-computacional-i-3",
              "num": 3,
              "title": "Flujo de fluídos en medios porosos",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "3.1",
                  "text": "Caracterización de un medio poroso."
                },
                {
                  "num": "3.2",
                  "text": "Balance de masa."
                },
                {
                  "num": "3.3",
                  "text": "Velocidad de Darcy."
                },
                {
                  "num": "3.4",
                  "text": "Ley de Darcy."
                },
                {
                  "num": "3.5",
                  "text": "Ecuación general de movimiento."
                },
                {
                  "num": "3.6",
                  "text": "Casos especiales: fluído incompresible, matriz incompresible."
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-modelacion-matematica-y-computacional-i-4",
              "num": 4,
              "title": "Mecánica de sólidos",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "4.1",
                  "text": "Ecuaciones de balance de masa, momento y energía."
                },
                {
                  "num": "4.2",
                  "text": "El tensor de esfuerzos."
                },
                {
                  "num": "4.3",
                  "text": "El gradiente de deformaciones."
                },
                {
                  "num": "4.4",
                  "text": "Sólido elástico."
                },
                {
                  "num": "4.5",
                  "text": "Teoría lineal."
                },
                {
                  "num": "4.6",
                  "text": "Dinámica y estática."
                },
                {
                  "num": "4.7",
                  "text": "Otros tipos de ecuaciones constitutivas."
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-modelacion-matematica-y-computacional-i-5",
              "num": 5,
              "title": "Flujo de fluídos libres",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "5.1",
                  "text": "Ecuaciones de balance de masa, momento y energía."
                },
                {
                  "num": "5.2",
                  "text": "El tensor de esfuerzos."
                },
                {
                  "num": "5.3",
                  "text": "Fluídos compresibles no viscosos."
                },
                {
                  "num": "5.4",
                  "text": "Fluídos viscosos incompresibles."
                },
                {
                  "num": "5.5",
                  "text": "Fluídos ideales."
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-modelacion-matematica-y-computacional-i-6",
              "num": 6,
              "title": "Sistemas de varias fases",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "6.1",
                  "text": "Fase y componente."
                },
                {
                  "num": "6.2",
                  "text": "Transporte con interacción química."
                },
                {
                  "num": "6.3",
                  "text": "Procesos de adsorción."
                },
                {
                  "num": "6.4",
                  "text": "Mecánica de yacimientos petroleros."
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-modelacion-matematica-y-computacional-i-7",
              "num": 7,
              "title": "Simulación numérica (1-d espacial)",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "7.1",
                  "text": "Modelos estacionarios."
                },
                {
                  "num": "7.2",
                  "text": "Modelos difusivos."
                },
                {
                  "num": "7.3",
                  "text": "Modelos no difusivos"
                }
              ],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "Myron B. Allen Iii, Ismael Herrera, George F. Pind y Otros, Numerical Modeling In Science And Engineering , J. Wiley, New York, 1988.",
            "Malvern, Lawrence E. y Otros, Introduction To The Mechanics Of A Continuous Medium , Prentice-Hall Series In Engineering Of The Physical Sciences, Englewood Cliffs, N.J., 1969.",
            "Peter S. Huyakorn, George F. Pinder y Otros, Computational Methods In Subsurface Flow , Academic Press, New York, 1983.",
            "Khalid Aziz And Antoni´n Settari y Otros, Petroleum Reservoir Simulation , Applied Science Publishers, London, 1979.",
            "Modelación Computacional de Sistemas en Ciencias e Ingeniería Comunicaciones Técnicas, IIMAS-UNAM Serie Docencia y Divulgación , México, 1986.",
            "Modelos Matemáticos de Campos Geométricos Comunicaciones Técnicas, IIMAS-UNAM , México, 1982."
          ],
          "bibliografiaComplementariaRaw": [
            "Wang, Chao-Cheng y Otros, Mathematical Principles Of Mechanics And Electromagnetism, Concepts And Methods In Science And Engineering , Plenum Press, New York, 1979.",
            "Gurtin, Morton E. y Otros, Introduction To Continuum Mechanics , Academic Press, New York, 1981."
          ],
          "sourcePages": [
            25,
            27
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b081",
            "b082",
            "b083",
            "b084",
            "b085",
            "b086"
          ],
          "bibliografiaComplementariaRefs": [
            "b087",
            "b088"
          ]
        },
        {
          "id": "prog-redes-de-computadoras",
          "slug": "redes-de-computadoras",
          "name": "REDES DE COMPUTADORAS",
          "nameRaw": "REDES DE COMPUTADORAS",
          "sectionId": "especializadas",
          "campoId": null,
          "caracter": "obligatoria-eleccion",
          "priority": 2,
          "informativo": false,
          "campos": [
            "Redes y Seguridad en Cómputo"
          ],
          "credits": 6,
          "hoursWeek": 3,
          "hoursSemester": 48,
          "hoursTeoria": 3,
          "hoursPractica": 0,
          "objetivoGeneral": "El alumno describirá, ilustrará y analizará diferentes tipos de protocolos de comunicación utilizados en las redes de datos, basándose en las primeras cuatro capas del modelo de referencia OSI y manejará un simulador para el análisis del rendimiento de redes de datos y/o protocolos de comunicación.",
          "objetivosEspecificos": [
            "Comprender y describir las funciones fundamentales de una red de datos, su estructura y las posibles formas de enviar información.",
            "Comprender y describir los medios empleados para la transmisión de datos y las alteraciones que sufren las señales de datos durante la transmisión.",
            "Identificar los componentes funcionales que integran la capa de enlace de datos, tales como detección y corrección de errores, control del flujo de datos, y administración de conexión. Así como también, explicará la operación y los dominios de las aplicaciones de las configuraciones de SDLC.",
            "Describir los diferentes métodos alternativos de control de acceso al medio en las redes de área local y metropolitana.",
            "Comprender algunos aspectos fundamentales de la capa de red y de analizar el funcionamiento de algunos algoritmos de ruteo.",
            "Comprender y describir los principios básicos de la capa de transporte y el funcionamiento del protocolo TCP.",
            "Comprender y utilizar la forma básica de operación de dos simuladores para el análisis y diseño de redes de comunicaciones de datos y protocolos de comunicación."
          ],
          "units": [
            {
              "id": "u-redes-de-computadoras-1",
              "num": 1,
              "title": "Introducción",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "1.1",
                  "text": "Necesidad de redes de computadoras"
                },
                {
                  "num": "1.2",
                  "text": "Redes de circuitos y redes de paquetes"
                },
                {
                  "num": "1.3",
                  "text": "Modelo de referencia OSI y comparación con el protocolo TCP/IP"
                },
                {
                  "num": "1.4",
                  "text": "Topologías de redes de computadoras"
                },
                {
                  "num": "1.4.1",
                  "text": "Bus"
                },
                {
                  "num": "1.4.2",
                  "text": "Anillo"
                },
                {
                  "num": "1.4.3",
                  "text": "Jerárquica o Árbol"
                },
                {
                  "num": "1.4.4",
                  "text": "Estrella"
                },
                {
                  "num": "1.4.5",
                  "text": "Malla"
                },
                {
                  "num": "1.5",
                  "text": "Clasificación de Redes"
                },
                {
                  "num": "1.5.1",
                  "text": "LAN"
                },
                {
                  "num": "1.5.2",
                  "text": "MAN"
                },
                {
                  "num": "1.5.3",
                  "text": "WAN"
                },
                {
                  "num": "1.5.4",
                  "text": "Redes Inalámbricas"
                },
                {
                  "num": "1.5.4.1",
                  "text": "WLAN: IEEE 802.11, Bluetooth, WiFi"
                },
                {
                  "num": "1.5.4.2",
                  "text": "WNAM: IEEE 802.16, WiMAX, BWA"
                },
                {
                  "num": "1.6",
                  "text": "Organizaciones que establecen estándares"
                },
                {
                  "num": "1.7",
                  "text": "Historia del Internet"
                },
                {
                  "num": "1.4.1",
                  "text": "Par trenzado"
                },
                {
                  "num": "1.4.2",
                  "text": "Cable coaxial"
                },
                {
                  "num": "1.4.3",
                  "text": "Fibra óptica"
                },
                {
                  "num": "1.4.4",
                  "text": "Radio: Redes Inalámbricas"
                },
                {
                  "num": "1.4.5",
                  "text": "Sistemas de microondas y satélites"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-redes-de-computadoras-2",
              "num": 2,
              "title": "Capa Física",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "2.1",
                  "text": "Descripción en diagrama a bloques de un sistema de transmisión de datos"
                },
                {
                  "num": "2.2",
                  "text": "Conceptos de datos, señales y sistemas de transmisión. Transmisión de datos analógicos y digitales"
                },
                {
                  "num": "2.3",
                  "text": "Alteraciones durante la transmisión: atenuación, distorsión, interferencias, ruido, retardos, fext, next y crosstalk"
                },
                {
                  "num": "2.4",
                  "text": "Tecnologías y medios de transmisión comunes"
                },
                {
                  "num": "2.5",
                  "text": "Cableado Estructurado: Estándar EIA/TIA 569, EIA/TIA 606"
                },
                {
                  "num": "2.6",
                  "text": "Equipos de Interconexión: Repetidores, Hubs"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-redes-de-computadoras-3",
              "num": 3,
              "title": "Subcapa de Control de Enlace de Datos",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "3.1",
                  "text": "Entramado (Framing)"
                },
                {
                  "num": "3.2",
                  "text": "Técnicas de corrección y detección de errores"
                },
                {
                  "num": "3.2.1",
                  "text": "Forward Error Correction (FEC)"
                },
                {
                  "num": "3.2.2",
                  "text": "Cyclic Redundancy Check (CRC)"
                },
                {
                  "num": "3.2.3",
                  "text": "Códigos Hamming"
                },
                {
                  "num": "3.3",
                  "text": "Control de flujo"
                },
                {
                  "num": "3.3.1",
                  "text": "Stop-and-Wait ( Algoritmos de parada y espera)"
                },
                {
                  "num": "3.3.2",
                  "text": "Sliding window ( Algoritmos de ventanas deslizantes)"
                },
                {
                  "num": "3.4",
                  "text": "Control de errores"
                },
                {
                  "num": "3.4.1",
                  "text": "Automatic Repeat Request (ARQ)"
                },
                {
                  "num": "3.4.2",
                  "text": "Go-back-N"
                },
                {
                  "num": "3.4.3",
                  "text": "Selective Repeat Request"
                },
                {
                  "num": "3.5",
                  "text": "Topologías WAN"
                },
                {
                  "num": "3.5.1",
                  "text": "SDLC y derivados"
                },
                {
                  "num": "3.5.1.1",
                  "text": "HDLC"
                },
                {
                  "num": "3.5.1.2",
                  "text": "LAPB"
                },
                {
                  "num": "3.5.1.3",
                  "text": "LAPF"
                },
                {
                  "num": "3.5.2",
                  "text": "PPP, SLIP"
                },
                {
                  "num": "3.5.3",
                  "text": "X.25 (Frame Relay)"
                },
                {
                  "num": "3.6",
                  "text": "Tecnologías de Transporte"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-redes-de-computadoras-4",
              "num": 4,
              "title": "Subcapa de Control de Acceso al Medio",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "4.1",
                  "text": "Modelo de referencia IEEE 802"
                },
                {
                  "num": "4.2",
                  "text": "Acceso Controlado (Roll-Call-Polling, Hub Polling)"
                },
                {
                  "num": "4.3",
                  "text": "Acceso Aleatorio"
                },
                {
                  "num": "4.3.1",
                  "text": "ALOHA"
                },
                {
                  "num": "4.3.1.1",
                  "text": "Pure-Aloha"
                },
                {
                  "num": "4.3.1.2",
                  "text": "Slotted-Aloha"
                },
                {
                  "num": "4.3.2",
                  "text": "CSMA"
                },
                {
                  "num": "4.3.2.1",
                  "text": "Non - persistence"
                },
                {
                  "num": "4.3.2.2",
                  "text": "P-persistence,"
                },
                {
                  "num": "4.3.2.3",
                  "text": "CSMA/CD"
                },
                {
                  "num": "4.3.2.4",
                  "text": "CSMA/CA"
                },
                {
                  "num": "4.4",
                  "text": "Redes de Área Local (LAN)"
                },
                {
                  "num": "4.4.1",
                  "text": "Ethernet"
                },
                {
                  "num": "4.4.2",
                  "text": "Token Ring"
                },
                {
                  "num": "4.5",
                  "text": "Redes de Área Local de Alta Velocidad"
                },
                {
                  "num": "4.5.1",
                  "text": "Fast Ethernet"
                },
                {
                  "num": "4.5.2",
                  "text": "Gigabit Ethernet"
                },
                {
                  "num": "4.5.3",
                  "text": "FDDI"
                },
                {
                  "num": "4.6",
                  "text": "Equipos de Interconexión: Puentes (Bridges), Switches"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-redes-de-computadoras-5",
              "num": 5,
              "title": "Capa de RED y Ruteo",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "5.1",
                  "text": "Introducción"
                },
                {
                  "num": "5.1.1",
                  "text": "Modelo de los servicios de la capa de red"
                },
                {
                  "num": "5.1.2",
                  "text": "Orígenes y diferencias entre redes de paquetes y redes de circuitos virtuales"
                },
                {
                  "num": "5.2",
                  "text": "Principios de ruteo"
                },
                {
                  "num": "5.2.1",
                  "text": "Algoritmo de estado-de-línea (Link State)"
                },
                {
                  "num": "5.2.2",
                  "text": "Algoritmo de distancia de vectores (Distance Vector)"
                },
                {
                  "num": "5.2.3",
                  "text": "Otros algoritmos de ruteo"
                },
                {
                  "num": "5.3",
                  "text": "El protocolo de Internet (IP)"
                },
                {
                  "num": "5.3.1",
                  "text": "Direccionamiento en IPv4"
                },
                {
                  "num": "5.3.2",
                  "text": "Siguiendo un paquete desde el origen hasta el destino: Direccionamiento, Ruteo, y re- enviado"
                },
                {
                  "num": "5.3.3",
                  "text": "Formato del paquete"
                },
                {
                  "num": "5.3.4",
                  "text": "Fragmentación de paquetes IP"
                },
                {
                  "num": "5.3.5",
                  "text": "Configuración dinámica de computadoras (DHCP)"
                },
                {
                  "num": "5.3.6",
                  "text": "Traductor de direcciones de red (NAT)"
                },
                {
                  "num": "5.4",
                  "text": "Ruteamiento de paquetes en Internet"
                },
                {
                  "num": "5.4.1",
                  "text": "Ruteo en sistemas de Intradominio- autónomos en Internet: RIP y OSPF"
                },
                {
                  "num": "5.4.2",
                  "text": "Ruteo en sistemas de interdominio- autónomos: BGP"
                },
                {
                  "num": "5.5",
                  "text": "IPv6"
                },
                {
                  "num": "5.5.1",
                  "text": "Formato de paquetes en IPv6"
                },
                {
                  "num": "5.5.2",
                  "text": "Transición desde IPv4 a IPv6"
                },
                {
                  "num": "5.6",
                  "text": "Multicast"
                },
                {
                  "num": "5.6.1",
                  "text": "Multicast en Internet y grupos de multicast"
                },
                {
                  "num": "5.6.2",
                  "text": "GMP"
                },
                {
                  "num": "5.6.3",
                  "text": "Ruteo Multicast en Internet"
                },
                {
                  "num": "5.7",
                  "text": "RSVP y DiffServ"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-redes-de-computadoras-6",
              "num": 6,
              "title": "Capa de transporte",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "6.1",
                  "text": "Introducción a la capa de transporte"
                },
                {
                  "num": "6.1.1",
                  "text": "Relación entre el transporte y las capas de red"
                },
                {
                  "num": "6.1.2",
                  "text": "La capa de transporte en el Internet"
                },
                {
                  "num": "6.2",
                  "text": "Multiplexado y Demultiplexado"
                },
                {
                  "num": "6.3",
                  "text": "Transporte sin conexión (connection-less UDP)"
                },
                {
                  "num": "6.3.1",
                  "text": "Estructura de un segmento UDP"
                },
                {
                  "num": "6.3.2",
                  "text": "UDP Checksum"
                },
                {
                  "num": "6.4",
                  "text": "Transporte de conexión orientada: TCP"
                },
                {
                  "num": "6.4.1",
                  "text": "La conexión TCP"
                },
                {
                  "num": "6.4.2",
                  "text": "La estructura de un segmento TCP"
                },
                {
                  "num": "6.4.3",
                  "text": "Estimación del tiempo de ida y vuelta y Timeout"
                },
                {
                  "num": "6.4.4",
                  "text": "Transferencia confiable de datos"
                },
                {
                  "num": "6.4.5",
                  "text": "Control de flujo"
                },
                {
                  "num": "6.4.6",
                  "text": "Mantenimiento de conexiones TCP"
                },
                {
                  "num": "6.5",
                  "text": "Principios de control de congestión"
                },
                {
                  "num": "6.5.1",
                  "text": "Las causas y costos de la cogestión"
                },
                {
                  "num": "6.5.2",
                  "text": "Aproximaciones al control de congestión"
                },
                {
                  "num": "6.6",
                  "text": "Igualdad (fairness)"
                },
                {
                  "num": "6.7",
                  "text": "Modelo de tiempo de propagación en TCP"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-redes-de-computadoras-7",
              "num": 7,
              "title": "Simulación de redes",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "7.1",
                  "text": "Simulación"
                },
                {
                  "num": "7.2",
                  "text": "Network Simulatión (NS2): Ejercicios de Simulación"
                },
                {
                  "num": "7.3",
                  "text": "OPNET: Ejercicios de Simulación"
                },
                {
                  "num": "7.4",
                  "text": "Analizadores de Tráfico."
                }
              ],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "James F. Kurose, Keith W. Ross et_al., Computer Networking: A Top-Down Approach Featuring the Internet, 5th Edition , Addison-Wesley, 2009.",
            "Larry L. Peterson and Bruce S. Davie et_al., Computer Networks: A Systems Approach , The Morgan Kaufmann Series in Networking, 2007.",
            "Andrew S. Tanenbaum et_al., Computer Networks, Fourth Edition , Prentice Hall, 2003.",
            "Fred Halsall et_al., Comunicaciones de Datos, Redes y Computadores y Sistemas Abiertos , Pearson Education, 1998.",
            "William Stallings et_al., Comunicaciones y Redes de Computadores , Prentice Hall, 6 ed., España, 2000."
          ],
          "bibliografiaComplementariaRaw": [
            "Dimitri Bertsekas, Robert Gallager et_al., Data Networks, Second Edition , Prentice-Hall, 1992.",
            "Colin Smythe et_al., Internetworking , Addinson-Wesley, 1995.",
            "Mischa Schwartz et_al., Telecommunication Networks: Protocols, Modeling and Analysis , Prentice Hall, 1988.",
            "Jose Luis Raya, Cristina Raya et_al., Redes Locales , Alfaomega, 2003.",
            "Enrique Herrera Pérez et_al., Tecnologías y Redes de Transmisión de Datos , LIMUSA Noriega Editores, 2003.",
            "José M. Huidobro Moya, Antonio Blanco et_al., Redes de Área Local: Administración de Sistemas Informáticos , Paraninfo Thomson Learning, 2001."
          ],
          "sourcePages": [
            28,
            31
          ],
          "anomalies": [
            "subtema-duplicado-en-u1:1.4.1",
            "subtema-duplicado-en-u1:1.4.2",
            "subtema-duplicado-en-u1:1.4.3",
            "subtema-duplicado-en-u1:1.4.4",
            "subtema-duplicado-en-u1:1.4.5"
          ],
          "bibliografiaBasicaRefs": [
            "b089",
            "b090",
            "b091",
            "b092",
            "b093"
          ],
          "bibliografiaComplementariaRefs": [
            "b094",
            "b095",
            "b096",
            "b097",
            "b098",
            "b099"
          ]
        },
        {
          "id": "prog-vision-computacional",
          "slug": "vision-computacional",
          "name": "VISIÓN COMPUTACIONAL",
          "nameRaw": "VISIÓN COMPUTACIONAL",
          "sectionId": "especializadas",
          "campoId": null,
          "caracter": "obligatoria-eleccion",
          "priority": 2,
          "informativo": false,
          "campos": [
            "Señales, Imágenes y Ambientes Virtuales"
          ],
          "credits": 6,
          "hoursWeek": 3,
          "hoursSemester": 48,
          "hoursTeoria": 3,
          "hoursPractica": 0,
          "objetivoGeneral": "El alumno utiilzará con efectividad los conceptos principales de Visión Computacional",
          "objetivosEspecificos": [
            "Definir la Visión Computacional y presentar el tipo de datos usados",
            "Extraer y etiquetar información pertinente",
            "Poner en correspondencia un par de imágenes",
            "Delimitar regiones de características similares",
            "Manipular imágenes de una escena tridimensional obtenidas de diferentes puntos de vista",
            "Estimar un movimiento y seguir un objeto a partir de una secuencia de imágenes",
            "Distinguir clases de objetos o imágenes para resolver varios tipos de problemas"
          ],
          "units": [
            {
              "id": "u-vision-computacional-1",
              "num": 1,
              "title": "Introducción y fundamentos",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "1.1",
                  "text": "Introducción"
                },
                {
                  "num": "1.1.1",
                  "text": "¿Qué entendemos por Visión Computacional?"
                },
                {
                  "num": "1.1.2",
                  "text": "Teoría de Marr"
                },
                {
                  "num": "1.1.3",
                  "text": "Descripción general del curso"
                },
                {
                  "num": "1.2",
                  "text": "Fundamentos"
                },
                {
                  "num": "1.2.1",
                  "text": "Formación de imágenes (proyecciones, cámara pinhole, lentes, aberraciones)"
                },
                {
                  "num": "1.2.2",
                  "text": "Sensores (CCD, CMOS, range finder)"
                },
                {
                  "num": "1.2.3",
                  "text": "Muestreo y cuantificación"
                },
                {
                  "num": "1.2.4",
                  "text": "Representación de colores"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-vision-computacional-2",
              "num": 2,
              "title": "Características y descriptores",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "2.1",
                  "text": "Extracción de características"
                },
                {
                  "num": "2.1.1",
                  "text": "Bordes (Sobel, Canny...)"
                },
                {
                  "num": "2.1.2",
                  "text": "Hough (líneas, círculos)"
                },
                {
                  "num": "2.1.3",
                  "text": "Esquinas (Harris)"
                },
                {
                  "num": "2.1.4",
                  "text": "Espacio-escala (pirámides, SIFT)"
                },
                {
                  "num": "2.2",
                  "text": "Descriptores"
                },
                {
                  "num": "2.2.1",
                  "text": "Invarianzas"
                },
                {
                  "num": "2.2.2",
                  "text": "Histogramas"
                },
                {
                  "num": "2.2.3",
                  "text": "Momentos"
                },
                {
                  "num": "2.2.4",
                  "text": "Filtros direccionables"
                },
                {
                  "num": "2.2.5",
                  "text": "Shape context"
                },
                {
                  "num": "2.2.6",
                  "text": "Ventanas afínmente normalizadas"
                },
                {
                  "num": "2.2.7",
                  "text": "SIFT, SIFT-PCA"
                },
                {
                  "num": "2.2.8",
                  "text": "Texturas (Fourier, wavelets)"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-vision-computacional-3",
              "num": 3,
              "title": "Registro de imágenes",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "3.1",
                  "text": "Emparejamiento y eliminación de correspondencias incorrectas"
                },
                {
                  "num": "3.1.1",
                  "text": "Árboles k-d"
                },
                {
                  "num": "3.1.2",
                  "text": "RANSAC"
                },
                {
                  "num": "3.1.3",
                  "text": "LmedS"
                },
                {
                  "num": "3.1.4",
                  "text": "Graph Transformation Matching"
                },
                {
                  "num": "3.1.5",
                  "text": "SoftAssign"
                },
                {
                  "num": "3.1.6",
                  "text": "Thin Plate Spline"
                },
                {
                  "num": "3.2",
                  "text": "Aplicaciones"
                },
                {
                  "num": "3.2.1",
                  "text": "Reconocimiento de objetos y escenas"
                },
                {
                  "num": "3.2.2",
                  "text": "Creación de mosaicos"
                },
                {
                  "num": "3.2.3",
                  "text": "Estereoscopía"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-vision-computacional-4",
              "num": 4,
              "title": "Segmentación",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "4.1",
                  "text": "Umbral simple, umbral adaptativo"
                },
                {
                  "num": "4.2",
                  "text": "Crecimiento de región"
                },
                {
                  "num": "4.3",
                  "text": "Divisora de aguas (watershed)"
                },
                {
                  "num": "4.4",
                  "text": "Partición de grafo"
                },
                {
                  "num": "4.5",
                  "text": "Contornos activos (snakes) Visitas múltiples"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-vision-computacional-5",
              "num": 5,
              "title": "Vistas múltiples",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "5.1",
                  "text": "Bases matemáticas"
                },
                {
                  "num": "5.1.1",
                  "text": "Álgebra lineal (eigenvectores, descomposición en valores singulares)"
                },
                {
                  "num": "5.1.2",
                  "text": "Sistemas de referencia espacial"
                },
                {
                  "num": "5.1.3",
                  "text": "Parámetros intrínsecos, extrínsecos"
                },
                {
                  "num": "5.1.4",
                  "text": "Geometría proyectiva"
                },
                {
                  "num": "5.1.5",
                  "text": "Coordenadas homogéneas"
                },
                {
                  "num": "5.2",
                  "text": "Geometría epipolar"
                },
                {
                  "num": "5.2.1",
                  "text": "Geometría epipolar"
                },
                {
                  "num": "5.2.2",
                  "text": "Matrices Elemental, Fundamental"
                },
                {
                  "num": "5.2.3",
                  "text": "Calibración de cámara"
                },
                {
                  "num": "5.2.4",
                  "text": "Rectificación"
                },
                {
                  "num": "5.2.5",
                  "text": "Más de 2 vistas"
                },
                {
                  "num": "5.3",
                  "text": "Aplicaciones"
                },
                {
                  "num": "5.3.1",
                  "text": "Reconstrucción de escena 3D"
                },
                {
                  "num": "5.3.2",
                  "text": "Estimación de movimiento"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-vision-computacional-6",
              "num": 6,
              "title": "Movimiento y seguimiento",
              "hoursT": 7,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "6.1",
                  "text": "Flujo óptico"
                },
                {
                  "num": "6.2",
                  "text": "Filtro de Kalman"
                },
                {
                  "num": "6.3",
                  "text": "Localización Monte-Carlo"
                }
              ],
              "state": "temario"
            },
            {
              "id": "u-vision-computacional-7",
              "num": 7,
              "title": "Clasificación",
              "hoursT": 6,
              "hoursP": 0,
              "subtopics": [
                {
                  "num": "7.1",
                  "text": "Selección de características"
                },
                {
                  "num": "7.2",
                  "text": "Reducción de dimensiones"
                },
                {
                  "num": "7.3",
                  "text": "Enfoque estadístico"
                },
                {
                  "num": "7.4",
                  "text": "Redes neuronales"
                },
                {
                  "num": "7.5",
                  "text": "Máquinas de vector soporte"
                }
              ],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "L. Shapiro, G. Stockman, Computer Vision, Prentice Hall, 2001.",
            "E. Trucco, A. Verri, Introductory Techniques for 3-D Computer Vision, Prentice Hall, 1998"
          ],
          "bibliografiaComplementariaRaw": [
            "D. Forsyth, J. Ponce, Computer Vision: A Modern Approach, Prentice Hall, 2002.",
            "R. González, R. Woods, Digital Image Processing, Prentice Hall, 2002."
          ],
          "sourcePages": [
            32,
            35
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b100",
            "b101"
          ],
          "bibliografiaComplementariaRefs": [
            "b102",
            "b103"
          ]
        }
      ]
    },
    {
      "id": "optativas",
      "name": "Optativas",
      "priority": 3,
      "campos": [
        {
          "id": "cc",
          "name": "Computación científica",
          "programs": [
            {
              "id": "prog-computacion-cientifica-i",
              "slug": "computacion-cientifica-i",
              "name": "COMPUTACIÓN CIENTÍFICA I",
              "nameRaw": "COMPUTACIÓN CIENTÍFICA I",
              "sectionId": "optativas",
              "campoId": "cc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Computación Científica"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno aplicará los métodos numéricos para la solución de sistemas de ecuaciones lineales en paralelo.",
              "objetivosEspecificos": [
                "Utilizar el álgebra lineal numérica. Dominar soluciones de sistemas de ecuaciones lineales en paralelo",
                "Aplicar métodos de optimización no-lineal sin restricciones",
                "Aplicar métodos de optimización Global"
              ],
              "units": [
                {
                  "id": "u-computacion-cientifica-i-1",
                  "num": 1,
                  "title": "Algebra lineal numérica. Solución de sistemas de ecuaciones lineales en paralelo",
                  "hoursT": 16,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Repaso de conceptos básicos."
                    },
                    {
                      "num": "1.2",
                      "text": "Métodos directos: Repaso del método de Eliminación Gaussiana. Matrices especiales. Diseño e implementación del método de Choleskii en computadoras paralelas."
                    },
                    {
                      "num": "1.3",
                      "text": "Métodos iterativos: Método de Jacobi y de Gauss- Siedel. Análisis de convergencia. Implementación en paralelo."
                    },
                    {
                      "num": "1.4",
                      "text": "Método de Gradiente Conjugado. Propiedades de convergencia. Propiedades de regularización en el caso de matrices mal-condicionadas y errores en la matriz y/o en el lado derecho. Precondicionadores."
                    },
                    {
                      "num": "1.5",
                      "text": "Implementación del método de Gradiente Conjugado Precondicionado en paralelo."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computacion-cientifica-i-2",
                  "num": 2,
                  "title": "Optimización no-lineal sin restricciones.",
                  "hoursT": 16,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Método de Newton. Análisis de convergencia local."
                    },
                    {
                      "num": "2.2",
                      "text": "Modificaciones para la convergencia global. Búsqueda uni-dimensional y región de confianza. Velocidad de convergencia. Métodos de Quasi-Newton."
                    },
                    {
                      "num": "2.3",
                      "text": "Métodos de Newton Truncado. Implementación del método de Newton Truncado con Gradiente Conjugado y búsqueda uni-dimensional."
                    },
                    {
                      "num": "2.4",
                      "text": "Pruebas del código desarrollado en problemas de caracterización de yacimientos petroleros."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computacion-cientifica-i-3",
                  "num": 3,
                  "title": "Optimización Global",
                  "hoursT": 16,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.2",
                      "text": "Métodos Aleatorios: Algoritmos Genéticos. Programación de un Algoritmo Genético en paralelo."
                    },
                    {
                      "num": "3.3",
                      "text": "Pruebas del algoritmo desarrollado en la solución de problemas académicos y de caracterización de yacimientos petroleros."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Bisseling R.H., Parallel Scientific Computation. A Structured Approach using BSP and MPI, Oxford University Press, 2004.",
                "Dennis J.E. and Schnabel R.B., \"Numerical Methods for Unconstrained Optimization and Nonlinear Equations\", Prentice- Hall, 1983.",
                "Goldberg D. E., “Genetic Algorithms in Search, Optimization and Machine Learning\", Addison Wesley, 1989.",
                "Golub G.H. and Ortega J.M., \"Scientific Computing an Introduction with Parallel Computing\", Academic Press, 1993.",
                "Golub G.H. and Van Loan C., \"Matrix Computations\", The Johns Hopkins University Press, 1983.",
                "Kelley C.T., \" Iterative methods for Linear and Nonlinear Equations\", Siam Publications, 1995 Luenberger D., \"Introduction to Linear and Nonlinear Programming\", Addison Wesley, 1984."
              ],
              "bibliografiaComplementariaRaw": [
                "Noble B. and Daniel J. W., \"Applied Linear Algebra\", Prentice Hall, 1977.",
                "Nocedal J. and Wright S., \"Numerical Optimization\", Springer Verlag, 1999.",
                "Strang G., \"Linear Algebra and its Applications\", Academic Press, 1976."
              ],
              "sourcePages": [
                36,
                38
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b104",
                "b105",
                "b106",
                "b107",
                "b108",
                "b109"
              ],
              "bibliografiaComplementariaRefs": [
                "b110",
                "b111",
                "b112"
              ]
            },
            {
              "id": "prog-modelacion-matematica-y-computacional-ii",
              "slug": "modelacion-matematica-y-computacional-ii",
              "name": "MODELACIÓN MATEMÁTICA Y COMPUTACIONAL II",
              "nameRaw": "MODELACIÓN MATEMÁTICA Y COMPUTACIONAL II",
              "sectionId": "optativas",
              "campoId": "cc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Computación Científica"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno dominará conocimientos y habilidades técnicas avanzadas en Modelación Matemática y Computacional",
              "objetivosEspecificos": [
                "Al finalizar el curso el alumno será capaz de:",
                "Utilizar diferentes métodos númericos avanzados",
                "Aplicar el tratamiento numérico del transporte sin difusión",
                "Describir el estado estacionario de un sistema",
                "Describir los sistemas disipativos",
                "Analizar la propagación de ondas con ecuaciones hiperbólicas",
                "Analizar sistemas de varias fases, acoplados y de orden mayor"
              ],
              "units": [
                {
                  "id": "u-modelacion-matematica-y-computacional-ii-1",
                  "num": 1,
                  "title": "Formulación de los métodos numéricos",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Tipos de ecuaciones diferenciales parciales."
                    },
                    {
                      "num": "1.2",
                      "text": "Condiciones iniciales y de frontera."
                    },
                    {
                      "num": "1.3",
                      "text": "Aproximaciones polinomiales en varias dimensiones."
                    },
                    {
                      "num": "1.4",
                      "text": "Diferencias finitas. Elementos finitos."
                    },
                    {
                      "num": "1.5",
                      "text": "Método de colocación."
                    },
                    {
                      "num": "1.6",
                      "text": "Estimaciones del error."
                    },
                    {
                      "num": "1.7",
                      "text": "Consistencia y estabilidad."
                    },
                    {
                      "num": "1.8",
                      "text": "Métodos especiales de discretización."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-modelacion-matematica-y-computacional-ii-2",
                  "num": 2,
                  "title": "Tratamiento numérico del transporte sin difusión",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Ecuación general del transporte de masa."
                    },
                    {
                      "num": "2.2",
                      "text": "Reducción a ecuaciones diferenciales ordinarias."
                    },
                    {
                      "num": "2.3",
                      "text": "Condiciones iniciales y de frontera."
                    },
                    {
                      "num": "2.4",
                      "text": "Límite de procesos difusivos."
                    },
                    {
                      "num": "2.5",
                      "text": "Método Lagrangiano."
                    },
                    {
                      "num": "2.6",
                      "text": "Método Euleriano-Lagrangiano."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-modelacion-matematica-y-computacional-ii-3",
                  "num": 3,
                  "title": "Estado estacionario",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Ecuación de Laplace."
                    },
                    {
                      "num": "3.2",
                      "text": "Sistemas de coeficientes variables."
                    },
                    {
                      "num": "3.3",
                      "text": "Condiciones de frontera."
                    },
                    {
                      "num": "3.4",
                      "text": "Análisis de las matrices de los modelos numéricos."
                    },
                    {
                      "num": "3.5",
                      "text": "Métodos de solución."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-modelacion-matematica-y-computacional-ii-4",
                  "num": 4,
                  "title": "Sistemas disipativos",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "La ecuación de la difusión del calor."
                    },
                    {
                      "num": "4.2",
                      "text": "La ecuación de transporte con difusión."
                    },
                    {
                      "num": "4.3",
                      "text": "Métodos Eulerianos."
                    },
                    {
                      "num": "4.4",
                      "text": "Métodos eulerianos-lagrangianos."
                    },
                    {
                      "num": "4.5",
                      "text": "Método ELLAM. PROPAGACIÓN DE ONDAS Y EC UACIONES HIPERBÓLICAS"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-modelacion-matematica-y-computacional-ii-5",
                  "num": 5,
                  "title": "Propagación de ondas y ecuaciones hiperbólicas",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Problemas bien planteados."
                    },
                    {
                      "num": "5.2",
                      "text": "Métodos espectrales."
                    },
                    {
                      "num": "5.3",
                      "text": "Métodos directos."
                    },
                    {
                      "num": "5.4",
                      "text": "Propiedades generales de ecuaciones no lineales."
                    },
                    {
                      "num": "5.5",
                      "text": "Elementos finitos para ecuaciones hiperbólicas."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-modelacion-matematica-y-computacional-ii-6",
                  "num": 6,
                  "title": "Sistemas de varias fases, acoplados y de orden mayor",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Yacimientos petroleros."
                    },
                    {
                      "num": "6.2",
                      "text": "Transporte con reacción química."
                    },
                    {
                      "num": "6.3",
                      "text": "Poro elasticidad."
                    },
                    {
                      "num": "6.4",
                      "text": "La ecuación biarmónica."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Myron b. Allen, Ismael Herrera, George F. Pind, Numerical modeling in science and engineering , J. Wiley, New York, 1988.",
                "Ames, William F., Numerical methods for partial differential equations , Academic, New York, 1977.",
                "Lapidus, L., Pinder. G.F., Numerical Solution of Partial Differential Equations , J. Wiley, , 1982.",
                "Kahalid Aziz and Antononin Settari, Petroleum reservoir simulation , Applied science, London, 1979.",
                "Herrera, Y., Montalvo, A.,, Modelos Matemáticos de Campos Geometricos, Comunicaciones Técnicas IIMAS-UNAM , México, , 1982, ."
              ],
              "bibliografiaComplementariaRaw": [
                "Philip M. Morse and Herman Feshbach, Methods of theoretical physics , McGraw-Hill, New York , 1953.",
                "Treves, Francois y y Otros, Basic Linear Partial Differential Equations , Academic Press, New York, 1975."
              ],
              "sourcePages": [
                39,
                41
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b113",
                "b114",
                "b115",
                "b116",
                "b117"
              ],
              "bibliografiaComplementariaRefs": [
                "b118",
                "b119"
              ]
            },
            {
              "id": "prog-temas-selectos-de-computacion-cientifica",
              "slug": "temas-selectos-de-computacion-cientifica",
              "name": "TEMAS SELECTOS DE COMPUTACIÓN CIENTÍFICA",
              "nameRaw": "TEMAS SELECTOS DE COMPUTACIÓN CIENTIFICA",
              "sectionId": "optativas",
              "campoId": "cc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Computación Científica"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al concluir el curso el alumno será capaz de aplicar las técnicas y conocimientos de un tema especializado y avanzado de la computación científica.",
              "objetivosEspecificos": [
                "Al concluir un curso de temas selectos el alumno:",
                "Presentará y analizará los fundamentos teóricos del mismo",
                "Aplicara las técnicas de algún tema avanzado y actual de la computación científica"
              ],
              "units": [
                {
                  "id": "u-temas-selectos-de-computacion-cientifica-1",
                  "num": 1,
                  "title": "Fundamentos teóricos",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-temas-selectos-de-computacion-cientifica-2",
                  "num": 2,
                  "title": "Métodos y técnicas de 24 aplicación",
                  "hoursT": null,
                  "hoursP": null,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [],
              "bibliografiaComplementariaRaw": [],
              "sourcePages": [
                42,
                44
              ],
              "anomalies": [
                "unidad-1-sin-subtemas-en-contenido",
                "unidad-2-sin-subtemas-en-contenido",
                "bibliografia-basica-vacia"
              ],
              "bibliografiaBasicaRefs": [],
              "bibliografiaComplementariaRefs": []
            }
          ]
        },
        {
          "id": "ia",
          "name": "Inteligencia artificial",
          "programs": [
            {
              "id": "prog-agentes-autonomos-y-multiagentes",
              "slug": "agentes-autonomos-y-multiagentes",
              "name": "AGENTES AUTÓNOMOS Y MULTIAGENTES",
              "nameRaw": "AGENTES AUTÓNOMOS Y MULTIAGENTES",
              "sectionId": "optativas",
              "campoId": "ia",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Inteligencia Artificial"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Que al final del curso el alumno sea capaz de: Evaluar y seleccionar el paradigma apropiado para solucionar un problema con inteligencia artificial distribuida. Conocer las distintas corrientes de IAD. Diseñar y construir sistemas de inteligencia artificial distribuida utilizando alguna plataforma de desarrollo especializada",
              "objetivosEspecificos": [
                "Presentar los conceptos básicos de los agentes autónomos",
                "Aplicar la resolución distribuída de problemas",
                "Elaborar sistemas con arquitectura de pizarrón",
                "Presentar los sistemas multiagentes",
                "Programar las plataformas multiagentes",
                "Manejar la comunicación, coordinación y negociación",
                "Presentar algunas aplicaciones"
              ],
              "units": [
                {
                  "id": "u-agentes-autonomos-y-multiagentes-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.2",
                      "text": "Nacimiento de la Inteligencia Artificial Distribuida"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-agentes-autonomos-y-multiagentes-2",
                  "num": 2,
                  "title": "Resolución Distribuida de Problemas",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-agentes-autonomos-y-multiagentes-3",
                  "num": 3,
                  "title": "Sistemas con arquitectura de pizarrón",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-agentes-autonomos-y-multiagentes-4",
                  "num": 4,
                  "title": "Sistemas multiagentes",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Sistemas multiagentes reactivos"
                    },
                    {
                      "num": "4.2",
                      "text": "Sistemas multiagentes cognitivos"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-agentes-autonomos-y-multiagentes-5",
                  "num": 5,
                  "title": "Plataformas multiagentes",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-agentes-autonomos-y-multiagentes-6",
                  "num": 6,
                  "title": "Comunicación, coordinación y negociación",
                  "hoursT": 9,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-agentes-autonomos-y-multiagentes-7",
                  "num": 7,
                  "title": "Aplicaciones",
                  "hoursT": 9,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "R. Morris, L. Tarassenko and Kenward. Cognitive Systems: information Porecessing Meets Brain Science. Elsevier.",
                "M. Wooldridge, An Introduction to MultiAgent Systems. John Wiley & Sons, Chichester, England, 2002.",
                "G. Weiss, Multiagent Systems: A Modern Approach to Distributed Artificial Intelligence, The MIT Press, 1999.",
                "Michael N. Huhns and Munindar P. Singh, editors, Readings in Agents, Morgan Kaufmann Publishers, Inc., San Francisco, CA, 1997.",
                "G. Weiss, Distributed Artificial Intelligence Meets Machine Learning, Springer Verlag, 1997."
              ],
              "bibliografiaComplementariaRaw": [
                "J. Ferber, Multi-Agent Systems: An Introduction to Distributed Artificial Intelligence, Addison Wesley, 1999.",
                "G. O’Hare, N. Jennings, Foundations of Distributed Artificial Intelligence, Wiley and Sons, 1996 J. Bradshaw, Software Agents, AAAIA Press/ The MIT Press, 1997.",
                "M. D’Inverno, M. Luck, Understanding Agent Systems, Second Edition. Springer Verlag, 2010.",
                "H. Muller, R. Dieng, Computational Conflicts: Conflict Modeling for Distributed Intelligent Systems, Springer Verlag 2000.",
                "A.Bond, L. Gasser, Distributed Artificial Intelligence, Morgan and Kaufmann Pub., 1988."
              ],
              "sourcePages": [
                45,
                46
              ],
              "anomalies": [
                "unidad-2-sin-subtemas-en-contenido",
                "unidad-3-sin-subtemas-en-contenido",
                "unidad-5-sin-subtemas-en-contenido",
                "unidad-6-sin-subtemas-en-contenido",
                "unidad-7-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b120",
                "b121",
                "b122",
                "b123",
                "b124"
              ],
              "bibliografiaComplementariaRefs": [
                "b125",
                "b126",
                "b127",
                "b128",
                "b129"
              ]
            },
            {
              "id": "prog-aprendizaje-automatizado",
              "slug": "aprendizaje-automatizado",
              "name": "APRENDIZAJE AUTOMATIZADO",
              "nameRaw": "APRENDIZAJE AUTOMATIZADO",
              "sectionId": "optativas",
              "campoId": "ia",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Inteligencia Artificial"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno aplicará los conceptos de la construcción de sistemas (programas) que mejoran automáticamente con la experiencia.",
              "objetivosEspecificos": [
                "Presentar los planteamientos generales y definición de objetivos del aprendizaje automatizado",
                "Aplicar las técnicas de generación de funciones inductivas a partir de ejemplos de entrenamiento",
                "Describir y analizar los algoritmos de aprendizaje basados en árboles de decisión",
                "Describir los métodos estadísticos de evaluación de hipótesis",
                "Aplicar las bases de la aplicación de razonamiento bayesiano (probabilístico)",
                "Aplicar los fundamentos teóricos del Aprendizaje Estadístico y las Capacidades de las Máquinas",
                "Presentar los fundamentos de las técnicas de aprendizaje fundamentadas en el conocimiento derivado de la aplicación de casos prácticos",
                "Presentar los fundamentos de las Redes Neuronales y la Computación Evolutiva"
              ],
              "units": [
                {
                  "id": "u-aprendizaje-automatizado-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.3.1",
                      "text": "El Teorema del Límite Central"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-aprendizaje-automatizado-2",
                  "num": 2,
                  "title": "Aprendizaje de Conceptos y Ordenamiento Jerarquizado",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Tarea de aprendizaje de conceptos"
                    },
                    {
                      "num": "2.2",
                      "text": "El aprendizaje como una búsqueda"
                    },
                    {
                      "num": "2.3",
                      "text": "Hipótesis de Especificidad Máxima"
                    },
                    {
                      "num": "2.4",
                      "text": "Sezgos inductivos"
                    },
                    {
                      "num": "2.5",
                      "text": "Conclusiones"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-aprendizaje-automatizado-3",
                  "num": 3,
                  "title": "Arboles de Aprendizaje",
                  "hoursT": 9,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Representación de árboles de decisión"
                    },
                    {
                      "num": "3.2",
                      "text": "El algoritmo básico"
                    },
                    {
                      "num": "3.3",
                      "text": "El espacio de búsqueda de hipótesis"
                    },
                    {
                      "num": "3.4",
                      "text": "Sezgos de inducción"
                    },
                    {
                      "num": "3.5",
                      "text": "Conclusiones"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-aprendizaje-automatizado-4",
                  "num": 4,
                  "title": "Evaluación de Hipótesis",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Precisión de Estimación"
                    },
                    {
                      "num": "4.2",
                      "text": "Fundamentos de la Teoría del Muestreo"
                    },
                    {
                      "num": "4.3",
                      "text": "Enfoque General para la Derivación de Intervalos de Confianza"
                    },
                    {
                      "num": "4.4",
                      "text": "Errores en Hipótesis Alternativas"
                    },
                    {
                      "num": "4.5",
                      "text": "Comparación de Algoritmos de Aprendizaje"
                    },
                    {
                      "num": "4.6",
                      "text": "Conclusiones"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-aprendizaje-automatizado-5",
                  "num": 5,
                  "title": "Aprendizaje Bayesiano",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Teorema de Bayes y Aprendizaje Conceptual"
                    },
                    {
                      "num": "5.2",
                      "text": "Hipótesis de máxima verosimilitud y del Error Cuadrático Medio"
                    },
                    {
                      "num": "5.3",
                      "text": "Hipótesis de Máxima Verosimilitud para Predicción de Probabilidades"
                    },
                    {
                      "num": "5.4",
                      "text": "Clasificador Bayesiano Optimo"
                    },
                    {
                      "num": "5.5",
                      "text": "Redes Bayesianas de Certidumbre"
                    },
                    {
                      "num": "5.6",
                      "text": "Conclusiones"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-aprendizaje-automatizado-6",
                  "num": 6,
                  "title": "Teoría Estadística del Aprendizaje",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Hipótesis Aproximadamente Correctas"
                    },
                    {
                      "num": "6.2",
                      "text": "Complejidad Muestral en Espacios de Hipótesis"
                    },
                    {
                      "num": "6.3",
                      "text": "Cotas de Errores en el Aprendizaje"
                    },
                    {
                      "num": "6.4",
                      "text": "Conclusiones unidad vii"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-aprendizaje-automatizado-7",
                  "num": 7,
                  "title": "Aprendizaje Basado en Instancias",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Aprendizaje de los k-Vecinos"
                    },
                    {
                      "num": "7.2",
                      "text": "Regresión ponderada Localmente"
                    },
                    {
                      "num": "7.3",
                      "text": "Funciones de Base Radial"
                    },
                    {
                      "num": "7.4",
                      "text": "Razonamiento Basado en Casos"
                    },
                    {
                      "num": "7.5",
                      "text": "Conclusiones"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-aprendizaje-automatizado-8",
                  "num": 8,
                  "title": "Temas de Inteligencia Computacional (Redes Neuronales y Computación Evolutiva)",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "8.1",
                      "text": "Redes Neuronales"
                    },
                    {
                      "num": "8.2",
                      "text": "Computación Evolutiva"
                    },
                    {
                      "num": "8.3",
                      "text": "Conclusiones"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Mitchell, Tom Michael, Machine Learning , McGraw - Hill, New York, 1997."
              ],
              "bibliografiaComplementariaRaw": [
                "Christopher Bishop, Neural Networks for Pattern Recognition, Oxford University Press, 1995"
              ],
              "sourcePages": [
                47,
                49
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b130"
              ],
              "bibliografiaComplementariaRefs": [
                "b131"
              ]
            },
            {
              "id": "prog-atractores-y-caos-en-sistemas-complejos",
              "slug": "atractores-y-caos-en-sistemas-complejos",
              "name": "ATRACTORES Y CAOS EN SISTEMAS COMPLEJOS",
              "nameRaw": "ATRACTORES Y CAOS EN SISTEMAS COMPLEJOS",
              "sectionId": "optativas",
              "campoId": "ia",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Inteligencia Artificial"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno podrá analizar sistemas complejos, desde el punto de vista de su dinámica no lineal, incluyendo la identificación de atractores y de comportamientos caóticos, refiriéndose al análisis de sistemas reales.",
              "objetivosEspecificos": [
                "Presentar las categorías fundamentales del Enfoque Sistémico para analizar la complejidad de la realidad.",
                "Presentar las técnicas fundamentales para analizar la complejidad de la realidad.",
                "Presentar las características de los Sistemas Complejos Deterministas.",
                "Presentar las categorías fundamentales de los Sistemas Complejos Teleológicos.",
                "Presentar las etapas que debe seguir para construir el sistema.",
                "Presentar las características de la dinámica de un sistema para analizar la complejidad de la realidad.",
                "Presentar las categorías fundamentales del Enfoque Sistémico para analizar la complejidad de la realidad."
              ],
              "units": [
                {
                  "id": "u-atractores-y-caos-en-sistemas-complejos-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Naturaleza de la realidad"
                    },
                    {
                      "num": "1.2",
                      "text": "El conocimiento de la realidad compleja"
                    },
                    {
                      "num": "1.2.1",
                      "text": "Paradigma y objeto de estudio"
                    },
                    {
                      "num": "1.2.2",
                      "text": "Requerimientos de la metodología E l enfoque de sistemas complejos como paradigma metodológico"
                    },
                    {
                      "num": "1.2.1",
                      "text": "La macrodescripcion"
                    },
                    {
                      "num": "1.2.2",
                      "text": "Microanálisis sintético"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-atractores-y-caos-en-sistemas-complejos-2",
                  "num": 2,
                  "title": "El enfoque de sistemas complejos como paradigma metodológico",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Elementos de la teoría de sistemas"
                    },
                    {
                      "num": "2.1.1",
                      "text": "Suprasistemas y subsistemas"
                    },
                    {
                      "num": "2.1.2",
                      "text": "Ambiente o entorno del sistema"
                    },
                    {
                      "num": "2.1.3",
                      "text": "Sistemas causales y sistemas teleológicos"
                    },
                    {
                      "num": "2.2",
                      "text": "Los sistemas complejos"
                    },
                    {
                      "num": "2.2.1",
                      "text": "La composición sistémica"
                    },
                    {
                      "num": "2.3",
                      "text": "Propiedades de los sistemas: emergentes y resultantes"
                    },
                    {
                      "num": "2.3.1",
                      "text": "Propiedades resultantes"
                    },
                    {
                      "num": "2.3.2",
                      "text": "Propiedades emergentes"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-atractores-y-caos-en-sistemas-complejos-3",
                  "num": 3,
                  "title": "Técnicas para estudiar un sistema complejo",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Micro-reduccionismo"
                    },
                    {
                      "num": "3.2",
                      "text": "Microanálisis sintético"
                    },
                    {
                      "num": "3.3",
                      "text": "Método de construcción sistémica por descomposición"
                    },
                    {
                      "num": "3.4",
                      "text": "Método de construcción sistémica por composición S istemas complejos deterministas"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-atractores-y-caos-en-sistemas-complejos-4",
                  "num": 4,
                  "title": "Sistemas complejos deterministas",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Variables de un sistema"
                    },
                    {
                      "num": "4.1.1",
                      "text": "Variables de estado"
                    },
                    {
                      "num": "4.1.2",
                      "text": "Variables de entrada: insumos y parámetros exógenos."
                    },
                    {
                      "num": "4.1.3",
                      "text": "Variables de salida o productos"
                    },
                    {
                      "num": "4.2",
                      "text": "Determinismo del efecto"
                    },
                    {
                      "num": "4.2.1",
                      "text": "Factores de un efecto"
                    },
                    {
                      "num": "4.2.2",
                      "text": "Dominio de un efecto."
                    },
                    {
                      "num": "4.2.3",
                      "text": "Contingencia y entropía"
                    },
                    {
                      "num": "4.2.4",
                      "text": "Meta de un sistema"
                    },
                    {
                      "num": "4.3",
                      "text": "Esquema causal de un fenómeno"
                    },
                    {
                      "num": "4.4",
                      "text": "Sustracción a la entropía creciente"
                    },
                    {
                      "num": "4.5",
                      "text": "Mecanismos cibernéticos"
                    },
                    {
                      "num": "4.5.1",
                      "text": "Interacción"
                    },
                    {
                      "num": "4.5.2",
                      "text": "Retroalimentación"
                    },
                    {
                      "num": "4.5.3",
                      "text": "Tipos de retroalimentación"
                    },
                    {
                      "num": "4.5.4",
                      "text": "Auto catálisis como retroalimentación positiva"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-atractores-y-caos-en-sistemas-complejos-5",
                  "num": 5,
                  "title": "Sistemas complejos teleológicos",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Objetivos de sistemas teleológicos"
                    },
                    {
                      "num": "5.1.1",
                      "text": "Objetivos propios"
                    },
                    {
                      "num": "5.1.2",
                      "text": "Funciones del sistema"
                    },
                    {
                      "num": "5.2",
                      "text": "Los sistemas multiindividuo"
                    },
                    {
                      "num": "5.2.1",
                      "text": "Sistemas integrados por individuos independientes"
                    },
                    {
                      "num": "5.2.2",
                      "text": "Sistemas integrados por individuos independientes pero inmersos en un ambiente interno definido por todos"
                    },
                    {
                      "num": "5.2.3",
                      "text": "Sistemas integrados por individuos dependientes entre si"
                    },
                    {
                      "num": "5.2.4",
                      "text": "Sistemas con colectivos E tapas en la construccion del sistema"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-atractores-y-caos-en-sistemas-complejos-6",
                  "num": 6,
                  "title": "Etapas en la construcción del sistema",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Construccion del marco teorico"
                    },
                    {
                      "num": "6.2",
                      "text": "Variables del sistema"
                    },
                    {
                      "num": "6.2.1",
                      "text": "Indicadores nominales"
                    },
                    {
                      "num": "6.2.2",
                      "text": "Indicadores ordinales"
                    },
                    {
                      "num": "6.2.3",
                      "text": "Indicadores intervalares"
                    },
                    {
                      "num": "6.2.4",
                      "text": "Exploracion de indicadores nominales y ordinales"
                    },
                    {
                      "num": "6.2.5",
                      "text": "Exploracion de indicadores intervalares"
                    },
                    {
                      "num": "6.3",
                      "text": "E spacio de estados del sistema"
                    },
                    {
                      "num": "6.4",
                      "text": "Entorno"
                    },
                    {
                      "num": "6.4.1",
                      "text": "Parámetros exógenos contingentes"
                    },
                    {
                      "num": "6.4.2",
                      "text": "Los parámetros exógenos de control"
                    },
                    {
                      "num": "6.5",
                      "text": "Análisis teleológico"
                    },
                    {
                      "num": "6.5.1",
                      "text": "Elementos teleológicos"
                    },
                    {
                      "num": "6.5.2",
                      "text": "Objetivos de los elementos teleológicos"
                    },
                    {
                      "num": "6.5.3",
                      "text": "Prioridades de los objetivos de cada elemento"
                    },
                    {
                      "num": "6.5.4",
                      "text": "Compatibilidad entre objetivos"
                    },
                    {
                      "num": "6.6",
                      "text": "Organización del sistema A nálisis de la dinámica del sistema"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-atractores-y-caos-en-sistemas-complejos-7",
                  "num": 7,
                  "title": "Análisis de la dinámica del sistema",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Sistemas dinamicos deterministas"
                    },
                    {
                      "num": "7.1.1",
                      "text": "Sistemas regulares y sistemas caoticos"
                    },
                    {
                      "num": "7.1.2",
                      "text": "Regiones en el espacio de estados"
                    },
                    {
                      "num": "7.1.3",
                      "text": "Orden al borde del caos"
                    },
                    {
                      "num": "7.2",
                      "text": "Atractores"
                    },
                    {
                      "num": "7.2.1",
                      "text": "Estados de equilibrio o de vector cero"
                    },
                    {
                      "num": "7.2.2",
                      "text": "Conjuntos invariantes de estados"
                    },
                    {
                      "num": "7.2.3",
                      "text": "Autoorganizacion, memoria y atractores"
                    },
                    {
                      "num": "7.2.4",
                      "text": "Tractores al borde del caos"
                    },
                    {
                      "num": "7.2.5",
                      "text": "Estados atractores inerciales"
                    },
                    {
                      "num": "7.2.6",
                      "text": "Atractores extraños"
                    },
                    {
                      "num": "7.2.7",
                      "text": "Atractores complejos"
                    },
                    {
                      "num": "7.2.8",
                      "text": "Solitones sistemicos"
                    },
                    {
                      "num": "7.3",
                      "text": "Sistemas conservativos y sistemas disipativos"
                    },
                    {
                      "num": "7.4",
                      "text": "Estructura interna de un sistema"
                    },
                    {
                      "num": "7.4.1",
                      "text": "Caracteristicas del alto acoplamiento"
                    },
                    {
                      "num": "7.4.2",
                      "text": "Caracteristicas del acoplamiento ligero"
                    },
                    {
                      "num": "7.4.3",
                      "text": "Sistemas adaptivos complejos al borde del caos"
                    },
                    {
                      "num": "7.4.4",
                      "text": "Caracteristicas de los sistemas adaptivos complejos"
                    },
                    {
                      "num": "7.5",
                      "text": "Organismos ciberneticos"
                    },
                    {
                      "num": "7.5.1",
                      "text": "Sustraccion a la contingencia. La homeostasia."
                    },
                    {
                      "num": "7.5.2",
                      "text": "Aptitud en el entorno o fitness"
                    },
                    {
                      "num": "7.5.3",
                      "text": "Paisajes de aptitud"
                    },
                    {
                      "num": "7.6",
                      "text": "Potencialidad del sistema T eorias sistemicas de las organizaciones complejas"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-atractores-y-caos-en-sistemas-complejos-8",
                  "num": 8,
                  "title": "Teorías sistémicas de las organizaciones complejas",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "8.1",
                      "text": "Teorias prescriptivas: Teoria de la contingencia estructurante."
                    },
                    {
                      "num": "8.1.1",
                      "text": "Estrategias de control de las organizaciones"
                    },
                    {
                      "num": "8.1.2",
                      "text": "Cambio organizacional"
                    },
                    {
                      "num": "8.1.3",
                      "text": "Aprendizaje organizacional"
                    },
                    {
                      "num": "8.1.4",
                      "text": "Psicologia del cambio"
                    },
                    {
                      "num": "8.1.5",
                      "text": "Cambio tecnologico"
                    },
                    {
                      "num": "8.1.6",
                      "text": "Paisajes de valores diferentes"
                    },
                    {
                      "num": "8.1.7",
                      "text": "Pseudocontroles"
                    },
                    {
                      "num": "8.2",
                      "text": "Teoria de la dependencia de recursos."
                    },
                    {
                      "num": "8.2.1",
                      "text": "Cambio cultural Memetica"
                    },
                    {
                      "num": "8.3",
                      "text": "Teorias organicas: Teoria del entorno dominante."
                    },
                    {
                      "num": "8.3.1",
                      "text": "Fluctuaciones y estabilidad"
                    },
                    {
                      "num": "8.3.2",
                      "text": "Tipos de entorno"
                    },
                    {
                      "num": "8.3.3",
                      "text": "Cambios inducidos por el entorno"
                    },
                    {
                      "num": "8.3.4",
                      "text": "Catastrofes"
                    },
                    {
                      "num": "8.3.5",
                      "text": "Transiciones de fase"
                    },
                    {
                      "num": "8.3.6",
                      "text": "Bifurcaciones"
                    },
                    {
                      "num": "8.4",
                      "text": "Teoria de la ecologia poblacional de organizaciones"
                    },
                    {
                      "num": "8.4.1",
                      "text": "Etapas de la evolucion : variacion y seleccion"
                    },
                    {
                      "num": "8.4.2",
                      "text": "Evolucion y autocatalisis"
                    },
                    {
                      "num": "8.4.3",
                      "text": "Los limites del crecimiento Modelos ecologicos: Crecimiento de una especie Crecimiento de dos especies en el mismo nicho"
                    },
                    {
                      "num": "8.4.4",
                      "text": "Capacidad portadora y estructura"
                    },
                    {
                      "num": "8.4.5",
                      "text": "C oevolucion y la emergencia de redes sistemicas"
                    },
                    {
                      "num": "8.4.6",
                      "text": "Paisaje de hoyos de estabilidad"
                    },
                    {
                      "num": "8.5",
                      "text": "Diagnóstico de la organizacion."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Morín, Edgar, Introduccion Al Pensamiento Complejo , Gedisa, Barcelona, Espana, 1994.",
                "Santiago Ramirez, Perspectivas En Las Teorias De Sistemas , UNAM, México, 1999.",
                "James Gleick, Chaos: Making a New Science , Penguin Books, New York, 1987.",
                "Ilya Prigogine and Isabelle Stengers, Order Out Of Chao: Man’s New Dialogue With Nature, Bantam Books, Toronto, 1984.",
                "L. Douglas Kiel and Euel Elliott, Chaos Theory In The Social Sciences: Foundations And Applications , University Of Michigan, Michigan, 1997.",
                "Marion, Russ, The Edge Of Organization: Chaos And Complexity Theories Of Formal Social Systems , Sage, Thousand Oaks, Calif., 1995."
              ],
              "bibliografiaComplementariaRaw": [
                "Strogatz, Steven Henry, Sync: The Emerging Science Of Spontaneous Order , Hyperion, New York, 2003.",
                "Sprott, Julien C., Chaos And Time-Series Analysis , Oxford University, Oxford, 2003.",
                "Strevens, Michael, Bigger Than Chaos: Understanding Complexity Through Probability , Harvard University, Boston, 2003.",
                "Ott, Edward, Chaos In Dynamical Systems , Cambridge University, Cambridge, 2002.",
                "Byrne, David S., Complexity Theory And The Social Sciences: An Introduction , Routledge, New York, 1998.",
                "Auyang, Sunny Y., Foundations Of Complex-System Theories: In Economics, Evolutionary Biology, And Statistical Physics , Cambridge University, Cambridge, 1998.",
                "Raymond A. Eve, Sara Horsfall, Mary E. Lee, Chaos, Complexity, And Sociology: Myths, Models, And Theories, Sage, Thousand Oaks, California, 1997.",
                "Yanner Bar - Yam, Dynamics of Complex Systems , Westview Press, Boulder, 1997.",
                "Brown, Courtney, Chaos And Catastrophe Theories (Quantitative Applications In The Social Sciences) , Sage, Thousand Oaks, California, 1995.",
                "Holland, John Henry, Hidden Order: How Adaptation Builds Complexity , Addison-Wesley, Massachusetts, 1995.",
                "Nicolis, G., Introduction To Nonlinear Science , Cambridge University, Cambridge, 1995.",
                "Strogatz, Steven Henry, Nonlinear Dynamics And Chaos: With Applications To Physics, Biology, Chemistry, And Engineering, Addison-Wesley, Massachussetts, 1994.",
                "Nicolis, Gregoire, La Estructura de lo Complejo: En el Camino Hacia Una Nueva Comprension de las Ciencias , Alianza, Madrid, 1994.",
                "Mandelbrot, Benoit B., Los Objetos Fractales: Forma, Azar Y Dimension , Tusquets, Barcelona, 1987.",
                "John Guckenheimer, Philip Holmes, Nonlinear Oscillations, Dynamical Systems, And Bifurcations Of Vector Fields, Springer, New York, 1983.",
                "William C. Schieve And Peter M. Allen, Self-Organization And Dissipative Structures: Applications In The Physical And Social Sciences , University Of Texas, Austin, 1982.",
                "Casti, J. L., Connectivity, Complexity, And Catastrophe In Large-Scate Systems , Wiley, Chichester, [Great Britain], 1979.",
                "Tim Poston And Ian Stewart, Catastrophe Teory And Its Applications, Pitman, London, 1978.",
                "Bertalanffy, Ludwig Von y, Teoría General De Los Sistemas: Fundamentos, Desarrollo, Aplicaciones , Fondo De Cultura Económica, México, 1976."
              ],
              "sourcePages": [
                50,
                53
              ],
              "anomalies": [
                "subtema-duplicado-en-u1:1.2.1",
                "subtema-duplicado-en-u1:1.2.2"
              ],
              "bibliografiaBasicaRefs": [
                "b132",
                "b133",
                "b134",
                "b135",
                "b136",
                "b137"
              ],
              "bibliografiaComplementariaRefs": [
                "b138",
                "b139",
                "b140",
                "b141",
                "b142",
                "b143",
                "b144",
                "b145",
                "b146",
                "b147",
                "b148",
                "b149",
                "b150",
                "b151",
                "b152",
                "b153",
                "b154",
                "b155",
                "b156"
              ]
            },
            {
              "id": "prog-computacion-evolutiva",
              "slug": "computacion-evolutiva",
              "name": "COMPUTACIÓN EVOLUTIVA",
              "nameRaw": "COMPUTACION EVOLUTIVA",
              "sectionId": "optativas",
              "campoId": "ia",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Inteligencia Artificial"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno conocerá la teoría básica y aplicará los métodos de implementación de algoritmos genéticos y programación genética para el desarrollo de software para optimización. También será capaz de explicar los problemas actuales de investigación en algoritmos genéticos.",
              "objetivosEspecificos": [
                "Explicar los conceptos básicos de la computación evolutiva",
                "Explicar losprincipios de operación de un algoritmo genético",
                "Implementar un algortimo genético",
                "Desarrollar aplicaciones de algoritmos genéticos",
                "Explicar los conceptos básicos de la programación genética",
                "Elaborar un proyecto final implementando en MATLAB un algoritmo evolutivo para la solución de un problema no trivial"
              ],
              "units": [
                {
                  "id": "u-computacion-evolutiva-1",
                  "num": 1,
                  "title": "Introduccion",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Que es un algoritmo genético (AG)"
                    },
                    {
                      "num": "1.2",
                      "text": "Inspiración biológica"
                    },
                    {
                      "num": "1.3",
                      "text": "Comparación de AGs con otros métodos de optimización"
                    },
                    {
                      "num": "1.4",
                      "text": "Convergencia P rincipios de operación de un AG"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computacion-evolutiva-2",
                  "num": 2,
                  "title": "Principios de operación de un ag",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Operadores genéticos"
                    },
                    {
                      "num": "2.2",
                      "text": "Teoría de schemata"
                    },
                    {
                      "num": "2.3",
                      "text": "Selección de parámetros óptimos de operación de un AG I mplementación de un AG"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computacion-evolutiva-3",
                  "num": 3,
                  "title": "Implementacion de un algoritmo genético",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Implementación de un AG en lenguaje MATLAB"
                    },
                    {
                      "num": "3.2",
                      "text": "Introducción a MATLAB"
                    },
                    {
                      "num": "3.3",
                      "text": "Estructuras de datos"
                    },
                    {
                      "num": "3.4",
                      "text": "Algoritmos de selección"
                    },
                    {
                      "num": "3.5",
                      "text": "Crossover y mutación"
                    },
                    {
                      "num": "3.6",
                      "text": "Mapeo de una función objetivo a función de aptitud"
                    },
                    {
                      "num": "3.7",
                      "text": "Codificación de los parámetros de la función de aptitud"
                    },
                    {
                      "num": "3.8",
                      "text": "AG paralelo (multipoblacional)"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computacion-evolutiva-4",
                  "num": 4,
                  "title": "Aplicaciones de algoritmos genéticos",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Reconocimiento automático de objetos en imágenes digitales"
                    },
                    {
                      "num": "4.2",
                      "text": "Navegación autónoma de robots"
                    },
                    {
                      "num": "4.3",
                      "text": "Generación automática de texturas para un modelo gráfico 3D I ntroducción a la programación genética"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computacion-evolutiva-5",
                  "num": 5,
                  "title": "Introducción a la programación genética",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Representación"
                    },
                    {
                      "num": "5.2",
                      "text": "Operadores Genéticos"
                    },
                    {
                      "num": "5.3",
                      "text": "Aplicaciones"
                    },
                    {
                      "num": "5.4",
                      "text": "Teorema del Esquema en PG"
                    },
                    {
                      "num": "5.5",
                      "text": "Intrones, Redundancia y Teoría de la Evolución Neutral P royecto final"
                    },
                    {
                      "num": "8.1",
                      "text": "Implementación en MATLAB de un AG para resolver un problema no trivial, por ejemplo: Reconocimiento automático de objetos en imágenes digitales Planeación de rutas para un robot móvil"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computacion-evolutiva-6",
                  "num": 6,
                  "title": "Proyecto final",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Bäck, T., Evolutionary Algorithms in Theory and Practices , Oxford University Press, 1996.",
                "Banzhaf, W., P. Nordin, R.E. Keller and F.D. Franc, Genetic Programming: An Introduction , Morgan Kaufmann Publishers, 1998.",
                "Goldberg D.E., Genetic algorithms in search optimization and machine learning , Addison-Wesley, 1989.",
                "Holland J.H., Adaptation in natural and artificial systems , University of Michigan Press, 1975.",
                "Koza, J.R., Genetic Programming: On the Programming of Computers by Means of Natural Selection , MIT Press, 1992.",
                "Koza, J.R, Genetic Programming II: Automatic Discovery of Reusable Programs , MIT Press, 1994.",
                "Michalewicz, Z., Genetic Algorithms mas Data Structures igual a Evolution Programs , Springer Verlag,1994.",
                "Mitchell, M., An introduction to Genetic Algorithms , MIT Press, 1996."
              ],
              "bibliografiaComplementariaRaw": [
                "Gretenstette J.J., Optimization of control parameters for genetic algorithms IEEE Trans. Syst. Man and Cybern , , vol.16, No 1, 1986, 122-128.",
                "De Jong K.A., An analysis of the behavior of a class of genetic adaptive systems Ph.D. Thesis, University of Michigan , Michigan, , 1975, .",
                "Baker J.E., Reducing bias and inefficiency in the selection algorithm, Proc. 2nd Int. Conf. on Genetic Algorithms Hillsdale , New Jersey, , 1987, 14-21.",
                "Hill A. and Taylor C.J., Model-based image interpretation using genetic algorithms Image and vision computing , , vol.10, No 5, 1992, .",
                "Grefenstette J.J., Incorporating problem specific knowledge into genetic algorithms Pitman , London, , 1987, 42-60.",
                "Cootes T.F., Taylor C.J., Cooper D.H., and Graham J., Active shape models- Their training and application?, Computer vision and image understanding Computer vision and image understanding , , vol.16, No.1, 1995, 38-59.",
                "Arámbula Cosío F., Davies B.L., Automated prostate recognition: A key process for clinically effective robotic surgery Medical and Biological Eng. and Comp. , vol.37, No.2, 1999, 236-243."
              ],
              "sourcePages": [
                54,
                56
              ],
              "anomalies": [
                "subtema-con-prefijo-ajeno:8.1->u5",
                "unidad-6-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b157",
                "b158",
                "b106",
                "b159",
                "b160",
                "b161",
                "b162",
                "b163"
              ],
              "bibliografiaComplementariaRefs": [
                "b164",
                "b165",
                "b166",
                "b167",
                "b168",
                "b169",
                "b170"
              ]
            },
            {
              "id": "prog-interfaces-inteligentes",
              "slug": "interfaces-inteligentes",
              "name": "INTERFACES INTELIGENTES",
              "nameRaw": "INTERFACES INTELIGENTES",
              "sectionId": "optativas",
              "campoId": "ia",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Inteligencia Artificial"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno comprenderá la importancia de las emociones en el diseño de las interfaces de los distintos sistemas inteligentes. Y será capaz de implementar un marco genérico de emociones a los distintos dominios de aplicación.",
              "objetivosEspecificos": [
                "Presentar los antecedente de las interfaces inteligentes",
                "Presentar la perspectiva psicológica de la cognición",
                "Presentar los factores que afectan las intensidades de las emociones",
                "Aplicar las reacciones ante los acontecimientos",
                "Aplicar las reacciones ante los agentes",
                "Aplicar las reacciones ante los objetos"
              ],
              "units": [
                {
                  "id": "u-interfaces-inteligentes-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "El estudio de la emoción"
                    },
                    {
                      "num": "1.2",
                      "text": "Tipos de evidencia"
                    },
                    {
                      "num": "1.3",
                      "text": "Metas"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-interfaces-inteligentes-2",
                  "num": 2,
                  "title": "La Perspectiva Psicológica de la Cognición",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Organización de los tipos de emoción"
                    },
                    {
                      "num": "2.2",
                      "text": "Emociones básicas"
                    },
                    {
                      "num": "2.3",
                      "text": "Algunas implicaciones de la concepción de las emociones como reacciones con valencia"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-interfaces-inteligentes-3",
                  "num": 3,
                  "title": "Factores que afectan las intensidades de las emociones",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Variables globales"
                    },
                    {
                      "num": "3.2",
                      "text": "Variables centrales de la intensidad"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-interfaces-inteligentes-4",
                  "num": 4,
                  "title": "Reacciones ante los acontecimientos",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Emociones de bienestar"
                    },
                    {
                      "num": "4.2",
                      "text": "Emociones de pérdida"
                    },
                    {
                      "num": "4.3",
                      "text": "Emociones de vicisitudes de otros"
                    },
                    {
                      "num": "4.4",
                      "text": "Autocompasión"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-interfaces-inteligentes-5",
                  "num": 5,
                  "title": "Reacciones ante los agentes",
                  "hoursT": 10,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Las emociones de atribución"
                    },
                    {
                      "num": "5.2",
                      "text": "La gratitud y la ira"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-interfaces-inteligentes-6",
                  "num": 6,
                  "title": "Reacciones ante los objetos",
                  "hoursT": 10,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Emociones de atracción"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Andrew Ortony, Gerald L. Clore Y Allan Collins y y Otros, La Estructura Cognitiva De Las Emociones , Siglo XXI, Madrid, 1996."
              ],
              "bibliografiaComplementariaRaw": [
                "Peter A . Hancock, Intelligent Interfaces: theory, research and design, North Holland, 1989."
              ],
              "sourcePages": [
                57,
                58
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b171"
              ],
              "bibliografiaComplementariaRefs": [
                "b172"
              ]
            },
            {
              "id": "prog-sistemas-basados-en-el-conocimiento-y-administracion-del-con",
              "slug": "sistemas-basados-en-el-conocimiento-y-administracion-del-con",
              "name": "SISTEMAS BASADOS EN EL CONOCIMIENTO Y ADMINISTRACIÓN DEL CONOCIMIENTO",
              "nameRaw": "SISTEMAS BASADOS EN EL CONOCIMIENTO Y ADMINISTRACIÓN DEL CONOCIMIENTO",
              "sectionId": "optativas",
              "campoId": "ia",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Inteligencia Artificial"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno manejará con efectividad las tecnologías y las herramientas emergentes para la construcción de Sistemas Basados en el Conocimiento (SBC) y para la administración del conocimiento en las organizaciones. En esta línea, manejará los modelos de adquisición y de representación del conocimiento para la construcción de SBC en diferentes áreas de aplicación, incluyendo la administración del conocimiento en las organizaciones.",
              "objetivosEspecificos": [
                "Dominar los sistemas basados en el conocimiento (SBC) o sistemas expertos",
                "Dominar la administración del conocimiento",
                "Dominar los sistemas basados en el conocimiento y administración del conocimiento"
              ],
              "units": [
                {
                  "id": "u-sistemas-basados-en-el-conocimiento-y-administracion-del-con-1",
                  "num": 1,
                  "title": "Sistemas Basados en el Conocimiento (SBC) o Sistemas Expertos.",
                  "hoursT": 16,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "¿Qué es un Sistema Experto?"
                    },
                    {
                      "num": "1.2",
                      "text": "Sistemas Expertos e Inteligencia Artificial."
                    },
                    {
                      "num": "1.3",
                      "text": "Un poco de historia."
                    },
                    {
                      "num": "1.4",
                      "text": "Desarrollo de los Sistemas Expertos."
                    },
                    {
                      "num": "1.5",
                      "text": "Campos de Aplicación."
                    },
                    {
                      "num": "1.6",
                      "text": "Lenguajes de programación para Sistemas Expertos."
                    },
                    {
                      "num": "1.7",
                      "text": "Ejemplos de Sistemas Expertos. Conocimiento y Administración del Conocimient o"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-basados-en-el-conocimiento-y-administracion-del-con-2",
                  "num": 2,
                  "title": "Conocimiento y Administración del Conocimiento",
                  "hoursT": 16,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "¿Qué es?"
                    },
                    {
                      "num": "2.2",
                      "text": "¿Quiénes lo tienen?"
                    },
                    {
                      "num": "2.3",
                      "text": "¿Cómo se adquiere?"
                    },
                    {
                      "num": "2.4",
                      "text": "¿Cómo se administra?"
                    },
                    {
                      "num": "2.5",
                      "text": "La sociedad del Conocimiento."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-basados-en-el-conocimiento-y-administracion-del-con-3",
                  "num": 3,
                  "title": "Sistemas Basados en el Conocimiento y Administración del Conocimiento",
                  "hoursT": 16,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "La Gestión del Conocimiento dentro de las empresas."
                    },
                    {
                      "num": "3.2",
                      "text": "Ejemplos de programas orientados al desarrollo de SB"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "J . GIARRATANO AND G. RILEY: Expert Systems. Principles and Programming. Second Edition. PWS Publishing Company, 1994.",
                "Fernando Giner de la Fuente, Los Sistemas de Información en la Sociedad del Conocimiento, ESIC Editorial, Madrid 2004.",
                "Notas de Seminario: Inteligencia Artificial, Aprendizaje y Sistemas Expertos, IIMAS, 1997.",
                "Notas de Seminario: El K= Conocimiento, IIMAS, 1996."
              ],
              "bibliografiaComplementariaRaw": [
                "Kronke David, Database processing: fundamentals, design and implementation. Prentice Hall, 2004, 9th ed.",
                "Date, C.j. An Introduction to database systems, Pearson/Addison Wesley, 2004, 8th ed.",
                "Inmmon, W.H, Building the Data Warehouse, John Wiley& Sons 2th Ed.",
                "Pieter Adrians & Dolf Zantinge, Data Mining, Addison Wesley.",
                "Westphal, C. & Blaxton, T., Data Mining Solutions, John Wiley & Sons.",
                "Berson, A., Smith, S.J., DataWarehousing, Data Mining and OLAP, McGraw Hill."
              ],
              "sourcePages": [
                59,
                60
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b173",
                "b174",
                "b175",
                "b176"
              ],
              "bibliografiaComplementariaRefs": [
                "b177",
                "b178",
                "b179",
                "b180",
                "b181",
                "b182"
              ]
            },
            {
              "id": "prog-sistemas-expertos",
              "slug": "sistemas-expertos",
              "name": "SISTEMAS EXPERTOS",
              "nameRaw": "SISTEMAS EXPERTOS",
              "sectionId": "optativas",
              "campoId": "ia",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Inteligencia Artificial"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Aplicará con efectividad las tecnologías y las herramientas para la construcción de Sistemas Expertos (SE) o Sistemas Basados en el Conocimiento (SBK) y para la administración del conocimiento en las organizaciones. En esta línea, se estudian modelos de adquisición y de representación del conocimiento para la construcción de SBK´s en diferentes áreas de aplicación, incluyendo la administración del conocimiento en las organizaciones.",
              "objetivosEspecificos": [
                "Desarrollar sistemas basados en el conocimiento (SBK) o sistemas expertos",
                "Analizar el conocimiento y la representación del conocimiento",
                "Analizar y desarrollar sistemas basados en el conocimiento y administración del conocimiento (SBK y KM)"
              ],
              "units": [
                {
                  "id": "u-sistemas-expertos-1",
                  "num": 1,
                  "title": "Sistemas Basados en el Conocimiento (SBK) o Sistemas Expertos",
                  "hoursT": 16,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.5",
                      "text": "- Campos de Aplicación. .6- Lenguajes de programación para Sistemas Expertos. 1. 6.1- LISP 1.6.2- PROLOG 1.7- Ejemplos de Sistemas Expertos 1.7.1- MYCIN, DENDRAL, XCON, SACON, GUIDON, PROSPECTOR. 1.7.2- Otros ejemplos de SBK´s."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-expertos-2",
                  "num": 2,
                  "title": "Conocimiento y Representación del Conocimiento (K y KR)",
                  "hoursT": 16,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-expertos-3",
                  "num": 3,
                  "title": "Sistemas Basados en el Conocimiento y Administración del Conocimiento(SBK y KM)",
                  "hoursT": 16,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "J. Giarratano and G. Riley: Expert Systems. Principles and Programming, 2nd Edition. PWS Publishing Company, 1994.",
                "Feigenbaum, Edward A., Engelmore, Robert S., Rosenbloom, Paul C. Knowledge-Based Systems Research, 2006.",
                "Fernando Giner de la Fuente, Los Sistemas de Información en la Sociedad del Conocimiento, ESIC Editorial, Madrid, 2004.",
                "Marcellin Sergio, Notas de Seminario: Inteligencia Artificial, Aprendizaje y Sistemas Expertos, IIMAS, UNAM, 1997-2010.",
                "Marcellin Sergio, Notas de Seminario: El K= Conocimiento, IIMAS, UNAM, 1996.",
                "Marcellin Sergio, Notas de Seminario: Representación del K: Conocimiento para compartir, Posgrado en Ciencia e Ingeniería de la Computación, UNAM, 2010."
              ],
              "bibliografiaComplementariaRaw": [
                "Kronke David, Database processing: fundamentals, design and implementation, Prentice Hall, 2004, 9th ed.",
                "Date, C.j. An Introduction to database systems, Pearson/Addison Wesley, 2004, 8th ed.",
                "Inmon, W.H, Derek Strauss and Genia Neushloss, DW 2.0 - Architecture for the Next Generation of Data Warehousing Elsevier Press, 2008.",
                "Pieter Adrians & Dolf Zantinge, Data Mining: Concepts and Techniques, Addison Wesley, 2006, 2nd ed.",
                "Berson, A., Smith, S.J., Data Warehousing, Data Mining and OLAP, McGraw Hill, NY, 1997"
              ],
              "sourcePages": [
                61,
                63
              ],
              "anomalies": [
                "unidad-2-sin-subtemas-en-contenido",
                "unidad-3-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b183",
                "b184",
                "b174",
                "b185",
                "b186",
                "b187"
              ],
              "bibliografiaComplementariaRefs": [
                "b177",
                "b178",
                "b188",
                "b189",
                "b190"
              ]
            },
            {
              "id": "prog-sistemas-multiagente-reactivos-agentes-basados-en-el-comport",
              "slug": "sistemas-multiagente-reactivos-agentes-basados-en-el-comport",
              "name": "SISTEMAS MULTIAGENTE REACTIVOS AGENTES BASADOS EN EL COMPORTAMIENTO",
              "nameRaw": "SISTEMAS MULTIAGENTE REACTIVOS AGENTES BASADOS EN EL COMPORTAMIENTO",
              "sectionId": "optativas",
              "campoId": "ia",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Inteligencia Artificial"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno será capaz de incorporar inteligencia artificial a través del análisis y diseño de sistemas multi-agente centrado en los agentes reactivos (basados en el comportamiento), y la incorporación de algunas características deliberativas.",
              "objetivosEspecificos": [
                "Presentar los temas de inteligencia artificial distribuída",
                "Presentar los principios de los sistemas multi-agente",
                "Dominar los agentes reactivos",
                "Dominar el diseño conductual",
                "Formalizar las conductas de los agentes"
              ],
              "units": [
                {
                  "id": "u-sistemas-multiagente-reactivos-agentes-basados-en-el-comport-1",
                  "num": 1,
                  "title": "Inteligencia Artificial Distribuida",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-multiagente-reactivos-agentes-basados-en-el-comport-2",
                  "num": 2,
                  "title": "Principios de los Sistemas MultiAgente",
                  "hoursT": 10,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "La IA colectiva"
                    },
                    {
                      "num": "2.2",
                      "text": "Áreas de aplicación"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-multiagente-reactivos-agentes-basados-en-el-comport-3",
                  "num": 3,
                  "title": "Agentes Reactivos",
                  "hoursT": 10,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Agentes y entornos"
                    },
                    {
                      "num": "3.2",
                      "text": "Comportamientos (el concepto de racionalidad)"
                    },
                    {
                      "num": "3.3",
                      "text": "Naturaleza de los entornos"
                    },
                    {
                      "num": "3.4",
                      "text": "Estructura de los agentes"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-multiagente-reactivos-agentes-basados-en-el-comport-4",
                  "num": 4,
                  "title": "Diseño Conductual",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Modelos Mentales"
                    },
                    {
                      "num": "4.2",
                      "text": "Análisis Cognitivo de Tareas"
                    },
                    {
                      "num": "4.3",
                      "text": "Arquitecturas MultiAgente"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-multiagente-reactivos-agentes-basados-en-el-comport-5",
                  "num": 5,
                  "title": "Formalización de las Conductas de los Agentes",
                  "hoursT": 15,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Marco Contextual"
                    },
                    {
                      "num": "5.2",
                      "text": "Entidades"
                    },
                    {
                      "num": "5.3",
                      "text": "Agentes"
                    },
                    {
                      "num": "5.4",
                      "text": "Autonomía"
                    },
                    {
                      "num": "5.5",
                      "text": "Relaciones entre agentes"
                    },
                    {
                      "num": "5.6",
                      "text": "Sistemas MultiAgente"
                    },
                    {
                      "num": "5.7",
                      "text": "Generación de objetivos"
                    },
                    {
                      "num": "5.8",
                      "text": "Adopción de objetivos"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Understanding agent systems. Mark d’Inverno and Michael Luck. Springer-Verlag. 2001 MultiAgent Systems: An Introduction to Distributed Artificial Intelligence. Jacques Ferber. Addison-Wesley. 2000."
              ],
              "bibliografiaComplementariaRaw": [
                "MultiAgent Systems: An Introduction to Distributed Artificial Intelligence. Jacques Ferber. Addison - Wesley. 20 00.",
                "Artículos sobre el tema"
              ],
              "sourcePages": [
                64,
                65
              ],
              "anomalies": [
                "unidad-1-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b191"
              ],
              "bibliografiaComplementariaRefs": [
                "b192",
                "b193"
              ]
            },
            {
              "id": "prog-temas-selectos-de-inteligencia-artificial",
              "slug": "temas-selectos-de-inteligencia-artificial",
              "name": "TEMAS SELECTOS DE INTELIGENCIA ARTIFICIAL",
              "nameRaw": "TEMAS SELECTOS DE INTELIGENCIA ARTIFICIAL",
              "sectionId": "optativas",
              "campoId": "ia",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Inteligencia Artificial"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al concluir un curso de temas selectos, el alumno será capaz de aplicar las técnicas y conocimientos de un tema especializado y avanzado de la inteligencia artificial.",
              "objetivosEspecificos": [
                "Al concluir un curso de temas selectos el alumno:",
                "Presentará y analizará los fundamentos teóricos del mismo",
                "Aplicara las técnicas de algún tema avanzado y actual de la inteligencia artificial"
              ],
              "units": [
                {
                  "id": "u-temas-selectos-de-inteligencia-artificial-1",
                  "num": 1,
                  "title": "Fundamentos teóricos",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-temas-selectos-de-inteligencia-artificial-2",
                  "num": 2,
                  "title": "Métodos y técnicas de 24 aplicación",
                  "hoursT": null,
                  "hoursP": null,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [],
              "bibliografiaComplementariaRaw": [],
              "sourcePages": [
                66,
                67
              ],
              "anomalies": [
                "unidad-1-sin-subtemas-en-contenido",
                "unidad-2-sin-subtemas-en-contenido",
                "bibliografia-basica-vacia"
              ],
              "bibliografiaBasicaRefs": [],
              "bibliografiaComplementariaRefs": []
            }
          ]
        },
        {
          "id": "isbd",
          "name": "Ingeniería de software y bases de datos",
          "programs": [
            {
              "id": "prog-administracion-de-proyectos",
              "slug": "administracion-de-proyectos",
              "name": "ADMINISTRACIÓN DE PROYECTOS",
              "nameRaw": "ADMINISTRACION DE PROYECTOS",
              "sectionId": "optativas",
              "campoId": "isbd",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Ingeniería de Software y Bases de Datos"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al término del curso el alumno será capaz de: Definir los conceptos básicos de Administración de Proyectos. Describir los factores de éxito y fracaso de los proyectos. Describir las nueve áreas de conocimiento que deben ser incluidas en un proyecto de acuerdo al Project Management Body of Knowleadge. Establecer las actividades de Administración de Proyectos de acuerdo al ciclo de vida de desarrollo de Software. Describir los propósitos y productos desarrollados para apoyar los proyectos en las diferentes fases del ciclo de vida. Planear un proyecto, definiendo un programa de trabajo, recursos, costos y calendario",
              "objetivosEspecificos": [
                "Conocer las bases de la administración de proyectos",
                "Establecer las actividades de inicio y arranque del proyecto para asegurar el alineamiento del proyecto",
                "Identificar la importancia de los roles y características de los líderes de proyecto y el trabajo de equipo",
                "Detallar las técnicas y herramientas de planeación básica",
                "Conocer las técnicas de estimación para los elementos básicos de planeación",
                "Conocer y abordar los problemas típicos de la ejecución de los proyectos y establecer las mejores prácticas para cumplir los objetivos planeados",
                "Establecer los procesos de control y cambios del proyecto",
                "Identificar las actividades y mejores prácticas para el cierre exitoso de los proyectos"
              ],
              "units": [
                {
                  "id": "u-administracion-de-proyectos-1",
                  "num": 1,
                  "title": "Introducción a la Administración de Proyectos",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-administracion-de-proyectos-2",
                  "num": 2,
                  "title": "Inicio de proyecto",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Propósito de la fase de Inicio"
                    },
                    {
                      "num": "2.2",
                      "text": "Entregables de la fase de Inicio"
                    },
                    {
                      "num": "2.3",
                      "text": "Pasos de la fase de Inicio"
                    },
                    {
                      "num": "2.4",
                      "text": "Desarrollo de objetivos del proyecto basado en necesidades y requerimientos"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-administracion-de-proyectos-3",
                  "num": 3,
                  "title": "Organización del equipo de proyecto",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Ambiente de la Administración de Proyectos"
                    },
                    {
                      "num": "3.2",
                      "text": "Características de Líderes de proyectos efectivos"
                    },
                    {
                      "num": "3.3",
                      "text": "Responsabilidades del Líder de proyecto"
                    },
                    {
                      "num": "3.4",
                      "text": "Consideraciones para la estructura de proyectos de software"
                    },
                    {
                      "num": "3.5",
                      "text": "Guías para la formación de equipos efectivos"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-administracion-de-proyectos-4",
                  "num": 4,
                  "title": "Planeación del proyecto",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Proceso de planeación"
                    },
                    {
                      "num": "4.2",
                      "text": "Propósito de la planeación"
                    },
                    {
                      "num": "4.3",
                      "text": "Contenido típico del Plan de Proyecto"
                    },
                    {
                      "num": "4.4",
                      "text": "Roles y responsabilidades de la planeación del proyecto"
                    },
                    {
                      "num": "4.5",
                      "text": "Técnicas de planeación"
                    },
                    {
                      "num": "4.5.1",
                      "text": "WBS"
                    },
                    {
                      "num": "4.5.2",
                      "text": "Plan de administración de riesgos"
                    },
                    {
                      "num": "4.5.3",
                      "text": "Plan de administración del alcance"
                    },
                    {
                      "num": "4.5.4",
                      "text": "Plan de administración del calendario"
                    },
                    {
                      "num": "4.5.5",
                      "text": "Plan de aseguramiento de calidad"
                    },
                    {
                      "num": "4.5.6",
                      "text": "Plan de administración de recursos"
                    },
                    {
                      "num": "4.5.7",
                      "text": "Plan de administración de la comunicación"
                    },
                    {
                      "num": "4.5.8",
                      "text": "Plan de administración del costo"
                    },
                    {
                      "num": "4.5.9",
                      "text": "Plan de administración de adquisiciones"
                    },
                    {
                      "num": "4.5.10",
                      "text": "Calendario"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-administracion-de-proyectos-5",
                  "num": 5,
                  "title": "Estimación del proyecto",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Consideraciones de estimación"
                    },
                    {
                      "num": "5.2",
                      "text": "Técnicas de estimación"
                    },
                    {
                      "num": "5.3",
                      "text": "Estimación de duración"
                    },
                    {
                      "num": "5.4",
                      "text": "Estimación de costo"
                    },
                    {
                      "num": "5.5",
                      "text": "Estimación de esfuerzo"
                    },
                    {
                      "num": "5.6",
                      "text": "Uso de históricos para estimar un proyecto"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-administracion-de-proyectos-6",
                  "num": 6,
                  "title": "Ejecución del proyecto",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Proceso de ejecución"
                    },
                    {
                      "num": "6.2",
                      "text": "Problemas típicos"
                    },
                    {
                      "num": "6.3",
                      "text": "Pasos para la comunicación efectiva"
                    },
                    {
                      "num": "6.4",
                      "text": "Guías para la administración de los miembros del equipo"
                    },
                    {
                      "num": "6.5",
                      "text": "Administración de conflictos"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-administracion-de-proyectos-7",
                  "num": 7,
                  "title": "Control de proyectos",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Proceso de control"
                    },
                    {
                      "num": "7.2",
                      "text": "Líneas base"
                    },
                    {
                      "num": "7.3",
                      "text": "Administración de cambios al proyecto"
                    },
                    {
                      "num": "7.4",
                      "text": "Administración de la configuración de software"
                    },
                    {
                      "num": "7.5",
                      "text": "Establecimiento de métricas"
                    },
                    {
                      "num": "7.6",
                      "text": "Reporte de avance de proyecto"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-administracion-de-proyectos-8",
                  "num": 8,
                  "title": "Cierre de proyectos",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "8.1",
                      "text": "Proceso de cierre"
                    },
                    {
                      "num": "8.2",
                      "text": "Problemas del cierre de proyecto"
                    },
                    {
                      "num": "8.3",
                      "text": "Conducción de evaluaciones finales"
                    },
                    {
                      "num": "8.4",
                      "text": "Lecciones aprendidas"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "PMI Standards Committee, A guide to the Project Management Body of Knowledge (PMBOK) , Project Management Institute, 2004.",
                "Bennatan, E.M., On time, within budget , John Wiley & Sons, Inc., New York, 1995.",
                "DeMarco Tom, Controlling Software Projects: Management, measurement and estimation , Yourdon Press, New York, 1982."
              ],
              "bibliografiaComplementariaRaw": [
                "Timothy R. Lister, Peopleware: Productive Projects and teams, 2d ed , Dorset House Publishing Co., New York, 1985.",
                "Dyer, W. G, Team Building: Issues and alternatives , Addison Wesley Publishing, 1987.",
                "Brooks, Frederick P., The Mythical Man Month: Essays on Software Engineering Reading , Addison-Wesley Publishing, , 1975."
              ],
              "sourcePages": [
                68,
                70
              ],
              "anomalies": [
                "unidad-1-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b194",
                "b195",
                "b196"
              ],
              "bibliografiaComplementariaRefs": [
                "b197",
                "b198",
                "b199"
              ]
            },
            {
              "id": "prog-arquitectura-y-diseno-de-software",
              "slug": "arquitectura-y-diseno-de-software",
              "name": "ARQUITECTURA Y DISEÑO DE SOFTWARE",
              "nameRaw": "ARQUITECTURA Y DISEÑO DE SOFTWARE",
              "sectionId": "optativas",
              "campoId": "isbd",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Ingeniería de Software y Bases de Datos"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno será capaz de presentar una visión amplia, completa y humana del software, como un producto tanto del conocimiento como de la intuición del diseñador de software. El alumno aplicará diferentes conceptos útiles de la Arquitectura y el Diseño de Software. La Arquitectura de Software es una disciplina emergente del tópico general de diseño de software, relacionada con la representación y composición de sistemas de software. En este contexto, el diseño de software se propone como una actividad conciliatoria entre los requerimientos del problema, en términos de una función, y la factibilidad de una solución en términos de un sistema de software.",
              "objetivosEspecificos": [
                "Presentar los, conceptos y terminología básica de la arquitectura y diseño de software",
                "Presentar una definición pragmática de la Arquitectura de Software como un área de estudio del diseño, la teoría y tecnología para el desarrollo de software.",
                "Profundizar dentro de la Arquitectura de Software en el Diseño de Software, como elemento unificador de los conceptos en Teoría y Tecnología de Software. Desarrollar el diseño como una actividad que combina la racionalidad con la intuición. Presentación y desarrollo de los Patrones de Software como elementos básicos de Diseño de Software.",
                "Presentar los tipos básicos de modelos para el diseño y la representación de sistemas en general, y aplicados a los sistemas de software en particular.",
                "Analizar el concepto de atributos de calidad de software, como una parte importante a tomarse en cuenta durante el diseño e implementación de software.",
                "Aplicar el Diseño de Software y la Arquitectura de Software dentro de un modelo del marco de desarrollo y producción de software."
              ],
              "units": [
                {
                  "id": "u-arquitectura-y-diseno-de-software-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Definiciones prácticas de Software, Arquitectura y Diseño."
                    },
                    {
                      "num": "1.2",
                      "text": "Relación entre Arquitectura y Diseño."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-arquitectura-y-diseno-de-software-2",
                  "num": 2,
                  "title": "Arquitectura de Software",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Diseño de Software."
                    },
                    {
                      "num": "2.2",
                      "text": "Tecnología de Software."
                    },
                    {
                      "num": "2.3",
                      "text": "Teoría de Software"
                    },
                    {
                      "num": "2.4",
                      "text": "Actividades de un arquitecto de software."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-arquitectura-y-diseno-de-software-3",
                  "num": 3,
                  "title": "Diseño de Software",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Conceptos básicos de diseño."
                    },
                    {
                      "num": "3.1.1",
                      "text": "Alcance"
                    },
                    {
                      "num": "3.1.2",
                      "text": "Agregación"
                    },
                    {
                      "num": "3.1.3",
                      "text": "Partición"
                    },
                    {
                      "num": "3.1.4",
                      "text": "Certificación"
                    },
                    {
                      "num": "3.2",
                      "text": "Una Metodología Arquitectónica para el"
                    },
                    {
                      "num": "3.3",
                      "text": "Progresión."
                    },
                    {
                      "num": "3.4",
                      "text": "Heurísticas de Diseño."
                    },
                    {
                      "num": "3.5",
                      "text": "Patrones de Software."
                    },
                    {
                      "num": "3.6",
                      "text": "Lenguajes de Descripción de Arquitecturas."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-arquitectura-y-diseno-de-software-4",
                  "num": 4,
                  "title": "Modelos de Representación",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Modelos de objetivo."
                    },
                    {
                      "num": "4.2",
                      "text": "Modelos de forma."
                    },
                    {
                      "num": "4.3",
                      "text": "Modelos de función."
                    },
                    {
                      "num": "4.4",
                      "text": "Modelos de desempeño."
                    },
                    {
                      "num": "4.5",
                      "text": "Modelos de datos."
                    },
                    {
                      "num": "4.6",
                      "text": "Modelos administrativos."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-arquitectura-y-diseno-de-software-5",
                  "num": 5,
                  "title": "Atributos de Calidad del Software",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Concepto de Calidad de Software."
                    },
                    {
                      "num": "5.2",
                      "text": "Tiempo de vida vs tiempo de ejecución."
                    },
                    {
                      "num": "5.3",
                      "text": "Atributos funcionales y no funcionales de Software."
                    },
                    {
                      "num": "5.4",
                      "text": "Evaluación de Atributos."
                    },
                    {
                      "num": "5.5",
                      "text": "Principios Básicos y Tareas Esenciales. el ciclo de produccion en"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-arquitectura-y-diseno-de-software-6",
                  "num": 6,
                  "title": "El Ciclo de Producción en Arquitectura de Software",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Interesados en la Producción de Software."
                    },
                    {
                      "num": "6.2",
                      "text": "El Ciclo de Producción."
                    },
                    {
                      "num": "6.3",
                      "text": "Desarrollo de Software basado en Arquitectura."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Rechtin, E. and Maier M., The Art of Systems Architecting , CRC Press, 1997.",
                "Stephen T. Albin, The Art of Software Architecture: Design Methods and Techniques , Wiley, 2003.",
                "Buschmann, F., Meunier, R., Rohnert, H., Sommerlan, Pattern-Oriented Software Architecture. A System of Patterns , John Wiley & Sons, Ltd. Chichester, United Kingdom, 1996.",
                "Bennett, D., Designing Hard Software. The Essential Tasks , Manning Publication Co., 1997."
              ],
              "bibliografiaComplementariaRaw": [
                "Bass, L., Clements, P., and Kazman, R., Software Architecture in Practice , Addison-Wesley,1998.",
                "Gamma, E., Helm, R., Johnson, R., and Vlissides, J., Design Patterns: Elements of Reusable Object-Oriented Systems , Addison-Wesley, 1994.",
                "Salt, J.E and Rothery, R. y , et_al., Design for Electrical and Computer Engineers , John Wiley and Sons, Inc., , 2002.",
                "T. Winograd (editor), Bringing Design to Software , Addison Wesley, 1996."
              ],
              "sourcePages": [
                71,
                73
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b200",
                "b201",
                "b202",
                "b203"
              ],
              "bibliografiaComplementariaRefs": [
                "b204",
                "b205",
                "b206",
                "b207"
              ]
            },
            {
              "id": "prog-bases-de-datos-i",
              "slug": "bases-de-datos-i",
              "name": "BASES DE DATOS I",
              "nameRaw": "BASES DE DATOS I",
              "sectionId": "optativas",
              "campoId": "isbd",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Ingeniería de Software y Bases de Datos"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno será capaz de construir y explotar de manera eficiente bases de datos. Adicionalmente, tendrá experiencia práctica en la creación de una BD utilizando el lenguaje para definición y consulta de datos SQL y su enlace desde Java vía JDBC.",
              "objetivosEspecificos": [
                "Dominar los conceptos básicos de las bases de datos.",
                "Dominar los modelos lógicos basados en objetos.",
                "Dominar el modelo relacional.",
                "Dominar SQL.",
                "Dominar el concepto de integridad.",
                "Dominar el diseño de bases de datos.",
                "Dominar algunos temas selectos de Bases de Datos."
              ],
              "units": [
                {
                  "id": "u-bases-de-datos-i-1",
                  "num": 1,
                  "title": "Conceptos básicos de las bases de datos",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Bases de datos y Sistemas manejadores de bases de datos"
                    },
                    {
                      "num": "1.2",
                      "text": "Arquitectura de tres niveles (físico, conceptual y externo)"
                    },
                    {
                      "num": "1.3",
                      "text": "Usuarios"
                    },
                    {
                      "num": "1.4",
                      "text": "Modelos"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-i-2",
                  "num": 2,
                  "title": "Modelos lógicos basados en objetos",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Modelo Entidad Relación"
                    },
                    {
                      "num": "2.2",
                      "text": "Diagrama de Clases (UML)"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-i-3",
                  "num": 3,
                  "title": "Modelo relacional",
                  "hoursT": 9,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Estructura"
                    },
                    {
                      "num": "3.2",
                      "text": "Algebra relacional"
                    },
                    {
                      "num": "3.3",
                      "text": "Cálculo relacional"
                    },
                    {
                      "num": "3.4",
                      "text": "Sistemas relacionales"
                    },
                    {
                      "num": "3.5",
                      "text": "Reglas de Codd"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-i-4",
                  "num": 4,
                  "title": "SQL",
                  "hoursT": 9,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Estructura"
                    },
                    {
                      "num": "4.2",
                      "text": "Operadores"
                    },
                    {
                      "num": "4.3",
                      "text": "Optimización"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-i-5",
                  "num": 5,
                  "title": "Integridad",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Integridad de Entidad"
                    },
                    {
                      "num": "5.2",
                      "text": "Integridad de Dominio"
                    },
                    {
                      "num": "5.3",
                      "text": "Integridad de Referencial"
                    },
                    {
                      "num": "5.3",
                      "text": "Integridad del Usuario"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-i-6",
                  "num": 6,
                  "title": "Diseño de bases de datos",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Dependencias Funcionales"
                    },
                    {
                      "num": "6.2",
                      "text": "Normalización"
                    },
                    {
                      "num": "6.3",
                      "text": "Formas normales"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-i-7",
                  "num": 7,
                  "title": "Temas selectos",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "BD orientados a objetos, BD temporales, BD activas, BD y XML,"
                    },
                    {
                      "num": "7.2",
                      "text": "Bases de datos multimedia, Bases de datos semiestructurados,"
                    },
                    {
                      "num": "7.3",
                      "text": "Bases de datos personales y móviles, Almacenes de datos, Minería de datos,"
                    },
                    {
                      "num": "7.4",
                      "text": "BD distribuidas, BD geográficas"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Date, C. J., An Introduction to Database Systems 8th. Edition , Addison-Wesley, USA, 2004.",
                "García Molina Hector, Ullman D. Jeffrey, Widom, Database Systems; The Complete Book 1st. Edition , Prentice Hall, ,2001.",
                "Silberschatz, Abraham; Henry F. Korth y S. Suda, Database System Concepts 5th edition, McGraw Hill, 2006.",
                "Elmasri R. y Navathe S. B., Fundamentals of Database Systems 4rd. Edition , Addison/Wesley, Redwood City, California, 2003."
              ],
              "bibliografiaComplementariaRaw": [
                "Dell, D. M., Distributed Database Systems , Addison-Wesley, USA, 1992.",
                "Zargham, Mehdi R., Computer Architecture: Single and Parallel Systems , Prentice Hall, USA, 1995."
              ],
              "sourcePages": [
                74,
                76
              ],
              "anomalies": [
                "subtema-duplicado-en-u5:5.3"
              ],
              "bibliografiaBasicaRefs": [
                "b208",
                "b209",
                "b210",
                "b211"
              ],
              "bibliografiaComplementariaRefs": [
                "b212",
                "b213"
              ]
            },
            {
              "id": "prog-bases-de-datos-ii",
              "slug": "bases-de-datos-ii",
              "name": "BASES DE DATOS II",
              "nameRaw": "BASES DE DATOS II",
              "sectionId": "optativas",
              "campoId": "isbd",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Ingeniería de Software y Bases de Datos"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno conocerá los sistemas manejadores de bases de datos actuales, y de realizar las tareas que desarrollan tales sistemas como: Manejo de transacciones, optimización, concurrencia, recuperación, manejo de grandes volúmenes de información, actualización de los datos en archivos, despliegue de información. El estudio de los elementos y tareas mencionadas se realizará con sistemas manejadores de bases de datos concretos.",
              "objetivosEspecificos": [
                "Describir el hardware en una base de datos",
                "Manejar los sistemas de archivos",
                "Realizar el proceso de consultas",
                "Realizar transacciones",
                "Describir temas de concurrencia",
                "Programar sistemas de recuperación",
                "Analizar las arquitecturas de los sistemas de bases de datos",
                "Implementar bases de datos paralelas y distribuídas"
              ],
              "units": [
                {
                  "id": "u-bases-de-datos-ii-1",
                  "num": 1,
                  "title": "El hardware en una base de datos.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "La jerarquía de memoria."
                    },
                    {
                      "num": "1.2",
                      "text": "Los discos duros."
                    },
                    {
                      "num": "1.3",
                      "text": "Los niveles RAID."
                    },
                    {
                      "num": "1.4",
                      "text": "Representación de los datos."
                    },
                    {
                      "num": "1.5",
                      "text": "Elementos de datos y campos."
                    },
                    {
                      "num": "1.6",
                      "text": "Registros."
                    },
                    {
                      "num": "1.7",
                      "text": "Representación de direcciones de bloques y registros."
                    },
                    {
                      "num": "1.8",
                      "text": "Registros y datos de tamaño variable."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-ii-2",
                  "num": 2,
                  "title": "Los sistemas de archivos.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "El sistema de archivos secuencial indexado."
                    },
                    {
                      "num": "2.2",
                      "text": "El sistema de archivos indexado."
                    },
                    {
                      "num": "2.3",
                      "text": "El sistema de archivos de acceso directo (hash)."
                    },
                    {
                      "num": "2.4",
                      "text": "Índices de múltiples dimensiones y de mapas de bits."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-ii-3",
                  "num": 3,
                  "title": "Procesamiento de Consultas.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Etapas."
                    },
                    {
                      "num": "3.1.1",
                      "text": "Introducción a los operadores en los planes de consultas."
                    },
                    {
                      "num": "3.1.2",
                      "text": "Análisis sintáctico (parseo)."
                    },
                    {
                      "num": "3.1.3",
                      "text": "Leyes algebraicas para la improvisación de los planes de ejecución"
                    },
                    {
                      "num": "3.1.4",
                      "text": "Arboles de parseo."
                    },
                    {
                      "num": "3.1.5",
                      "text": "Estimación de costos."
                    },
                    {
                      "num": "3.1.6",
                      "text": "Selección basada en el costo."
                    },
                    {
                      "num": "3.1.7",
                      "text": "El orden de las reuniones (joins)."
                    },
                    {
                      "num": "3.1.8",
                      "text": "Completando el plan de ejecución"
                    },
                    {
                      "num": "3.2",
                      "text": "Estructura."
                    },
                    {
                      "num": "3.3",
                      "text": "La selección"
                    },
                    {
                      "num": "3.4",
                      "text": "La reunión (join)."
                    },
                    {
                      "num": "3.4.1",
                      "text": "Algoritmos de una pasada."
                    },
                    {
                      "num": "3.4.2",
                      "text": "Reuniones con ciclos anidados."
                    },
                    {
                      "num": "3.4.3",
                      "text": "Algoritmos de dos pasadas basados en ordenamiento."
                    },
                    {
                      "num": "3.4.4",
                      "text": "Algoritmos de dos pasadas basados en estructuras Hash."
                    },
                    {
                      "num": "3.4.5",
                      "text": "Algoritmos basados en Índices."
                    },
                    {
                      "num": "3.4.6",
                      "text": "Algoritmos que utilizan más de dos pasadas."
                    },
                    {
                      "num": "3.5",
                      "text": "Evaluación de expresiones (Materialización y pipeline)."
                    },
                    {
                      "num": "3.6",
                      "text": "Transformación y evaluación de expresiones."
                    },
                    {
                      "num": "3.7",
                      "text": "Optimizaciones."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-ii-4",
                  "num": 4,
                  "title": "Transacciones",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Concepto (ACID)."
                    },
                    {
                      "num": "4.2",
                      "text": "Implementación de ACID."
                    },
                    {
                      "num": "4.3",
                      "text": "Seriabilidad."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-ii-5",
                  "num": 5,
                  "title": "Concurrencia.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Seriabilidad y sus problemas."
                    },
                    {
                      "num": "5.2",
                      "text": "Bloqueos y sus tipos."
                    },
                    {
                      "num": "5.3",
                      "text": "Deadlock: Definición manejo y prevención"
                    },
                    {
                      "num": "5.4",
                      "text": "Calendarización"
                    },
                    {
                      "num": "5.5",
                      "text": "Métodos de control de concurrencia (marcas de tiempo y validación)"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-ii-6",
                  "num": 6,
                  "title": "Sistemas de recuperación",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Tipos de fallas."
                    },
                    {
                      "num": "6.2",
                      "text": "Seriabilidad."
                    },
                    {
                      "num": "6.3",
                      "text": "Recuperación"
                    },
                    {
                      "num": "6.4",
                      "text": "Tipos de almacenamiento."
                    },
                    {
                      "num": "6.5",
                      "text": "Recuperación basada en bitácoras."
                    },
                    {
                      "num": "6.6",
                      "text": "Protección contra fallas en los medios."
                    },
                    {
                      "num": "6.7",
                      "text": "Paginación sombra."
                    },
                    {
                      "num": "6.8",
                      "text": "Recuperación en transacciones concurrentes."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-ii-7",
                  "num": 7,
                  "title": "Arquitecturas de los sistemas de Bases de Datos.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Clasificación"
                    },
                    {
                      "num": "7.2",
                      "text": "Sistemas paralelos."
                    },
                    {
                      "num": "7.3",
                      "text": "Aceleración y escalamiento (speedup, scaleup)."
                    },
                    {
                      "num": "7.4",
                      "text": "Sistemas distribuidos."
                    },
                    {
                      "num": "7.5",
                      "text": "Tipos de redes."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-bases-de-datos-ii-8",
                  "num": 8,
                  "title": "Bases de Datos Paralelas y Distribuidas.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "8.1",
                      "text": "Introducción"
                    },
                    {
                      "num": "8.2",
                      "text": "Paralelismo interconsulta e intraconsulta."
                    },
                    {
                      "num": "8.3",
                      "text": "Paralelismo intraoperacional e interoperacional"
                    },
                    {
                      "num": "8.4",
                      "text": "Almacenamiento distribuido."
                    },
                    {
                      "num": "8.5",
                      "text": "Replicación y fragmentación"
                    },
                    {
                      "num": "8.6",
                      "text": "Procesamiento de consultas distribuidas."
                    },
                    {
                      "num": "8.7",
                      "text": "Modelo de transacciones distribuidas."
                    },
                    {
                      "num": "8.8",
                      "text": "Protocolos de Verificación (commit protocols)."
                    },
                    {
                      "num": "8.9",
                      "text": "El coordinador y su selección"
                    },
                    {
                      "num": "8.10",
                      "text": "Control de concurrencia."
                    },
                    {
                      "num": "8.11",
                      "text": "Manejo de deadlock."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "C.J. Date An Introduction to Database Systems , Addison Wesley, 2003.",
                "R. Elmasri and S.B. Navathe Fundamentals of Database Systems , Addison Wesley, 2006.",
                "A. Silberschatz, H.F. Korth, and S. Sudarshan Database System Concepts, Mcgraw-Hill College, 5th editioN, 2006.",
                "H. Garcia-Molina, J.D. Ullman, and J. Widom Database Systems: The Complete Book , Prentice Hall, 1st edition, 2001."
              ],
              "bibliografiaComplementariaRaw": [
                "Biblioteca Digital ACM e IEEE artículos escogidos de ACM SIGMOD, ACM TODS, ACM TOIS, IEEE TKDE, Decision Support Systems, Information Systems y similares"
              ],
              "sourcePages": [
                77,
                79
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b214",
                "b215",
                "b216",
                "b217"
              ],
              "bibliografiaComplementariaRefs": [
                "b218"
              ]
            },
            {
              "id": "prog-diseno-y-evaluacion-de-interfaces-usuario-i",
              "slug": "diseno-y-evaluacion-de-interfaces-usuario-i",
              "name": "DISEÑO Y EVALUACIÓN DE INTERFACES USUARIO I",
              "nameRaw": "DISEÑO Y EVALUACION DE INTERFACES USUARIO I",
              "sectionId": "optativas",
              "campoId": "isbd",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Ingeniería de Software y Bases de Datos"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno se formará una correcta perspectiva de la importancia de las interfaces usuario, conocerá los métodos y las herramientas existentes para su definición y desarrollo, y será capaz de evaluar su calidad.",
              "objetivosEspecificos": [
                "Analizar los fundamentos teóricos de la interacción humano-computadora, así como los modelos cognoscitivos del usuario que apoyan la generación de interfaces de calidad",
                "Aplicar las técnicas y los modelos que permiten analizar al usuario, su contexto y su tarea, con vistas a determinar sus necesidades y objetivos, así como la manera de documentarlas y utilizarlas en el diseño de un software interactivo.",
                "Aplicar las técnicas y métodos para evaluar la calidad de una interfaz de usuario.",
                "Aplicar los elementos, técnicas y herramientas para especificar y diseñar interfaces de usuario de calidad."
              ],
              "units": [
                {
                  "id": "u-diseno-y-evaluacion-de-interfaces-usuario-i-1",
                  "num": 1,
                  "title": "Principios del diseño de interfaces de usuario",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Elementos de un interfaz de calidad"
                    },
                    {
                      "num": "1.2",
                      "text": "El ciclo de interacción humano – máquina"
                    },
                    {
                      "num": "1.3",
                      "text": "Características del humano como usuario de sistemas interactivos"
                    },
                    {
                      "num": "1.3.1",
                      "text": "Modelo del humano como procesador de información"
                    },
                    {
                      "num": "1.3.2",
                      "text": "Niveles de abstracción en la interacción de un usuario con un sistema"
                    },
                    {
                      "num": "1.3.3",
                      "text": "Organización y estructura visual de la información"
                    },
                    {
                      "num": "1.4",
                      "text": "Principios, guías de estilo, estándares y reglas para el diseño de interfaces-usuario"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-diseno-y-evaluacion-de-interfaces-usuario-i-2",
                  "num": 2,
                  "title": "Análisis del usuario y de su tarea",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Análisis de la tarea del usuario"
                    },
                    {
                      "num": "2.1.1",
                      "text": "Modelos para el análisis de la actividad del usuario"
                    },
                    {
                      "num": "2.1.2",
                      "text": "El modelo jerárquico-temporal para el análisis de las tareas"
                    },
                    {
                      "num": "2.1.2.1",
                      "text": "Operadores principales"
                    },
                    {
                      "num": "2.1.2.2",
                      "text": "Sincronización de tareas"
                    },
                    {
                      "num": "2.1.2.3",
                      "text": "Resolución de conflictos"
                    },
                    {
                      "num": "2.2",
                      "text": "Técnicas de entrevista"
                    },
                    {
                      "num": "2.2.1",
                      "text": "Entrevista estructurada"
                    },
                    {
                      "num": "2.2.2",
                      "text": "Entrevista no-estructurada"
                    },
                    {
                      "num": "2.2.3",
                      "text": "Entrevista semi-estructurada"
                    },
                    {
                      "num": "2.3",
                      "text": "Generación de requerimientos a partir del modelo de la tarea"
                    },
                    {
                      "num": "2.3.1",
                      "text": "A partir de objetos"
                    },
                    {
                      "num": "2.3.2",
                      "text": "A partir de roles"
                    },
                    {
                      "num": "2.3.3",
                      "text": "A partir de actividades"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-diseno-y-evaluacion-de-interfaces-usuario-i-3",
                  "num": 3,
                  "title": "Diseño de interfaces de usuario",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Tipos de diálogo y de interacción"
                    },
                    {
                      "num": "3.2",
                      "text": "Control del diálogo"
                    },
                    {
                      "num": "3.3",
                      "text": "Especificación formal de interfaces"
                    },
                    {
                      "num": "3.4",
                      "text": "La interfaz semántica"
                    },
                    {
                      "num": "3.5",
                      "text": "Herramientas para la generación rápida de prototipos"
                    },
                    {
                      "num": "3.5.1",
                      "text": "En base a eventos"
                    },
                    {
                      "num": "3.5.2",
                      "text": "En base a modelos"
                    },
                    {
                      "num": "3.5.3",
                      "text": "En base a lenguajes"
                    },
                    {
                      "num": "3.6",
                      "text": "Tipos de ayuda para el usuario"
                    },
                    {
                      "num": "3.7",
                      "text": "Nuevas interfaces y paradigmas de interacción"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-diseno-y-evaluacion-de-interfaces-usuario-i-4",
                  "num": 4,
                  "title": "Evaluación de interfaces de usuario",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Evaluación sin usuarios"
                    },
                    {
                      "num": "4.1.1",
                      "text": "Evaluación conforme a documentos"
                    },
                    {
                      "num": "4.1.1.1",
                      "text": "Evaluación conforme a guías"
                    },
                    {
                      "num": "4.1.1.2",
                      "text": "Evaluación conforme a criterios"
                    },
                    {
                      "num": "4.1.1.3",
                      "text": "Evaluación conforme a patrones"
                    },
                    {
                      "num": "4.1.2",
                      "text": "Evaluación conforme a modelos cognitivos"
                    },
                    {
                      "num": "4.1.3",
                      "text": "Evaluación conforme a métodos exploratorios"
                    },
                    {
                      "num": "4.1.4",
                      "text": "Evaluación experta"
                    },
                    {
                      "num": "4.2",
                      "text": "Evaluación con usuarios"
                    },
                    {
                      "num": "4.2.1",
                      "text": "Pruebas en el terreno"
                    },
                    {
                      "num": "4.2.2",
                      "text": "Pruebas en medio controlado"
                    },
                    {
                      "num": "4.2.3",
                      "text": "Preparación de la sesión"
                    },
                    {
                      "num": "4.2.4",
                      "text": "Definición y selección de usuarios tipo"
                    },
                    {
                      "num": "4.2.5",
                      "text": "Elaboración del protocolo"
                    },
                    {
                      "num": "4.2.6",
                      "text": "Elaboración de los instrumentos de prueba"
                    },
                    {
                      "num": "4.2.7",
                      "text": "Análisis cuantitativo y cualitativo de la prueba"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Cooper, A., Reimann, R., Cronin, D., About face 3: The Essentials of Interaction Design , Wiley Publishing, Inc., Indianapolis, Indiana, 2007.",
                "Hackos, J.T., Redish J.C., User and Task Analysis for Interface Design , John Willey & Sons, Canada, 1998.",
                "Moggridge, B., Designing Interactions , MIT Press, Cambridge Massachusetts, 2006.",
                "Nielsen, J., Mack, R.L., Usability inspections methods , John Willey & Sons, New York, 1994.",
                "Shneiderman, B., Designing the User Interface: Strategies for Effective Human-Computer Interaction (4th Edition) , Addison Wesley Longman, Inc, Mexico City, 2004."
              ],
              "bibliografiaComplementariaRaw": [],
              "sourcePages": [
                80,
                81
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b219",
                "b220",
                "b221",
                "b222",
                "b223"
              ],
              "bibliografiaComplementariaRefs": []
            },
            {
              "id": "prog-ingenieria-de-software-orientada-a-objetos",
              "slug": "ingenieria-de-software-orientada-a-objetos",
              "name": "INGENIERÍA DE SOFTWARE ORIENTADA A OBJETOS",
              "nameRaw": "INGENIERÍA DE SOFTWARE ORIENTADA A OBJETOS",
              "sectionId": "optativas",
              "campoId": "isbd",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Ingeniería de Software y Bases de Datos"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al término del curso el alumno será capaz de: 1. Aplicar el conocimiento adquirido en los cursos de la Tecnología Orientada a Objetos y de Ingeniería de Software en un proyecto real. Se trata de recrear el ambiente de una empresa de desarrollo de software, con su organización y responsabilidades, dentro de un ambiente académico. De esta manera el alumno ejercitará los conocimientos adquiridos en cursos anteriores para aprender a trabajar en equipo y generar productos útiles para un cliente real en tiempo restringido. 2. Practicar Administración de Proyectos Específicos y Desarrollo y Mantenimiento de Software de MoProSoft aplicándolo al desarrollo del producto de software del curso. Practicarán elementos de Team Software Process (TSP) y el Proceso Unificado (PU) como técnicas específicas para MoProSoft.",
              "objetivosEspecificos": [
                "Dominar las caractéristicas del modelo de procesos MoProSoft",
                "Realizar un proyecto en equipo (Team Software Proces y Personal Software Process) 81",
                "Administrar un proyecto del curso ( planificaci ón, seguimiento y cierre).",
                "Dominar la captura de requerimientos.",
                "Dominar el análisis y diseño.",
                "Dominar la construcción, integración y pruebas.",
                "Identificar las herramientas para el desarrollo de software."
              ],
              "units": [
                {
                  "id": "u-ingenieria-de-software-orientada-a-objetos-1",
                  "num": 1,
                  "title": "Revisión del modelo de procesos MoProSoft",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Estructura del Modelo"
                    },
                    {
                      "num": "1.2",
                      "text": "Administración de Proyectos Específicos"
                    },
                    {
                      "num": "1.3",
                      "text": "Desarrollo y Mantenimiento de Software"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-ingenieria-de-software-orientada-a-objetos-2",
                  "num": 2,
                  "title": "Trabajo en equipo (Team Software Process y Personal Software Process)",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Organización del grupo de trabajo y métricas individuales"
                    },
                    {
                      "num": "2.2",
                      "text": "Roles y responsabilidades"
                    },
                    {
                      "num": "2.3",
                      "text": "Creación de equipos y asignación de roles Administración del proyecto del curso"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-ingenieria-de-software-orientada-a-objetos-3",
                  "num": 3,
                  "title": "Administración del proyecto (planificación, seguimiento y cierre)",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Administración del proyecto (planificación , seguimiento y cierre)"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-ingenieria-de-software-orientada-a-objetos-4",
                  "num": 4,
                  "title": "Captura de Requerimientos",
                  "hoursT": 9,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Documentación de requerimientos funcionales y no funcionales"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-ingenieria-de-software-orientada-a-objetos-5",
                  "num": 5,
                  "title": "Análisis y Diseño",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Análisis y Diseño"
                    },
                    {
                      "num": "5.2",
                      "text": "Análisis de requerimientos"
                    },
                    {
                      "num": "5.3",
                      "text": "Diseño arquitectónico y detallado"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-ingenieria-de-software-orientada-a-objetos-6",
                  "num": 6,
                  "title": "Construcción, integración y pruebas",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-ingenieria-de-software-orientada-a-objetos-7",
                  "num": 7,
                  "title": "Herramientas para el desarrollo de software",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Identificación y uso de herramientas"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "82 Humphrey, Watts S y y Otros, Introduction to the team software process(sm , Addison - Wesley, Massachusetts, 2000.",
                "Watts S Humphrey y y Otros, TSP--leading a development team , Addison-Wesley, Upper Saddle River, NJ , 2006 .",
                "Ivar Jacobson, Grady Booch, James Rumbaugh, The Unified software development process , Addison-Wesley,Mass, 1999.",
                "Ivar Jacobson, Pan-Wei Ng, Aspect-oriented software development with use cases [recurso electrónico] , Addison-Wesley, Boston, 2004.",
                "MoProSoft 1.3 por niveles de capacidad de procesos software.net.mx , , 2005 ."
              ],
              "bibliografiaComplementariaRaw": [
                "Mullet, K., Sano D., Designing Visual Interfaces: communication oriented techniques , Sun Microsystems, 1995.",
                "Nielsen, J., Jakob Nielsen’s Web Site , http://www.useit.com/, 2008.",
                "Microsoft, Usability Research , http://www.microsoft.com/usability/default.mspx, 2008."
              ],
              "sourcePages": [
                82,
                84
              ],
              "anomalies": [
                "unidad-6-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b224",
                "b225",
                "b226",
                "b227",
                "b228"
              ],
              "bibliografiaComplementariaRefs": [
                "b229",
                "b230",
                "b231"
              ]
            },
            {
              "id": "prog-normatividad-y-buenas-practicas",
              "slug": "normatividad-y-buenas-practicas",
              "name": "NORMATIVIDAD Y BUENAS PRÁCTICAS",
              "nameRaw": "NORMATIVIDAD Y BUENAS PRÁCTICAS",
              "sectionId": "optativas",
              "campoId": "isbd",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno será capaz de llevar a cabo desarrollos tecnológicos en seguridad y para podrá implementar sistemas que manejen información, de forma segura.",
              "objetivosEspecificos": [
                "Dar el primer paso necesario para diseñar e implantar sistemas de seguridad informatica",
                "Definir el concepto de politica de seguridad y analizar algunos ejemplos",
                "Manejar herramientas y ejemplos practicos de diseño de politicas de seguridad",
                "Realizar un esquema de clasificacion de politicas de seguridad Realizar una guia para la elaboración de procedimientos de seguridad",
                "Establecer las bases del principal metodo de toma de decisiones en seguridad informatica",
                "Analizar las normas que se han desarrollado historicamente para mejorar la seguridad informatica",
                "Aplicar la norma actual para la descripción de requerimientos y productos de seguridad",
                "Analizar el estandar sobre politicas de seguridad"
              ],
              "units": [
                {
                  "id": "u-normatividad-y-buenas-practicas-1",
                  "num": 1,
                  "title": "Misión de Seguridad",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Estrategia de Seguridad."
                    },
                    {
                      "num": "1.2",
                      "text": "Misión, políticas, normas y mecanismos"
                    },
                    {
                      "num": "1.3",
                      "text": "Seguridad informática."
                    },
                    {
                      "num": "1.4",
                      "text": "Guía para establecer una misión"
                    },
                    {
                      "num": "1.5",
                      "text": "Como se redacta una misión"
                    },
                    {
                      "num": "1.6",
                      "text": "Dificultad practica"
                    },
                    {
                      "num": "1.7",
                      "text": "El Método Delphi"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-normatividad-y-buenas-practicas-2",
                  "num": 2,
                  "title": "Políticas de Seguridad",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Estudio inicial"
                    },
                    {
                      "num": "2.2",
                      "text": "Entorno"
                    },
                    {
                      "num": "2.3",
                      "text": "Criterios de la OCDE"
                    },
                    {
                      "num": "2.4",
                      "text": "Posturas adoptadas."
                    },
                    {
                      "num": "2.5",
                      "text": "Políticas para diferentes tipos de organizaciones"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-normatividad-y-buenas-practicas-3",
                  "num": 3,
                  "title": "Proceso de diseño",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Política de seguridad."
                    },
                    {
                      "num": "3.2",
                      "text": "Clasificación"
                    },
                    {
                      "num": "3.3",
                      "text": "Herramientas"
                    },
                    {
                      "num": "3.4",
                      "text": "Participantes y responsabilidades"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-normatividad-y-buenas-practicas-4",
                  "num": 4,
                  "title": "Algunas políticas necesarias",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Políticas sobre programas."
                    },
                    {
                      "num": "4.2",
                      "text": "Políticas sobre Temas Específicos"
                    },
                    {
                      "num": "4.3",
                      "text": "Políticas sobre Sistemas Específicos"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-normatividad-y-buenas-practicas-5",
                  "num": 5,
                  "title": "Procedimientos",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Selección de objetivos"
                    },
                    {
                      "num": "5.2",
                      "text": "Bases de los procedimientos de seguridad"
                    },
                    {
                      "num": "5.3",
                      "text": "Lista de procedimientos de seguridad"
                    },
                    {
                      "num": "5.4",
                      "text": "Capacitación en Seguridad"
                    },
                    {
                      "num": "5.5",
                      "text": "Cursos"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-normatividad-y-buenas-practicas-6",
                  "num": 6,
                  "title": "Análisis de Riesgos",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Identificación de los activos"
                    },
                    {
                      "num": "6.2",
                      "text": "Valoración de los activos físicos"
                    },
                    {
                      "num": "6.3",
                      "text": "Métodos para valorar la información"
                    },
                    {
                      "num": "6.4",
                      "text": "Identificación de riesgos"
                    },
                    {
                      "num": "6.5",
                      "text": "Estimación de la probabilidad de ocurrencia de un evento"
                    },
                    {
                      "num": "6.6",
                      "text": "Repaso de Teoria de Probabilidad"
                    },
                    {
                      "num": "6.7",
                      "text": "Análisis de riesgos cualitativo"
                    },
                    {
                      "num": "6.8",
                      "text": "Extrapolación"
                    },
                    {
                      "num": "6.9",
                      "text": "Estimación de tres puntos"
                    },
                    {
                      "num": "6.10",
                      "text": "Estimación de dos puntos"
                    },
                    {
                      "num": "6.11",
                      "text": "Estimación de un punto"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-normatividad-y-buenas-practicas-7",
                  "num": 7,
                  "title": "Normatividad.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Introducción."
                    },
                    {
                      "num": "7.2",
                      "text": "Estándares y guías."
                    },
                    {
                      "num": "7.3",
                      "text": "Clasificación según el Libro Naranja."
                    },
                    {
                      "num": "7.3.1",
                      "text": "Políticas y Etiquetas."
                    },
                    {
                      "num": "7.3.2",
                      "text": "Responsabilización."
                    },
                    {
                      "num": "7.3.3",
                      "text": "Garantías."
                    },
                    {
                      "num": "7.3.4",
                      "text": "Documentación."
                    },
                    {
                      "num": "7.3.5",
                      "text": "Niveles."
                    },
                    {
                      "num": "7.3.6",
                      "text": "Funcionamiento."
                    },
                    {
                      "num": "7.4",
                      "text": "ITSEC (Information Technology Security Evaluation Criteria)."
                    },
                    {
                      "num": "7.4.1",
                      "text": "Niveles"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-normatividad-y-buenas-practicas-8",
                  "num": 8,
                  "title": "Criterios normativos modernos (Criterios Comunes)",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "8.1",
                      "text": "Criterios de seguridad."
                    },
                    {
                      "num": "8.2",
                      "text": "Modelo General."
                    },
                    {
                      "num": "8.3",
                      "text": "Requerimientos de seguridad funcional."
                    },
                    {
                      "num": "8.4",
                      "text": "Requerimientos de seguridad confiable."
                    },
                    {
                      "num": "8.5",
                      "text": "El Objetivo de la Evaluacion"
                    },
                    {
                      "num": "8.6",
                      "text": "Perfiles de Proteccion"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-normatividad-y-buenas-practicas-9",
                  "num": 9,
                  "title": "Normatividad Sobre Politicas De Seguridad Informática.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "9.1",
                      "text": "Principios Generales"
                    },
                    {
                      "num": "9.2",
                      "text": "Estandar ISO17799"
                    },
                    {
                      "num": "9.2.1",
                      "text": "Planeación de la Continuidad de Actividades"
                    },
                    {
                      "num": "9.2.2",
                      "text": "Sistemas de Control de Acceso"
                    },
                    {
                      "num": "9.2.3",
                      "text": "Desarrollo y Mantenimiento de Sistemas"
                    },
                    {
                      "num": "9.2.4",
                      "text": "Seguridad Física y Ambiental"
                    },
                    {
                      "num": "9.2.5",
                      "text": "Cumplimiento"
                    },
                    {
                      "num": "9.2.6",
                      "text": "Seguridad del Personal"
                    },
                    {
                      "num": "9.2.7",
                      "text": "Seguridad de la Organización"
                    },
                    {
                      "num": "9.2.8",
                      "text": "Administración de las Operaciones y del equipo de Cómputo"
                    },
                    {
                      "num": "9.2.9",
                      "text": "Clasificación y Control de Activos"
                    },
                    {
                      "num": "9.2.10",
                      "text": "Políticas de Seguridad."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Gasser Morrie, Building a Secure Computer System , Van Nostrand Reinhold, New York, 1998.",
                "Murray Turoff y Harold A. Linstone1, The Delphi Method: Techniques and Applications , Portland State University and New Jersey Institute of Technology , New Jersey, 2002.",
                "http://csrc.nist.gov/publications/nistpubs/",
                "SP800-18 Guide for Developing Security Plans for Information Technology Systems, 1998.",
                "SP800-14 Generally Accepted Principles and Practices for Securing Information Technology Systems, 1996.",
                "Serie Arcoiris http://www.radium.ncsc.mil/tpep/library/rainbow/",
                "Criterios comunes www.commoncriteria.org",
                "ISO 17799 www.iso-17799.com/buy17799.htm"
              ],
              "bibliografiaComplementariaRaw": [
                "Summers, Rita C., Secure computing: threats and safeguards , McGraw-Hill, New York, 1997.",
                "Stallings, William, Network and internetwork security: Principles and practice, Prentice Hall, New York, 1995.",
                "Bishop, Matt, Introduction to computer security. Introduction to computer security. Boston, 2005."
              ],
              "sourcePages": [
                85,
                87
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b232",
                "b233",
                "b234",
                "b235",
                "b236",
                "b237",
                "b238",
                "b239"
              ],
              "bibliografiaComplementariaRefs": [
                "b240",
                "b241",
                "b242"
              ]
            },
            {
              "id": "prog-programacion-concurrente",
              "slug": "programacion-concurrente",
              "name": "PROGRAMACIÓN CONCURRENTE",
              "nameRaw": "PROGRAMACI Ó N CONCURRENTE",
              "sectionId": "optativas",
              "campoId": "isbd",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno describirá y analizará los principios y técnicas de programación paralela, para programar estructuras de datos concurrentes, eficientes y confiables, que permiten construir software para sistemas multiprocesadores.",
              "objetivosEspecificos": [],
              "units": [
                {
                  "id": "u-programacion-concurrente-1",
                  "num": 1,
                  "title": "Introducción.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-concurrente-2",
                  "num": 2,
                  "title": "Exclusión mutua.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Soluciones para 2 hilos"
                    },
                    {
                      "num": "2.2",
                      "text": "Algoritmo de la Lamport"
                    },
                    {
                      "num": "2.3",
                      "text": "Sellos de tiempo"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-concurrente-3",
                  "num": 3,
                  "title": "Objetos concurrentes",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.3",
                      "text": "Definiciones de consistencia (secuencial, linearizabilidad), 3.4.Definiciones de progreso,"
                    },
                    {
                      "num": "3.5",
                      "text": "El modelo de memoria de Java"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-concurrente-4",
                  "num": 4,
                  "title": "Fundamentos de memoria compartida",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.2",
                      "text": "Instantáneas atómicas. El poder relativo de operaciones primitivas de sincronización. 5.1.Números de consenso, 5.2.Registros atómicos, 5.3.Protocolos de consenso, 5.4.Operaciones lee-modifica-escribe"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-concurrente-5",
                  "num": 5,
                  "title": "El poder relativo de operaciones primitivas de sincronización.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-concurrente-6",
                  "num": 6,
                  "title": "La universalidad del consenso",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-concurrente-7",
                  "num": 7,
                  "title": "Candados de spin y contención",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-concurrente-8",
                  "num": 8,
                  "title": "Listas ligadas",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-concurrente-9",
                  "num": 9,
                  "title": "Colas concurrentes y el problema ABA",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-concurrente-10",
                  "num": 10,
                  "title": "Pilas concurrentes y eliminación",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-concurrente-11",
                  "num": 11,
                  "title": "Ordenamiento concurrente y coordinación distribuida",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-concurrente-12",
                  "num": 12,
                  "title": "Memoria transaccional y temas selectos",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Maurice Herlihy y Nir, The Art of Multiprocessor Programming , Morgan Kaufmann, 2008."
              ],
              "bibliografiaComplementariaRaw": [
                "Gadi Taubenfeld, Synchronization Algorithms and Concurrent Programming , Prentice Hall, 2006.",
                "Brian Goetz, Tim Peierls, Joshua Bloch, Joseph Bow, Java Concurrency in Practice , Addison-Wesley Professional, 2006.",
                "John L. Hennessy, David A. Patterson , Computer Architecture, Fourth Edition: A Quantitative Approach (Paperback) , Morgan KaufmannHagit Attiya, Jennifer Welch, Wiley-Interscience , 2004."
              ],
              "sourcePages": [
                88,
                90
              ],
              "anomalies": [
                "unidad-1-sin-subtemas-en-contenido",
                "unidad-5-sin-subtemas-en-contenido",
                "unidad-6-sin-subtemas-en-contenido",
                "unidad-7-sin-subtemas-en-contenido",
                "unidad-8-sin-subtemas-en-contenido",
                "unidad-9-sin-subtemas-en-contenido",
                "unidad-10-sin-subtemas-en-contenido",
                "unidad-11-sin-subtemas-en-contenido",
                "unidad-12-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b243"
              ],
              "bibliografiaComplementariaRefs": [
                "b244",
                "b245",
                "b246"
              ]
            },
            {
              "id": "prog-programacion-de-dispositivos-moviles-en-java",
              "slug": "programacion-de-dispositivos-moviles-en-java",
              "name": "PROGRAMACIÓN DE DISPOSITIVOS MÓVILES EN JAVA",
              "nameRaw": "PROGRAMACIÓN DE DISPOSITIVOS MÓVILES EN JAVA",
              "sectionId": "optativas",
              "campoId": "isbd",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Ingeniería de Software y Bases de Datos"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al finalizar el curso el alumno desarrollará aplicaciones bajo la plataforma JAVA en dispositivos móviles, teléfonos celulares y equipos PDAs (Personal Digital Assistant, palms). La plataforma Java que se estudiará y en la cual se desarrollarán las aplicaciones, será J2ME, Java 2 Plataform Micro Edition de SUN Microsystems. El tipo de aplicaciones que se pretende desarrollar están basadas en el perfil MIDP versión 2.0., el cual es una especificación de Java ampliamente utilizada en los teléfonos celulares y dispositivos móviles para desarrollar aplicaciones (MIDlets). Para desarrollar las aplicaciones y verlas funcionar, se utilizará el ambiente J2ME Wireless Toolkit también de SUN Microsystems, el cual permite crear aplicaciones bajo la configuración MIDP, además de compilar y ejecutar las aplicaciones en un emulador de un dispositivo móvil.",
              "objetivosEspecificos": [
                "Describir los conceptos básicos de programación de dispositivos móviles, configuraciones y perfiles",
                "Programar aplicaciones básicas de Midlets y medio ambiente de desarrollo",
                "Programar gráficos e interfaz de usuario para dispositivos móviles",
                "Almacenar información en dispositivos móviles",
                "Programar y reproducir multimedios en dispositivos móviles",
                "Establecer conexiones remotas en dispositivos móviles",
                "Publicar y comercializar aplicaciones en dispositivos móviles"
              ],
              "units": [
                {
                  "id": "u-programacion-de-dispositivos-moviles-en-java-1",
                  "num": 1,
                  "title": "Introducción.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Dispositivos Móviles."
                    },
                    {
                      "num": "1.2",
                      "text": "Configuraciones y Perfiles."
                    },
                    {
                      "num": "1.3",
                      "text": "Configuraciones y Perfiles."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-de-dispositivos-moviles-en-java-2",
                  "num": 2,
                  "title": "Programación de Dispositivos Móviles.",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "La API de MIDP 2.0."
                    },
                    {
                      "num": "2.2",
                      "text": "EL Ciclo de vida de una aplicación MIDP."
                    },
                    {
                      "num": "2.3",
                      "text": "Compilación y los archivos manifiesto (.jar) y descriptor (.jad)."
                    },
                    {
                      "num": "2.4",
                      "text": "La estructura básica de un MIDlet."
                    },
                    {
                      "num": "2.5",
                      "text": "El Ciclo de vida de un MIDlet."
                    },
                    {
                      "num": "2.6",
                      "text": "El J2ME Wireless Toolkit."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-de-dispositivos-moviles-en-java-3",
                  "num": 3,
                  "title": "MIDlets Gráficos e interfaz de usuario.",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "La API de alto nivel para Interfaz de usuario."
                    },
                    {
                      "num": "3.2",
                      "text": "Programación de formularios. String Item, Image Item, DateField, TextField, Choice Group, Gauge, Alert, List."
                    },
                    {
                      "num": "3.3",
                      "text": "La API de bajo nivel para Interfaz de usuario."
                    },
                    {
                      "num": "3.3.1",
                      "text": "Programación de gráficos."
                    },
                    {
                      "num": "3.3.2",
                      "text": "Programación de Threas y Task-Scheduler."
                    },
                    {
                      "num": "3.3.3",
                      "text": "Programación del teclado."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-de-dispositivos-moviles-en-java-4",
                  "num": 4,
                  "title": "Almacenamiento Persistente de Datos.",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Programación de Record Store."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-de-dispositivos-moviles-en-java-5",
                  "num": 5,
                  "title": "Programación de Medios.",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Reproducción de sonido y video. Mobile Media API (MMAPI)."
                    },
                    {
                      "num": "5.2",
                      "text": "Gráficos y animación en 3 dimensiones. Mobile 3D Graphics API (M3DGAPI)."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-de-dispositivos-moviles-en-java-6",
                  "num": 6,
                  "title": "Conexión a Redes.",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Datagram Connection."
                    },
                    {
                      "num": "6.2",
                      "text": "Socket Connection."
                    },
                    {
                      "num": "6.3",
                      "text": "Stream Connection."
                    },
                    {
                      "num": "6.4",
                      "text": "Http Connection."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-de-dispositivos-moviles-en-java-7",
                  "num": 7,
                  "title": "Publicación y comercialización.",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Proteger el código fuente."
                    },
                    {
                      "num": "7.2",
                      "text": "Comercializar las aplicaciones."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "The Mobile Information Device Profile and MIDlets, Part 1 . Kim Topley . O’Reilly. First Edition March 2002. Series: In a Nutshell . ISBN: 0-596-00253-X. 480 pgs.",
                "Core J2ME Technology and MIDP . John W. Muchow . Sun Microsystems Press & Prentice Hall. December 2001. ISBN: 0- 130669113 .737 pgs.",
                "Enterprise J2ME: Developing Mobile Java Applications . Michael Juntao Yuan . Prentice Hall. Oct. 24th 2003. ISBN: 0131405306. Paperback, 448 pgs.",
                "Wireless Java: Developing with J2ME . Second Edition. Sing Li & Jonathan Knudsen . Apress, Inc. April, 2005. ISBN: 1590594797. Paperback."
              ],
              "bibliografiaComplementariaRaw": [
                "Learning Wireless Java . Qusay Mahmoud . O’Reilly. First Edition January 2002. ISBN: 0-596-00243-2. Paperback, 264 pgs. http://java.sun.com/j2me/ - Página principal de Sun sobre J2ME . http://developers.sun.com/techtopics/mobility/midp/reference/techart/index.html - Artículos sobre J2ME . http://developers.sun.com/techtopics/mobility/midp/samples/ - Códigos J2ME de ejemplo . http://www.developer.com/java/j2me/ - Noticias relativas a J2ME . http://www.midlet-review.com/ - Página sobre juegos para móviles .",
                "91 http://www.palowireless.com/java/tutorials.asp - Tutoriales y artículos sobre J2ME ."
              ],
              "sourcePages": [
                91,
                93
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b247",
                "b248",
                "b249",
                "b250"
              ],
              "bibliografiaComplementariaRefs": [
                "b251",
                "b252"
              ]
            },
            {
              "id": "prog-programacion-orientada-a-objetos-y-metodos-numericos",
              "slug": "programacion-orientada-a-objetos-y-metodos-numericos",
              "name": "PROGRAMACIÓN ORIENTADA A OBJETOS Y MÉTODOS NUMÉRICOS",
              "nameRaw": "PROGRAMACIÓN ORIENTADA A OBJETOS Y MÉTODOS NUMÉRICOS",
              "sectionId": "optativas",
              "campoId": "isbd",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Computación Científica"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al finalizar el curso el alumno será capaz de aplicar conocimientos y habilidades técnicas avanzadas en Programación Orientada a Objetos y Métodos Numéricos.",
              "objetivosEspecificos": [
                "Aplicar los conceptos de simulación numérica y de lenguaje de programación",
                "Aplicar los paradigmas de programación",
                "Aplicar las herramientas básicas de C++",
                "Aplicar los conceptos matemáticos básicos",
                "Utilizar los tipos derivados",
                "Programar métodos de aproximación, raíces e integrales",
                "Utilizar la orientación a objetos y generalidad en C++",
                "Solucionar sistemas lineales",
                "Aplicar la programación genérica en C++",
                "Aplicar los métodos numéricos para ecuaciones diferenciales ordinarias",
                "Aplicar las diferencias finitas para ecuaciones diferenciales parciales."
              ],
              "units": [
                {
                  "id": "u-programacion-orientada-a-objetos-y-metodos-numericos-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Que es una simulación numérica? 1.2.Concepto de lenguaje de programación"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-orientada-a-objetos-y-metodos-numericos-2",
                  "num": 2,
                  "title": "Paradigmas de programación",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-orientada-a-objetos-y-metodos-numericos-3",
                  "num": 3,
                  "title": "Herramientas básicas de C++",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-orientada-a-objetos-y-metodos-numericos-4",
                  "num": 4,
                  "title": "Conceptos matemáticos básicos",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-orientada-a-objetos-y-metodos-numericos-5",
                  "num": 5,
                  "title": "Tipos derivados",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-orientada-a-objetos-y-metodos-numericos-6",
                  "num": 6,
                  "title": "Aproximación, raíces e integrales",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-orientada-a-objetos-y-metodos-numericos-7",
                  "num": 7,
                  "title": "Orientación a Objetos y Generalidad en C++",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-orientada-a-objetos-y-metodos-numericos-8",
                  "num": 8,
                  "title": "Solución de sistemas lineales",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-orientada-a-objetos-y-metodos-numericos-9",
                  "num": 9,
                  "title": "Programación genérica en C++",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-orientada-a-objetos-y-metodos-numericos-10",
                  "num": 10,
                  "title": "Métodos numéricos para ecuaciones diferenciales ordinarias",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-programacion-orientada-a-objetos-y-metodos-numericos-11",
                  "num": 11,
                  "title": "Diferencias finitas para ecuaciones diferenciales parciales.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "C++ and Object-Oriented Numeric Computing for Scientists and Enngieers,Daoqui Yang,Springer-Verlag 2001.",
                "The C++ Programming Language, Bjarne Stroustrup, Adison-Wesley 2000.",
                "Paralllel Scientific Computing in C++ and MPI: A Seamless Approach to Parallel Algorithms and their Implementation,"
              ],
              "bibliografiaComplementariaRaw": [
                "Numerical Analysis, Richard Burden and J. Douglas Faires, International Thomson Publishing 1997.",
                "The Object-Oriented Numerics Page, http://www.oonumerics.org"
              ],
              "sourcePages": [
                94,
                96
              ],
              "anomalies": [
                "unidad-2-sin-subtemas-en-contenido",
                "unidad-3-sin-subtemas-en-contenido",
                "unidad-4-sin-subtemas-en-contenido",
                "unidad-5-sin-subtemas-en-contenido",
                "unidad-6-sin-subtemas-en-contenido",
                "unidad-7-sin-subtemas-en-contenido",
                "unidad-8-sin-subtemas-en-contenido",
                "unidad-9-sin-subtemas-en-contenido",
                "unidad-10-sin-subtemas-en-contenido",
                "unidad-11-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b253",
                "b254",
                "b255"
              ],
              "bibliografiaComplementariaRefs": [
                "b256",
                "b257"
              ]
            },
            {
              "id": "prog-tecnologia-orientada-a-objetos",
              "slug": "tecnologia-orientada-a-objetos",
              "name": "TECNOLOGÍA ORIENTADA A OBJETOS",
              "nameRaw": "TECNOLOGIA ORIENTADA A OBJETOS",
              "sectionId": "optativas",
              "campoId": "isbd",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Ingeniería de Software y Bases de Datos"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al término del curso el alumno dominará el Proceso Unificado para desarrollar un producto de software de forma individual y con prácticas de calidad. Será capaz de presentar los conceptos importantes para el desarrollo de software con la tecnología orientada a objetos, como son: Conceptos del modelado con UML; el uso de patrones y la introducción de prácticas para el desarrollo de software con calidad; conceptos de MDA y SOA.",
              "objetivosEspecificos": [
                "Presentar los antecedentes en los Procesos de desarrollo (ciclos de vida).",
                "Presentar los conceptos teóricos del proceso unificado.",
                "Aplicar el modelado 00 usando UML.",
                "Aplicar el proceso unificado al desarrollo de un sistema real",
                "Presentar los conceptos de los patrones de software",
                "Aplicar la arquitectura dirigida por modelos (MDA).",
                "Aplicar los conceptos de arquitectura orientada a servicios (SOA)."
              ],
              "units": [
                {
                  "id": "u-tecnologia-orientada-a-objetos-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Procesos de desarrollo (ciclos de vida)"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-tecnologia-orientada-a-objetos-2",
                  "num": 2,
                  "title": "El Proceso Unificado",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Historia"
                    },
                    {
                      "num": "2.2",
                      "text": "Filosofía"
                    },
                    {
                      "num": "2.3",
                      "text": "Fases"
                    },
                    {
                      "num": "2.4",
                      "text": "Flujos de trabajo"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-tecnologia-orientada-a-objetos-3",
                  "num": 3,
                  "title": "Modelado orientado a objetos usando UML",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Introducción a UML"
                    },
                    {
                      "num": "3.2",
                      "text": "Modelado de Estructura"
                    },
                    {
                      "num": "3.3",
                      "text": "Bloques de construcción de UML"
                    },
                    {
                      "num": "3.4",
                      "text": "Mecanismos comunes de UML"
                    },
                    {
                      "num": "3.5",
                      "text": "Arquitectura de UML"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-tecnologia-orientada-a-objetos-4",
                  "num": 4,
                  "title": "Aplicación del Proceso Unificado al desarrollo de una aplicación.",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Administración del proyecto"
                    },
                    {
                      "num": "4.2",
                      "text": "Definición de requerimientos"
                    },
                    {
                      "num": "4.3",
                      "text": "Administración de la configuración"
                    },
                    {
                      "num": "4.4",
                      "text": "Análisis"
                    },
                    {
                      "num": "4.5",
                      "text": "Diseño"
                    },
                    {
                      "num": "4.6",
                      "text": "Implementación"
                    },
                    {
                      "num": "4.7",
                      "text": "Pruebas"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-tecnologia-orientada-a-objetos-5",
                  "num": 5,
                  "title": "Conceptos de los Patrones",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Conceptos generales de patrones y clasificación"
                    },
                    {
                      "num": "5.2",
                      "text": "Patrones de Arquitectura"
                    },
                    {
                      "num": "5.3",
                      "text": "Patrones de Diseño"
                    },
                    {
                      "num": "5.4",
                      "text": "Patrones de Prueba"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-tecnologia-orientada-a-objetos-6",
                  "num": 6,
                  "title": "Uso de Arquitectura Dirigida por Modelos (MDA)",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Terminología básica de los MDA"
                    },
                    {
                      "num": "6.2",
                      "text": "Transformaciones de modelos"
                    },
                    {
                      "num": "6.3",
                      "text": "Desarrollo de aplicaciones web con apoyo de ambientes MDA"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-tecnologia-orientada-a-objetos-7",
                  "num": 7,
                  "title": "Conceptos de Arquitectura Orientada a Servicios (SOA)",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Conceptos de Arquitectura Orientada a Servicios (SOA)"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Arlow J., Neustadt I UML2 and the Unified Proces. Second Edition. Practical Object-Oriented analysis and Design , Addison Wesley, 2005.",
                "Binder R. V. Testing Object-Oriented Systems. Models, patterns and tools , Addison Wesley,2000.",
                "Booch G., J. Rumbaugh, I. Jacobson The Unified Modeling Language User Guide , Addison-Wesley1999.Braude Eric J.",
                "Ingeniería de software. Una perspectiva orientada a objetos , Alfaomega,2003.",
                "Buschamann F., et al., A system of Patterns. Patterns-oriented software architecture , John Wiley & Son,1996.",
                "Jacobson I., Booch G., Rumbaugh J. The Unified Software Development Process , Addison Wesley,1999.",
                "Stelting S., Maassen O. Applied Java Patterns , Sun Microsystems Press,2002.",
                "Weitzenfeld A. Ingeniería de software Orientada a Objetos con UML, Java e Internet , Thomson,2005."
              ],
              "bibliografiaComplementariaRaw": [
                "Budd T. Introducción a la Programación orientada a objetos , Addison Wesley Iberoamericana 1994.",
                "Baker P., Ru Dai Z., Grabowski J., Haugen O. Model Driven Testing: Using the UML testing profile , Springer,2007.",
                "Conallen J. Building Web Applications with UML , Addison Wesley,2000.",
                "Eeles P., Houston K., Kozaczynski W. Building J2EE applications with The Rational Unified Process , Addison Wesley, ,2003.",
                "Erl T SOA Principles of Service Design , Prentice Hall, 2007.",
                "Fowler M. y Scott K. UML gota a gota , Addison Wesley.",
                "Hartman A., Kreische D. Model Driven Architecture. Foundations and Applications , Springer, 2005.",
                "Josuttis N.M. SOA in practice: The Art of Distributed Systems Design (Theory and Practice) , O Reilly, 2007.",
                "Kroll P., Philippe Kruchten The Rational Unified Process Made Easy. A practitioner s guide to the RUP , Addison Wesley, 2003.",
                "Kruchten P. The Rational Unified Process. An Introduction. 2nd edition , Addison Wesley,2000.",
                "Larman C Applying UML and Patterns, An Introduction to Object-Oriented Analysis and Design and iterative development , Prentice Hall, 2004.",
                "97 Pastor O. Molina J.C. Model Driven Architecture in Practice: A software production environment base don conceptual modeling , Springer,2008.",
                "Quatrani T. Visual Modeling with Rational Rose and UML , Addison-Wesley, 1998.",
                "Robillard P., Kruchten P., Astous Software Engineering Process with the UPEDU , Addison Wesley, 2003.",
                "Rossi G., Pastor O., Schwabe D., Olsina L. Web Engineering: Modelling and Implementing Web Applications , Springer, 2007.",
                "Rumbaugh J., I. Jacobson, Booch G. The Unified Modeling Language Reference Manual, Addison-Wesley, 1999."
              ],
              "sourcePages": [
                97,
                99
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b258",
                "b259",
                "b260",
                "b261",
                "b262",
                "b263",
                "b264",
                "b265"
              ],
              "bibliografiaComplementariaRefs": [
                "b266",
                "b267",
                "b268",
                "b269",
                "b270",
                "b271",
                "b272",
                "b273",
                "b274",
                "b275",
                "b276",
                "b277",
                "b278",
                "b279",
                "b280",
                "b281"
              ]
            },
            {
              "id": "prog-temas-selectos-de-ingenieria-de-software-y-bases-de-datos",
              "slug": "temas-selectos-de-ingenieria-de-software-y-bases-de-datos",
              "name": "TEMAS SELECTOS DE INGENIERÍA DE SOFTWARE Y BASES DE DATOS",
              "nameRaw": "TEMAS SELECTOS DE INGENIERíA DE SOFTWARE Y BASES DE DATOS",
              "sectionId": "optativas",
              "campoId": "isbd",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Ingeniería de Software y Bases de Datos"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al concluir el curso el alumno será capaz de aplicar las técnicas y conocimientos de un tema especializado y avanzado de la ingeniería de software y las bases de datos.",
              "objetivosEspecificos": [
                "Al concluir un curso de temas selectos el alumno:",
                "Presentará y analizará los fundamentos teóricos del mismo",
                "Aplicara las técnicas de algún tema avanzado y actual de la ingeniería de software y las bases de datos"
              ],
              "units": [
                {
                  "id": "u-temas-selectos-de-ingenieria-de-software-y-bases-de-datos-1",
                  "num": 1,
                  "title": "Fundamentos teóricos",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-temas-selectos-de-ingenieria-de-software-y-bases-de-datos-2",
                  "num": 2,
                  "title": "Métodos y técnicas de aplicación",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [],
              "bibliografiaComplementariaRaw": [],
              "sourcePages": [
                100,
                102
              ],
              "anomalies": [
                "unidad-1-sin-subtemas-en-contenido",
                "unidad-2-sin-subtemas-en-contenido",
                "bibliografia-basica-vacia"
              ],
              "bibliografiaBasicaRefs": [],
              "bibliografiaComplementariaRefs": []
            }
          ]
        },
        {
          "id": "rsc",
          "name": "Redes y seguridad en cómputo",
          "programs": [
            {
              "id": "prog-computo-paralelo-arquitecturas-y-algoritmos",
              "slug": "computo-paralelo-arquitecturas-y-algoritmos",
              "name": "CÓMPUTO PARALELO - ARQUITECTURAS Y ALGORITMOS",
              "nameRaw": "COMPUTO PARALELO - ARQUITECTURAS Y ALGORITMOS",
              "sectionId": "optativas",
              "campoId": "rsc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno dominará los conceptos fundamentales del cómputo paralelo, arquitecturas, así como las estructuras y algoritmos típicos de programación, para conocer los beneficios e impacto de esta tecnología, en el desarrollo de sistemas de alto desempeño, en aplicaciones de tiempo real (procesamiento de señales, imágenes y control, entre otras). Arquitecturas MIMD programadas con lenguajes paralelos serán utilizadas como vehículo para el desarrollo de diversos casos de estudio, asi como el uso de plataformas tipo Clusters usando PVM Y MPI.",
              "objetivosEspecificos": [
                "Presentar los antecedentes del cómputo en paralelo, de arquitectura y algoritmos.",
                "Analizar la clasificación de arquitecturas paralelas",
                "Analizar MIMD y otras arquitecturas",
                "Realizar la programación de procesos paralelos en MIMD",
                "Realizar la programación de procesos paralelos en clusters",
                "Realizar la construcción de algoritmos paralelos",
                "Realizar proyectos de aplicación"
              ],
              "units": [
                {
                  "id": "u-computo-paralelo-arquitecturas-y-algoritmos-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Introducción"
                    },
                    {
                      "num": "1.2",
                      "text": "Necesidad del Cómputo de Alto Desempeño"
                    },
                    {
                      "num": "1.3",
                      "text": "Complejidad Computacional de un Algoritmo"
                    },
                    {
                      "num": "1.4",
                      "text": "Beneficios y Problematica"
                    },
                    {
                      "num": "1.5",
                      "text": "Retos"
                    },
                    {
                      "num": "1.6",
                      "text": "Sistemas en Tiempo Real"
                    },
                    {
                      "num": "1.7",
                      "text": "Métricas de Desempeño"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computo-paralelo-arquitecturas-y-algoritmos-2",
                  "num": 2,
                  "title": "Clasificación de Arquitecturas Paralelas",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Introducción"
                    },
                    {
                      "num": "2.2",
                      "text": "Modelos Computacionales"
                    },
                    {
                      "num": "2.3",
                      "text": "Arquitecturas de Hardware"
                    },
                    {
                      "num": "2.4",
                      "text": "Arquitecturas de Software (SISD, MISD,SIMD,MIMD)"
                    },
                    {
                      "num": "2.5",
                      "text": "Topologías de Inteconexion"
                    },
                    {
                      "num": "2.6",
                      "text": "Comunicacion entre procesadores"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computo-paralelo-arquitecturas-y-algoritmos-3",
                  "num": 3,
                  "title": "MIMD y Otras Arquitecturas",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Arquitecturas"
                    },
                    {
                      "num": "3.2",
                      "text": "Lenguajes de Programación"
                    },
                    {
                      "num": "3.3",
                      "text": "Ambientes e Interfaces"
                    },
                    {
                      "num": "3.4",
                      "text": "Sistemas de desarrollo"
                    },
                    {
                      "num": "3.5",
                      "text": "Paralelismo de Aplicaciones y Threads"
                    },
                    {
                      "num": "3.6",
                      "text": "Clusters"
                    },
                    {
                      "num": "3.7",
                      "text": "PVM Y MPI"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computo-paralelo-arquitecturas-y-algoritmos-4",
                  "num": 4,
                  "title": "Programación de Procesos Paralelos en MIMD",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Metodología"
                    },
                    {
                      "num": "4.2",
                      "text": "Programación en un procesador"
                    },
                    {
                      "num": "4.3",
                      "text": "Programación en múltiples procesadores"
                    },
                    {
                      "num": "4.4",
                      "text": "Configuración de programas"
                    },
                    {
                      "num": "4.5",
                      "text": "Mapeo de procesos en procesadores"
                    },
                    {
                      "num": "4.6",
                      "text": "Casos de estudio"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computo-paralelo-arquitecturas-y-algoritmos-5",
                  "num": 5,
                  "title": "Programación de Procesos Paralelos en Clusters",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Metodología"
                    },
                    {
                      "num": "5.2",
                      "text": "Programación en múltiples procesadores"
                    },
                    {
                      "num": "5.3",
                      "text": "Configuración de programas"
                    },
                    {
                      "num": "5.4",
                      "text": "Mapeo de procesos en procesadores"
                    },
                    {
                      "num": "5.5",
                      "text": "Casos de estudio"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computo-paralelo-arquitecturas-y-algoritmos-6",
                  "num": 6,
                  "title": "Construcción de Algoritmos Paralelos",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Algoritmos pipelined/paralelismo algoritmico"
                    },
                    {
                      "num": "6.2",
                      "text": "Algoritmos particionados/paralelismo geométrico"
                    },
                    {
                      "num": "6.3",
                      "text": "Algoritmos asíncronos/paralelismo relajado"
                    },
                    {
                      "num": "6.4",
                      "text": "Algoritmos farm de procesos"
                    },
                    {
                      "num": "6.5",
                      "text": "Balance de carga estático y dinámico"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-computo-paralelo-arquitecturas-y-algoritmos-7",
                  "num": 7,
                  "title": "Proyectos de aplicación",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Lewis, T.G., Introduction to Parallel Computing, Prentice Hall International Editions, 1992.",
                "Krishnamurthy, E.V., Parallel Processing Principles and Prectice, Addison Wesley, 1989.",
                "Thoeni, U., Programming Real-Time Multicomputers for Signal Processing, Prentice Hall Webber, H.C., Image Processing and Transputers, IOS Press, 1992"
              ],
              "bibliografiaComplementariaRaw": [
                "Pitas, I., Parallel Algorithms for Digital Image Processing, Computer Vision, Wiley,1993 Culler, D., Parallel Computer Architecture, A Hardware/Software Approach, Morgan Kaufmann Publishers. 1999."
              ],
              "sourcePages": [
                103,
                105
              ],
              "anomalies": [
                "unidad-7-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b282",
                "b283",
                "b284"
              ],
              "bibliografiaComplementariaRefs": [
                "b285"
              ]
            },
            {
              "id": "prog-comunicaciones-digitales",
              "slug": "comunicaciones-digitales",
              "name": "COMUNICACIONES DIGITALES",
              "nameRaw": "COMUNICACIONES DIGITALES",
              "sectionId": "optativas",
              "campoId": "rsc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales",
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno conocerá un panorama global de los diferentes pasos de procesamiento que experimenta una señal al propagarse por un enlace de comunicaciones digitales. Conocerá también las técnicas principales de modulación digital y de detección de señales corruptas por ruido.",
              "objetivosEspecificos": [
                "Diseñar un sistema de comunicaciones digitales, los principales bloques constitutivos y sus respectivas funciones.",
                "Aplicar el formalismo de la detección de señales apoyado en la prueba probabilística de hipótesis.",
                "Detectar señales que han sido transmitidas a través de un canal con ruido aditivo Gaussiano, midiendo la probabilidad de error para el caso de señales binaria.",
                "Generalizar el estudio de la detección de señales m-arias que han sido transmitidas a través de un canal con ruido aditivo Gaussiano, midiendo la probabilidad de error.",
                "Describir varios tipos de detección avanzada empezando por la no coherente",
                "Aplicar los métodos de detección estudiados en aplicaciones reales"
              ],
              "units": [
                {
                  "id": "u-comunicaciones-digitales-1",
                  "num": 1,
                  "title": "Esquema de un sistema de comunicaciones digitales",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Formateo"
                    },
                    {
                      "num": "1.1.1",
                      "text": "Conversión A/D"
                    },
                    {
                      "num": "1.1.2",
                      "text": "Fuentes de ruido"
                    },
                    {
                      "num": "1.1.3",
                      "text": "Modulación en banda base"
                    },
                    {
                      "num": "1.2",
                      "text": "Codificación de la fuente"
                    },
                    {
                      "num": "1.2.1",
                      "text": "Cuantificación vectorial"
                    },
                    {
                      "num": "1.2.2",
                      "text": "Codificación por transformación"
                    },
                    {
                      "num": "1.2.3",
                      "text": "Códigos de longitud variable"
                    },
                    {
                      "num": "1.3",
                      "text": "Técnicas criptográficas"
                    },
                    {
                      "num": "1.3.1",
                      "text": "Criptografía de llave privada"
                    },
                    {
                      "num": "1.3.2",
                      "text": "Criptografía de llave pública"
                    },
                    {
                      "num": "1.4",
                      "text": "Codificación de canal"
                    },
                    {
                      "num": "1.4.1",
                      "text": "Códigos de bloque"
                    },
                    {
                      "num": "1.4.2",
                      "text": "Códigos convolucionales"
                    },
                    {
                      "num": "1.5",
                      "text": "Métodos de modulación digital"
                    },
                    {
                      "num": "1.5.1",
                      "text": "Modulación digital binaria"
                    },
                    {
                      "num": "1.5.2",
                      "text": "Modulación digital m-aria"
                    },
                    {
                      "num": "1.6",
                      "text": "Dispersión espectral"
                    },
                    {
                      "num": "1.6.1",
                      "text": "Métodos de secuencia directa"
                    },
                    {
                      "num": "1.6.2",
                      "text": "Métodos de saltos de frecuencia"
                    },
                    {
                      "num": "1.7",
                      "text": "Multicanalización"
                    },
                    {
                      "num": "1.7.1",
                      "text": "Multicanalización por división en tiempo"
                    },
                    {
                      "num": "1.7.2",
                      "text": "Multicanalización por división en frecuencia"
                    },
                    {
                      "num": "1.8",
                      "text": "Acceso múltiple"
                    },
                    {
                      "num": "1.8.1",
                      "text": "Acceso múltiple por división en tiempo"
                    },
                    {
                      "num": "1.8.2",
                      "text": "Acceso múltiple por división de frecuencia"
                    },
                    {
                      "num": "1.8.3",
                      "text": "Acceso múltiple por división de código"
                    },
                    {
                      "num": "1.9",
                      "text": "Canales típicos"
                    },
                    {
                      "num": "1.9.1",
                      "text": "Canal binario simétrico"
                    },
                    {
                      "num": "1.9.2",
                      "text": "Canal Gaussiano"
                    },
                    {
                      "num": "1.9.3",
                      "text": "Canal de forma de onda"
                    },
                    {
                      "num": "1.10",
                      "text": "Clases de sincronización"
                    },
                    {
                      "num": "1.10.1",
                      "text": "Sincronización en el receptor"
                    },
                    {
                      "num": "1.10.2",
                      "text": "Sincronización en la red"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-comunicaciones-digitales-2",
                  "num": 2,
                  "title": "Prueba de hipótesis",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Hipótesis simples"
                    },
                    {
                      "num": "2.2",
                      "text": "Reglas de decisión Bayesianas"
                    },
                    {
                      "num": "2.3",
                      "text": "Prueba de razón de máxima verosimilitud"
                    },
                    {
                      "num": "2.4",
                      "text": "Maximum aposteriori"
                    },
                    {
                      "num": "2.5",
                      "text": "Criterio de Neyman Pearson"
                    },
                    {
                      "num": "2.6",
                      "text": "Pruebas con observaciones múltiples"
                    },
                    {
                      "num": "2.7",
                      "text": "Estadísticas suficientes Detección de señales determinísticas en canales con ruid o aditivo Gaussiano"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-comunicaciones-digitales-3",
                  "num": 3,
                  "title": "Detección de señales determinísticas en canales con ruido aditivo Gaussiano",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Justificación física del modelo"
                    },
                    {
                      "num": "3.2",
                      "text": "Receptor de máxima razón de similitud"
                    },
                    {
                      "num": "3.3",
                      "text": "Detección de señales conocidas en ruido Gaussiano coloreado"
                    },
                    {
                      "num": "3.4",
                      "text": "Expansión de Karhunen-Loève"
                    },
                    {
                      "num": "3.5",
                      "text": "Aplicaciones a comunicaciones digitales binarias"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-comunicaciones-digitales-4",
                  "num": 4,
                  "title": "Detección m-aria",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Ortogonalización de Gram-Schmidt"
                    },
                    {
                      "num": "4.2",
                      "text": "Aplicaciones a comunicaciones digitales m- arias"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-comunicaciones-digitales-5",
                  "num": 5,
                  "title": "Detección no coherente y otras técnicas",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Pruebas de hipótesis compuestas"
                    },
                    {
                      "num": "5.2",
                      "text": "Detección de señales con fase desconocida"
                    },
                    {
                      "num": "5.3",
                      "text": "Detección de señales con parámetros desconocidos"
                    },
                    {
                      "num": "5.4",
                      "text": "Detección de señales estocásticas en ruido"
                    },
                    {
                      "num": "5.5",
                      "text": "Detección no paramétrica"
                    },
                    {
                      "num": "5.6",
                      "text": "Detección secuencial"
                    },
                    {
                      "num": "5.7",
                      "text": "Detección robusta"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-comunicaciones-digitales-6",
                  "num": 6,
                  "title": "Aplicaciones multidisciplinarias de la teoría de la detección",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Sistemas de radar"
                    },
                    {
                      "num": "6.2",
                      "text": "Reconocimiento de patrones"
                    },
                    {
                      "num": "6.3",
                      "text": "Problemas de tomas de decisiones"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Sklar, Bernard, Digital communications: Fundamentals and applications, Upper Saddle River, New Jersey: Prentice Hall PTR, 2001 Blahut, Richard E., Digital Transmission of Information, Addison-Wesley Publishing Company, 1990 Glover, Ian. Grant, Peter M., Digital Communications, Prentice Hall, 1996 Quinn, Jack, Digital Data Communication, Prentice Hall, 1994 Gibson, Jerry D., Principles of Digital and Analog Communication, 2nd ed. Prentice Hall, Macmilla College, 1992 Pursley, Michael B., Introduction to Digital Communications, Addison-Wesley Publishing Company., 1997 Viterbi, Andrew J. Omura, James K., Principles of Digital Communication and Coding, McGraw-Hill, 1979 Lee, Edward A. Messerschmitt, David G., Digital Communication, 2nd ed. Kluwer Academic Editorials, 1988 Haykin, Simon, Communication Systems, 3rd ed. John Wiley & Sons, 1994 Schlegel, Christian, Trellis Coding Institute of Electrical & Electronics Engineer, 1997 Jamali, S. H. Le-Ngoc, Tho, Coded-Modulation Techniques for Fading Channels, Kluwer, Academic Editorials 1994.",
                "Proakis, John G., Digital Communications, 3rd. McGraw-Hill, The, 1995 Wozencraft J. M. , Jacobs I. M., Principles of Communication Engineering, Reprint ed. John Wiley & Sons, 1965"
              ],
              "bibliografiaComplementariaRaw": [
                "Biglieri, E. Luise, M., Coded Modulation and Banwidth-Efficient Transmission, Elsevier Science, 1992 Biglieri, Ezio, Introduction to Trellis-Coded Modulation with Applications, Prentice Hall, 1991 Benedetto, S. Biglieri, E. Castellani, V., Digital Transmission Theory, Prentice Hall, 1987"
              ],
              "sourcePages": [
                106,
                108
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b286",
                "b287"
              ],
              "bibliografiaComplementariaRefs": [
                "b288"
              ]
            },
            {
              "id": "prog-control-de-acceso",
              "slug": "control-de-acceso",
              "name": "CONTROL DE ACCESO",
              "nameRaw": "CONTROL DE ACCESO",
              "sectionId": "optativas",
              "campoId": "rsc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al finalizar el curso el alumno contará con los conocimientos y técnicas relativas a la administración de identidades y de autorizaciones.",
              "objetivosEspecificos": [
                "Presentar los conceptos básicos del control de acceso",
                "Identificar la distinción que existe entre estos dos temas, su conceptualizacion moderna y los mecanismos usados hoy en dia para la autenticación.",
                "Aplicar las tecnicas y conceptos tradicionales de control de acceso",
                "Presentar el nuevo estándar de control de acceso"
              ],
              "units": [
                {
                  "id": "u-control-de-acceso-1",
                  "num": 1,
                  "title": "Introducción.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Protección perimetral."
                    },
                    {
                      "num": "1.2",
                      "text": "Identificación"
                    },
                    {
                      "num": "1.3",
                      "text": "Autenticación."
                    },
                    {
                      "num": "1.4",
                      "text": "Historia"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-control-de-acceso-2",
                  "num": 2,
                  "title": "Identificación y Autenticación",
                  "hoursT": 21,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Registro."
                    },
                    {
                      "num": "2.2",
                      "text": "Identificación."
                    },
                    {
                      "num": "2.3",
                      "text": "Autenticación."
                    },
                    {
                      "num": "2.3.1",
                      "text": "Autenticación basada en conocimientos."
                    },
                    {
                      "num": "2.3.2",
                      "text": "Control de acceso telefónico basado en passwords."
                    },
                    {
                      "num": "2.3.3",
                      "text": "Autenticación basada en posesión."
                    },
                    {
                      "num": "2.4",
                      "text": "Autenticación basada en características físicas (autenticación biométrica)."
                    },
                    {
                      "num": "2.4.1",
                      "text": "Identificadores."
                    },
                    {
                      "num": "2.4.2",
                      "text": "Biometría Biológica"
                    },
                    {
                      "num": "2.4.3",
                      "text": "Tipos."
                    },
                    {
                      "num": "2.4.4",
                      "text": "Tamaño de los Identificadores."
                    },
                    {
                      "num": "2.4.5",
                      "text": "Biometría Conductual"
                    },
                    {
                      "num": "2.4.6",
                      "text": "Precisión."
                    },
                    {
                      "num": "2.4.7",
                      "text": "Aplicaciones."
                    },
                    {
                      "num": "2.4.8",
                      "text": "Resumen de Tecnologías, Proveedores, Dispositivos, Métricas y Características"
                    },
                    {
                      "num": "2.4.9",
                      "text": "Identificación y Verificación."
                    },
                    {
                      "num": "2.4.10",
                      "text": "Engaños."
                    },
                    {
                      "num": "2.4.11",
                      "text": "Integración de Tecnologías."
                    },
                    {
                      "num": "2.5",
                      "text": "Autenticación basada en la posición."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-control-de-acceso-3",
                  "num": 3,
                  "title": "Control de Acceso Tradicional",
                  "hoursT": 9,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "El propósito y los fundamentos del control del acceso"
                    },
                    {
                      "num": "3.1.1",
                      "text": "La Autorización contra la autenticación"
                    },
                    {
                      "num": "3.1.2",
                      "text": "Los Usuarios , los sujetos, los objetos, las operaciones, y los permisos"
                    },
                    {
                      "num": "3.1.3",
                      "text": "Privilegio minimo"
                    },
                    {
                      "num": "3.1.4",
                      "text": "Una historia breve del control del acceso"
                    },
                    {
                      "num": "3.1.5",
                      "text": "El control del Acceso de en la era de las computadoras centrales"
                    },
                    {
                      "num": "3.1.6",
                      "text": "Estándare s del Departamento de Defensa"
                    },
                    {
                      "num": "3.2",
                      "text": "Control de Acceso Voluntario."
                    },
                    {
                      "num": "3.2.1",
                      "text": "Bits de Permiso."
                    },
                    {
                      "num": "3.2.2",
                      "text": "Sistema de Contraseñas."
                    },
                    {
                      "num": "3.2.3",
                      "text": "Lista de Capacidades"
                    },
                    {
                      "num": "3.2.4",
                      "text": "Monitor de Referencia"
                    },
                    {
                      "num": "3.2.5",
                      "text": "Modelo de Matriz de Acceso."
                    },
                    {
                      "num": "3.3",
                      "text": "Control de Acceso por Mandato"
                    },
                    {
                      "num": "3.3.1",
                      "text": "Modelo de Bell y LaPadula"
                    },
                    {
                      "num": "3.3.2",
                      "text": "Propiedades"
                    },
                    {
                      "num": "3.3.3",
                      "text": "Aplicación al Control de Acceso Físico"
                    },
                    {
                      "num": "3.3.4",
                      "text": "Debilidades del Control de Acceso Obligatorio"
                    },
                    {
                      "num": "3.3.5",
                      "text": "Modelo de Biba"
                    },
                    {
                      "num": "3.3.6",
                      "text": "Propiedades"
                    },
                    {
                      "num": "3.3.7",
                      "text": "Compartimentos"
                    },
                    {
                      "num": "3.3.8",
                      "text": "Políticas de Apoyo"
                    },
                    {
                      "num": "3.3.9",
                      "text": "Condiciones."
                    },
                    {
                      "num": "3.4",
                      "text": "Modelo de Clark y Wilson"
                    },
                    {
                      "num": "3.4.1",
                      "text": "Reglas."
                    },
                    {
                      "num": "3.5",
                      "text": "Control de Acceso Optimista"
                    },
                    {
                      "num": "3.6",
                      "text": "La muralla china"
                    },
                    {
                      "num": "3.7",
                      "text": "El modelo de Brewer-Nash"
                    },
                    {
                      "num": "3.8",
                      "text": "Modelo de soporte de tipos de dominio"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-control-de-acceso-4",
                  "num": 4,
                  "title": "Control de Acceso en la actualidad",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Control de Acceso Basado en Perfiles (RBAC)"
                    },
                    {
                      "num": "4.1.1",
                      "text": "Los Orígenes de RBAC"
                    },
                    {
                      "num": "4.1.2",
                      "text": "Comparacion de RBAC con Control de Acceso Voluntario y Control de Acceso Obligatorio"
                    },
                    {
                      "num": "4.1.3",
                      "text": "RBAC y la empresa"
                    },
                    {
                      "num": "4.1.4",
                      "text": "La Economía de RBAC"
                    },
                    {
                      "num": "4.1.5",
                      "text": "La administración de la Autorización y el abastecimiento de recursos"
                    },
                    {
                      "num": "4.2",
                      "text": "Principales Caracteristicas de RBAC"
                    },
                    {
                      "num": "4.3",
                      "text": "Jerarquias de los perfiles"
                    },
                    {
                      "num": "4.4",
                      "text": "Separacion de funciones y las Limitaciones en Sistemas de RBAC"
                    },
                    {
                      "num": "4.5",
                      "text": "RBAC ,Control de Acceso Voluntario y Control de Acceso Obligatorio"
                    },
                    {
                      "num": "4.6",
                      "text": "El estándar RBAC que ha Propuesto NIST"
                    },
                    {
                      "num": "4.7",
                      "text": "Administración de RBAC -Basada en. Perfiles"
                    },
                    {
                      "num": "4.8",
                      "text": "RBAC Empresarial"
                    },
                    {
                      "num": "4.9",
                      "text": "Características de RBAC en Productos Comerciales"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Biometrics: Personal Identification in Networked Society (The Springer International Series in Engineering and Computer Science) [Hardcover] Access Control Systems: Security, Identity Management and Trust Models by Messaoud Benantar (editor) Springer (Paperback - Nov 2, 2010) Bibliografía Complement aría: Role-Based Access Control, Second Edition by David Ferraiolo, D. Richard Kuhn, and Ramaswamy Chandramouli (Paperback - Jan 31, 2007) Artech House"
              ],
              "bibliografiaComplementariaRaw": [],
              "sourcePages": [
                109,
                111
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b289"
              ],
              "bibliografiaComplementariaRefs": []
            },
            {
              "id": "prog-criptografia",
              "slug": "criptografia",
              "name": "CRIPTOGRAFÍA",
              "nameRaw": "CRIPTOGRAFIA",
              "sectionId": "optativas",
              "campoId": "rsc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al final del curso el alumno será capaz de aplicar los conocimientos y habilidades sobre técnicas avanzadas en Criptrografía.",
              "objetivosEspecificos": [
                "Analizar los conceptos fundamentales de la criptografía simétrica",
                "Analizar los conceptos fundamentales de la criptografía asimétrica"
              ],
              "units": [
                {
                  "id": "u-criptografia-1",
                  "num": 1,
                  "title": "Criptografía Simétrica",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "DES y Triple DES"
                    },
                    {
                      "num": "1.2",
                      "text": "Modos de Cifrado (ECB, CBC, CFB y OFB)"
                    },
                    {
                      "num": "1.3",
                      "text": "IDEA"
                    },
                    {
                      "num": "1.4",
                      "text": "RC5"
                    },
                    {
                      "num": "1.5",
                      "text": "RC2"
                    },
                    {
                      "num": "1.6",
                      "text": "Una introducción a los campos finitos"
                    },
                    {
                      "num": "1.7",
                      "text": "AES"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-criptografia-2",
                  "num": 2,
                  "title": "Criptografía Asimétrica",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Construcción de un criptosistema de llave pública a través de un grupo."
                    },
                    {
                      "num": "2.2",
                      "text": "Problema del Logaritmo Discreto."
                    },
                    {
                      "num": "2.3",
                      "text": "Criptosistemas de llave pública basados en curvas elípticas."
                    },
                    {
                      "num": "2.4",
                      "text": "Firma digital ECDSA."
                    },
                    {
                      "num": "2.5",
                      "text": "RSA"
                    },
                    {
                      "num": "2.6",
                      "text": "Algo de Teoría de Números"
                    },
                    {
                      "num": "2.6.1",
                      "text": "Teorema de Fermat 2.6.2Teorema Chino del Residuo en el contexto de RSA."
                    },
                    {
                      "num": "2.7",
                      "text": "ElGamal"
                    },
                    {
                      "num": "2.8",
                      "text": "Firmas Digitales"
                    },
                    {
                      "num": "2.9",
                      "text": "El PKCS #1"
                    },
                    {
                      "num": "2.10",
                      "text": "Firma digital usando RSA."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Handbook of Applied Cryptography, Alfred J. Menezes et al. CRC Press, 1997. (disponible gratuitamente en http://www.cacr.math.uwaterloo.ca/hac/ ) The Theory of Error-Correcting Codes, F.J. MacWilliams, N.J.A. Sloane. North-Holland, Amsterdam, The Netherlands, 1977.",
                "Finite Fiels, Lidl R. Niederreiter H. Cambridge Univ. Press, 1983."
              ],
              "bibliografiaComplementariaRaw": [
                "Cryptography and Data Security, Dorothy Elizabeth Robling Denning. Addison-Wesley Pub, 1982.",
                "Differential Cryptanalysis of the Data Encryption Standard, Eli Biham, Adi Shamir. Springer-Verlag, 1993."
              ],
              "sourcePages": [
                112,
                113
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b290",
                "b291"
              ],
              "bibliografiaComplementariaRefs": [
                "b292",
                "b293"
              ]
            },
            {
              "id": "prog-recuperacion-de-informacion",
              "slug": "recuperacion-de-informacion",
              "name": "RECUPERACIÓN DE INFORMACIÓN",
              "nameRaw": "RECUPERACIÓN DE INFORMACIÓN",
              "sectionId": "optativas",
              "campoId": "rsc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Inteligencia Artificial"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al finalizar el curso los estudiantes comprenderán las teorías y algoritmos de los sistemas de recuperación de información en textos, así como la metodología del diseño y evaluación de sistemas de recuperación de información. Se introducirá a los estudiantes en los principales tipos de sistemas de recuperación de información, los diversos fundamentos teóricos de estos sistemas, y los métodos y medidas que deben usarse para evaluarlos. El curso se enfocará tanto en los aspectos teóricos del diseño y la evaluación en la recuperación de información como en los aspectos prácticos de cómo estas teorías han sido puestas en práctica en los sistemas reales.",
              "objetivosEspecificos": [
                "Presentar las bases de la recuperación de información",
                "Aplicar la recuperación Booleana",
                "Presentar el vocabulario de términos y listas de destino o declaraciones",
                "Aplicar el diccionario y la recuperación tolerante",
                "Construír índices",
                "Analizar índices",
                "Aplicar el puntaje, peso de los términos y el modelo de espacio vectorial",
                "Calcular el puntaje en un sistema RI",
                "Evaluar el RI",
                "Dominar la retroalimentación de relevancia y expansión de la pregunta",
                "Desarrollar un tema a elegir"
              ],
              "units": [
                {
                  "id": "u-recuperacion-de-informacion-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "¿Qué es la recuperación de información?"
                    },
                    {
                      "num": "1.2",
                      "text": "Los problemas en la RI"
                    },
                    {
                      "num": "1.3",
                      "text": "Explosión de la información"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-recuperacion-de-informacion-2",
                  "num": 2,
                  "title": "Recuperación Booleana",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Ejemplo de recuperación de información"
                    },
                    {
                      "num": "2.2",
                      "text": "Índice invertido simple"
                    },
                    {
                      "num": "2.3",
                      "text": "Procesamiento de preguntas Booleanas"
                    },
                    {
                      "num": "2.4",
                      "text": "Comparación contra un modelo de clasificación"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-recuperacion-de-informacion-3",
                  "num": 3,
                  "title": "Vocabulario de términos y listas de destinos o declaraciones",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Conversión de Documentos"
                    },
                    {
                      "num": "3.2",
                      "text": "Determinación del vocabulario de términos"
                    },
                    {
                      "num": "3.3",
                      "text": "Extensión de las listas de destinos o declaraciones"
                    },
                    {
                      "num": "3.4",
                      "text": "Frases como preguntas"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-recuperacion-de-informacion-4",
                  "num": 4,
                  "title": "Diccionarios y la recuperación tolerante",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Estructuras de búsqueda"
                    },
                    {
                      "num": "4.2",
                      "text": "Preguntas con comodines"
                    },
                    {
                      "num": "4.3",
                      "text": "Corrección de ortografía"
                    },
                    {
                      "num": "4.4",
                      "text": "Corrección fonética"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-recuperacion-de-informacion-5",
                  "num": 5,
                  "title": "Construcción de Índices",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Hardware"
                    },
                    {
                      "num": "5.2",
                      "text": "Indexamiento basado en clasificación de términos documentos por bloques"
                    },
                    {
                      "num": "5.3",
                      "text": "Un solo paso en memoria"
                    },
                    {
                      "num": "5.4",
                      "text": "Indexamiento distribuido"
                    },
                    {
                      "num": "5.5",
                      "text": "Indexamiento dinámico"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-recuperacion-de-informacion-6",
                  "num": 6,
                  "title": "Compresión de Índices",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Propiedades estadísticas de los términos"
                    },
                    {
                      "num": "6.2",
                      "text": "Estimación del número de términos"
                    },
                    {
                      "num": "6.3",
                      "text": "Modelación de la distribución de términos"
                    },
                    {
                      "num": "6.4",
                      "text": "Compresión del diccionario"
                    },
                    {
                      "num": "6.5",
                      "text": "Compresión de las listas de destinos o declaraciones"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-recuperacion-de-informacion-7",
                  "num": 7,
                  "title": "Puntaje, peso de los términos y el modelo de espacio vectorial",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Índices de parámetros y de zona"
                    },
                    {
                      "num": "7.2",
                      "text": "Frecuencia de los términos y ponderación"
                    },
                    {
                      "num": "7.3",
                      "text": "Modelo de espacio vectorial para puntaje"
                    },
                    {
                      "num": "7.4",
                      "text": "Variantes de las funciones if e idf"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-recuperacion-de-informacion-8",
                  "num": 8,
                  "title": "Cálculo de puntajes en un sistema de RI",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "8.1",
                      "text": "Puntaje y clasificación eficientes"
                    },
                    {
                      "num": "8.2",
                      "text": "Componentes de un sistema de RI"
                    },
                    {
                      "num": "8.3",
                      "text": "Interacción del modelo de espacio vectorial y operadores en preguntas"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-recuperacion-de-informacion-9",
                  "num": 9,
                  "title": "Evaluación en RI",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "9.1",
                      "text": "Evaluación de un sistema de RI"
                    },
                    {
                      "num": "9.2",
                      "text": "Colecciones de prueba"
                    },
                    {
                      "num": "9.3",
                      "text": "Evaluación de conjuntos recuperados sin clasificación"
                    },
                    {
                      "num": "9.4",
                      "text": "Evaluación de resultados clasificados"
                    },
                    {
                      "num": "9.5",
                      "text": "Valoración de la relevancia"
                    },
                    {
                      "num": "9.6",
                      "text": "Calidad del sistema y utilidad para el usuario"
                    },
                    {
                      "num": "9.7",
                      "text": "Snippets de resultado"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-recuperacion-de-informacion-10",
                  "num": 10,
                  "title": "Retroalimentación de relevancia y expansión de la pregunta",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "10.1",
                      "text": "Retroalimentación de relevancia y pseudo- retroalimentación de relevancia"
                    },
                    {
                      "num": "10.2",
                      "text": "Métodos globales para reformulación de la pregunta Dos temas de los siguientes:"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-recuperacion-de-informacion-11",
                  "num": 11,
                  "title": "Desarrollo de un tema a elegir. Suma 113",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "11.1",
                      "text": "Recuperación mediante XML 11.2. RI probabilística"
                    },
                    {
                      "num": "11.3",
                      "text": "Modelos del lenguaje para RI"
                    },
                    {
                      "num": "11.4",
                      "text": "Clasificación de texto y Naive Bayes"
                    },
                    {
                      "num": "11.5",
                      "text": "Clasificación con espacio vectorial"
                    },
                    {
                      "num": "11.6",
                      "text": "Support vector machines y aprendizaje automático en documentos"
                    },
                    {
                      "num": "11.7",
                      "text": "Clustering piano"
                    },
                    {
                      "num": "11.8",
                      "text": "Clustering jerárquico"
                    },
                    {
                      "num": "11.9",
                      "text": "Descomposición de matrices y latent semantic indexing"
                    },
                    {
                      "num": "11.10",
                      "text": "Fundamentos de búsqueda en la Web"
                    },
                    {
                      "num": "11.11",
                      "text": "Web crawling e índices"
                    },
                    {
                      "num": "11.12",
                      "text": "Análisis de enlaces"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Christopher D. Manning, Prabhakar Raghavan and Hin, Introduction to Information Retrieval , Cambridge University Press, Cambridge, 2008."
              ],
              "bibliografiaComplementariaRaw": [
                "Baeza-Yates and Ribeiro, Modern Information Retrieval , Addison Wesley,1999.",
                "Ian H. Witten, Alistair Moffat and Timothy C. Bell, Managing Gigabyte: Compressing and Indexing Documents and Images. 2nd Edition , Morgan Kaufmann Series in Multimedia Information and Systems) Morgan Kaufmann Publishers, 1999.",
                "Karen Sparck Jones and Peter Willett y, Readings in Information Retrieval. Morgan Kaufmann, San Francisco, 1997.",
                "Gerard Salton, Automatic text processing: The transformation, analysis and retrieval of information by computer , Addison- Wesley, Massachusetts, 1989.",
                "William B. Frakes and Ricardo Baeza-Yates, Information retrieval: data structures & algorithms. Prentice Hall, Englewood Cliffs, N.J., 1992."
              ],
              "sourcePages": [
                114,
                116
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b294"
              ],
              "bibliografiaComplementariaRefs": [
                "b295",
                "b296",
                "b297",
                "b298",
                "b299"
              ]
            },
            {
              "id": "prog-redes-de-telefonia-celular-de-banda-ancha",
              "slug": "redes-de-telefonia-celular-de-banda-ancha",
              "name": "REDES DE TELEFONÍA CELULAR DE BANDA ANCHA",
              "nameRaw": "REDES DE TELEFONÍA CELULAR DE BANDA ANCHA",
              "sectionId": "optativas",
              "campoId": "rsc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno comprenderá la evolución de las redes celulares pasando por 2.5G (GSM: HSCSD, GPRS, EDGE, CDMA: 1xRTT, 3xRTT) y 3G (UMTS, ITM-2000, CDMA2000) Así mismo el alumno manejará las nuevas tecnologías y propuestas para la siguiente generación de telefonía celular (4G) entre los cuales se encuentran las redes inalámbricas de banda ancha (BWA, ETSI BRAN, IEEE 802.16, IEEE 802.20).",
              "objetivosEspecificos": [
                "Analizar y comparar el funcionamiento de las principales interfaces aéreas en sistemas celulares de primera generación (1G), segunda generación (2G), tercera generación (3G) y cuarta Generación (4G).",
                "Analizar el funcionamiento del los sistemas celulares GSM de la generación 2.5 (GPRS, HSCSD y EDGE) sus componentes principales, pila de protocolos y los métodos para llevar a cabo diversas tareas como son: registro, realizar una llamada, recibir una llamada, realizar un handover, transmitir datos.",
                "Analizar el funcionamiento del los sistemas celulares CDMA de la generación 2.5 (1xRTT y 3xRTT) sus componentes principales, pila de protocolos y los métodos para llevar a cabo diversas tareas como son: registro, realizar una llamada, recibir una llamada, realizar un handover, transmitir datos.",
                "Presentar las principales propuestas para redes de tercera generación.",
                "Identificar y analizar las nuevas tecnologías y propuestas para la siguiente generación de telefonía celular (4G) entre los cuales se encuentran las redes inalámbricas de banda ancha (BWA, ETSI BRAN, IEEE 802.16, IEEE 802.20)."
              ],
              "units": [
                {
                  "id": "u-redes-de-telefonia-celular-de-banda-ancha-1",
                  "num": 1,
                  "title": "Introducción: Interfaces aéreas y Sistemas de Telefonía Celular",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "FDMA"
                    },
                    {
                      "num": "1.2",
                      "text": "TDMA"
                    },
                    {
                      "num": "1.3",
                      "text": "CDMA"
                    },
                    {
                      "num": "1.4",
                      "text": "OFDMA"
                    },
                    {
                      "num": "1.5",
                      "text": "Características de los Sistemas de 1ra Generación"
                    },
                    {
                      "num": "1.6",
                      "text": "Características de los Sistemas de 2ra Generación"
                    },
                    {
                      "num": "1.7",
                      "text": "Características de los Sistemas de 2.5 y 3ra Generación"
                    },
                    {
                      "num": "1.8",
                      "text": "Sistemas Celulares de 4ta. Generación."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-redes-de-telefonia-celular-de-banda-ancha-2",
                  "num": 2,
                  "title": "Sistemas celulares GSM de 2.5 G",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "HSCSD"
                    },
                    {
                      "num": "2.2",
                      "text": "GPRS"
                    },
                    {
                      "num": "2.3",
                      "text": "EDGE"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-redes-de-telefonia-celular-de-banda-ancha-3",
                  "num": 3,
                  "title": "Sistemas celulares CDMA de 2.5 G",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "1XRTT"
                    },
                    {
                      "num": "3.2",
                      "text": "3XRTT"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-redes-de-telefonia-celular-de-banda-ancha-4",
                  "num": 4,
                  "title": "Sistemas celulares de tercera generación",
                  "hoursT": 15,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "ITU IMT 2000"
                    },
                    {
                      "num": "4.2",
                      "text": "WCDMA"
                    },
                    {
                      "num": "4.3",
                      "text": "CDMA2000 ( 1X-EV DO, 1X-EV DV )"
                    },
                    {
                      "num": "4.4",
                      "text": "UMTS"
                    },
                    {
                      "num": "4.5",
                      "text": "3GPP y 3GPP2"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-redes-de-telefonia-celular-de-banda-ancha-5",
                  "num": 5,
                  "title": "Redes inalámbricas de banda ancha",
                  "hoursT": 15,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "ETSI BRAN (Fixed and Mobile Broadband Wireless Access)"
                    },
                    {
                      "num": "5.2",
                      "text": "IEEE 802.16 (WIMAX, Fixed and Mobile Broadband Wireless Access)"
                    },
                    {
                      "num": "5.3",
                      "text": "IEEE 802.20 ( Mobile Broadband Wireless Access)"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Steele, R., Hanzo, L., Mobile Radio Communications: Second And Third - Generation Cellular And WATM Systems , J. Wiley, New York, 1999.",
                "Clapton, A. y Otros, Future mobile networks: 3G and beyond , Institution of Electrical Engineers, Herts, 2001.",
                "Viterbi, Andrew J., CDMA: principles of spread spectrum communication , Addison-Wesley, Massachusetts, 1995.",
                "Walke, Bernhard, Mobile radio networks: networking, protocols and traffic performance , J. Wiley, New York, 2002.",
                "Varrall, G., Belcher, R., 3G handset and network design , Wiley, New York, 2003.",
                "Smith, C., Collins, D., 3G wireless network , McGraw-Hill, New York, 2002.",
                "IEEE Standard for Local and metropolitan area networks - Part 16: Air Interface for Fixed Broadband Wireless Access Systems-Amendment 1: Detailed System Profiles for 10-66 GHz IEEE , 2002, 1 - 78.",
                "IEEE Standard for Local and metropolitan area networks - Part 16: Air Interface for Fixed Broadband Wireless Access Systems-Amendment 2: Medium Access Control Modifications and Additional Physical Layer Specifications for 2-11 GHz IEEE , 2002, 1 - 292."
              ],
              "bibliografiaComplementariaRaw": [
                "Ojanpera, T., Prasad, R. y Otros, Wideband CDMA for third generation mobile communications , Artech House, Boston, 1998.",
                "Hanzó, L., Cherriman, P. J., Streit, J., Wireless video communications: second to third generation systems and beyond , IEEE, New York, 2001.",
                "Mehrotra, Asha, Cellular radio performance engineering , Artech, Boston, 1994.",
                "Muller, Nathan J., Mobile telecommunications factbook , McGraw-Hill, New York.",
                "Walker, J., Advances in mobile information systems , Artech House, Boston, 1999.",
                "Yanover, V, Handover in 802.16e MAC , IEEE, Habarzel St., 2003."
              ],
              "sourcePages": [
                117,
                119
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b300",
                "b301",
                "b302",
                "b303",
                "b304",
                "b305",
                "b306",
                "b306"
              ],
              "bibliografiaComplementariaRefs": [
                "b307",
                "b308",
                "b309",
                "b310",
                "b311",
                "b312"
              ]
            },
            {
              "id": "prog-seguridad-informatica",
              "slug": "seguridad-informatica",
              "name": "SEGURIDAD INFORMÁTICA",
              "nameRaw": "SEGURIDAD INFORMÁTICA",
              "sectionId": "optativas",
              "campoId": "rsc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno dominará los temas principales de la seguridad informática a nivel introductorio.",
              "objetivosEspecificos": [
                "Describir la aparición y evolución del lenguaje y la relación de esto con la problemática de la seguridad de la información.",
                "Proponer un esquema de la seguridad de la información y de cómo se relacionan las diferentes especialidades",
                "Relacionar los problemas de seguridad de la información con la evolución de los sistemas de computo",
                "Describir los problemas de seguridad que son causados por las computadoras personales.",
                "Describir los problemas de seguridad que son causados por la aparición de Internet",
                "Identificar los sistemas de cómputo están compuestos por grandes cantidades de dispositivos sin una ubicación fija, e interconectados en forma inalámbrica planteándose nuevos problemas de seguridad de la información.",
                "Explicar los servicios de seguridad dentro del modelo OSI"
              ],
              "units": [
                {
                  "id": "u-seguridad-informatica-1",
                  "num": 1,
                  "title": "El lenguaje como tecn o log í a básica de la información",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "La comunicación animal"
                    },
                    {
                      "num": "1.2",
                      "text": "La comunicación humana"
                    },
                    {
                      "num": "1.3",
                      "text": "El ciclo de retroalimentación"
                    },
                    {
                      "num": "1.4",
                      "text": "Aparición del lenguaje"
                    },
                    {
                      "num": "1.4.1",
                      "text": "Transformación cerebral"
                    },
                    {
                      "num": "1.4.2",
                      "text": "Transformación anatómica"
                    },
                    {
                      "num": "1.5",
                      "text": "Bases de las amenazas a la seguridad de la información Las propiedades de seguridad de l a información"
                    },
                    {
                      "num": "1.1",
                      "text": "Los pilares de la seguridad de la información"
                    },
                    {
                      "num": "1.2",
                      "text": "Proceso de la información Criptologia"
                    },
                    {
                      "num": "1.3",
                      "text": "Control de Acceso"
                    },
                    {
                      "num": "1.3.1",
                      "text": "Administración de Identidades"
                    },
                    {
                      "num": "1.3.2",
                      "text": "Administración de Autorizaciones)"
                    },
                    {
                      "num": "1.4",
                      "text": "Normatividad y Buenas Prácticas de Seguridad"
                    },
                    {
                      "num": "1.5",
                      "text": "Mecanismos de Seguridad Historia de los sistema s de cómputo"
                    },
                    {
                      "num": "1.1",
                      "text": "Computadoras multiusuario."
                    },
                    {
                      "num": "1.2",
                      "text": "Evolución temprana del cómputo."
                    },
                    {
                      "num": "1.3",
                      "text": "Problemática de Seguridad de la Información."
                    },
                    {
                      "num": "1.2",
                      "text": "Problemática de Seguridad."
                    },
                    {
                      "num": "1.2",
                      "text": "Problemas de Seguridad en Internet"
                    },
                    {
                      "num": "1.1",
                      "text": "Tema Computadoras Portátiles"
                    },
                    {
                      "num": "1.2",
                      "text": "Computadoras y dispositivos de Mano"
                    },
                    {
                      "num": "1.3",
                      "text": "Redes Inalámbricas"
                    },
                    {
                      "num": "1.4",
                      "text": "Seguridad Informática vs. Seguridad de la Información Servicios d e Seguridad."
                    },
                    {
                      "num": "1.1",
                      "text": "Arquitectura de Seguridad OSI"
                    },
                    {
                      "num": "1.1.1",
                      "text": "Confidencialidad."
                    },
                    {
                      "num": "1.1.2",
                      "text": "Autenticidad."
                    },
                    {
                      "num": "1.1.3",
                      "text": "Integridad."
                    },
                    {
                      "num": "1.2",
                      "text": "Control de Acceso."
                    },
                    {
                      "num": "1.3",
                      "text": "No Repudio"
                    },
                    {
                      "num": "1.4",
                      "text": "Disponibilidad"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-seguridad-informatica-2",
                  "num": 2,
                  "title": "Las propiedades de seguridad de la información",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-seguridad-informatica-3",
                  "num": 3,
                  "title": "Historia de los sistemas de cómputo",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-seguridad-informatica-4",
                  "num": 4,
                  "title": "Primera Revolución: La computadora personal.",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-seguridad-informatica-5",
                  "num": 5,
                  "title": "Segunda Revolución: Internet.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-seguridad-informatica-6",
                  "num": 6,
                  "title": "Tercera Revolución: Computo Mobil y Ubicuo",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-seguridad-informatica-7",
                  "num": 7,
                  "title": "Servicios de Seguridad.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Matt Bishop, Introduction to computer security, Addison-Wesley, Boston, 2005."
              ],
              "bibliografiaComplementariaRaw": [
                "Rita C Summers, Secure computing: threats and safeguards, McGraw-Hill, New York, 1997.",
                "Friedrich Kittler, The History of Communication Media, Humbolt University, Berlin, 2000.",
                "Bob Carlson, Angela Burgess and Christine Miller y y Otros, Timeline of Computing History, Computer Society, , 1996."
              ],
              "sourcePages": [
                120,
                122
              ],
              "anomalies": [
                "subtema-duplicado-en-u1:1.1",
                "subtema-duplicado-en-u1:1.2",
                "subtema-duplicado-en-u1:1.3",
                "subtema-duplicado-en-u1:1.4",
                "subtema-duplicado-en-u1:1.5",
                "subtema-duplicado-en-u1:1.1",
                "subtema-duplicado-en-u1:1.2",
                "subtema-duplicado-en-u1:1.3",
                "subtema-duplicado-en-u1:1.2",
                "subtema-duplicado-en-u1:1.2",
                "subtema-duplicado-en-u1:1.1",
                "subtema-duplicado-en-u1:1.2",
                "subtema-duplicado-en-u1:1.3",
                "subtema-duplicado-en-u1:1.4",
                "subtema-duplicado-en-u1:1.1",
                "subtema-duplicado-en-u1:1.2",
                "subtema-duplicado-en-u1:1.3",
                "subtema-duplicado-en-u1:1.4",
                "unidad-2-sin-subtemas-en-contenido",
                "unidad-3-sin-subtemas-en-contenido",
                "unidad-4-sin-subtemas-en-contenido",
                "unidad-5-sin-subtemas-en-contenido",
                "unidad-6-sin-subtemas-en-contenido",
                "unidad-7-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b313"
              ],
              "bibliografiaComplementariaRefs": [
                "b314",
                "b315",
                "b316"
              ]
            },
            {
              "id": "prog-sistemas-distribuidos-y-verificacion",
              "slug": "sistemas-distribuidos-y-verificacion",
              "name": "SISTEMAS DISTRIBUIDOS Y VERIFICACIÓN",
              "nameRaw": "SISTEMAS DISTRIBUIDOS Y VERIFICACIÓN",
              "sectionId": "optativas",
              "campoId": "rsc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno podrá desarrollar sistemas distribuidos, su arquitectura, diseño, modos de operación y programación.",
              "objetivosEspecificos": [
                "Presentar los enfoques diversos en procesamiento distribuido y los requerimientos para un procesamiento distribuido.",
                "Manejar los estándares en procesamiento distribuido y realizar un sistema operativo de sistemas distribuidos.",
                "Elaborar diseño de software en sistemas de cómputo distribuido.",
                "Dominar la topología, así como los principios de diseño para interconexión de redes.",
                "Ruteo y control de flujo. Protocolos multiplexados.",
                "Implementar máquinas virtuales y proceso distribuido. Redes de computadoras de alta velocidad. Estrategias de sistemas de comunicación. La arquitectura de componentes de sistemas distribuidos."
              ],
              "units": [
                {
                  "id": "u-sistemas-distribuidos-y-verificacion-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Revisión de Redes de Computadoras."
                    },
                    {
                      "num": "1.2",
                      "text": "Revisión de Protocolos de comunicación"
                    },
                    {
                      "num": "1.3",
                      "text": "Revisión de Primitivas de Comunicación"
                    },
                    {
                      "num": "1.4",
                      "text": "Revisión de la Definición de un Sistema Distribuido y el tipo de retos con respecto a la algorítmica relacionada."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-distribuidos-y-verificacion-2",
                  "num": 2,
                  "title": "Fundamentos de procesamiento distribuido",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Revisión de Sistemas Operativos, Concurrencia y manejo de procesos."
                    },
                    {
                      "num": "2.2",
                      "text": "Revisión de Algoritmos de consenso."
                    },
                    {
                      "num": "2.3",
                      "text": "Revisión de Algoritmos de Sincronización"
                    },
                    {
                      "num": "2.4",
                      "text": "Manejo de relojes."
                    },
                    {
                      "num": "2.5",
                      "text": "Tolerancia a Fallas."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-distribuidos-y-verificacion-3",
                  "num": 3,
                  "title": "Diseño de software en sistemas de cómputo",
                  "hoursT": 15,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Manejo de los sistemas operativos en un ambiente distribuido."
                    },
                    {
                      "num": "3.2",
                      "text": "Manejo de los sistemas tipo Middleware"
                    },
                    {
                      "num": "3.3",
                      "text": "Análisis y diseño con base en métricas de desempeño."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-distribuidos-y-verificacion-4",
                  "num": 4,
                  "title": "Conectividad",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Manejo de diversas abstracciones como agentes, sistemas cooperativos, sistemas confederados, entre otros."
                    },
                    {
                      "num": "4.2",
                      "text": "Manejo del Ruteo y diagramas de flujo."
                    },
                    {
                      "num": "4.3",
                      "text": "Manejo de las rutas de mínima distancia."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-distribuidos-y-verificacion-5",
                  "num": 5,
                  "title": "Implementación",
                  "hoursT": 15,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Prácticas básicas de interconexión."
                    },
                    {
                      "num": "5.2",
                      "text": "Prácticas sobre manejo de Middleware."
                    },
                    {
                      "num": "5.3",
                      "text": "Prácticas sobre manejo de algoritmos de consenso y sincronización."
                    },
                    {
                      "num": "5.4",
                      "text": "Prácticas sobre el manejo de métricas de desempeño"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Weitzman, Cay, Distributed micro - minicomputer systems: structure, implementation and application , Cay Weitzman.",
                "Thurber, Kenneth J., Tutorial, a pragmatic view of distributed processing systems , IEEE Computer Society, New York.",
                "Ooi, Beng Chin, Efficient query processing in geographic information systems , Springer, Berlin.",
                "Lyons, T., Network computing system tutorial , Prentice Hall, Englewood Cliffs, New Jersey.",
                "Bray, Olin H., Distributed database management systems , Lexington, Lexington, Ma.",
                "Coulouris, H., Distributed Systems . Prentice Hall, 2005."
              ],
              "bibliografiaComplementariaRaw": [
                "Ben-Ari., Concurrent Programming, 1990.",
                "Ben-Ari., Principles of Concurrent and Distributed Programming, 2006."
              ],
              "sourcePages": [
                123,
                124
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b317",
                "b318",
                "b319",
                "b320",
                "b321",
                "b322"
              ],
              "bibliografiaComplementariaRefs": [
                "b323",
                "b324"
              ]
            },
            {
              "id": "prog-sistemas-en-tiempo-real",
              "slug": "sistemas-en-tiempo-real",
              "name": "SISTEMAS EN TIEMPO REAL",
              "nameRaw": "SISTEMAS EN TIEMPO REAL",
              "sectionId": "optativas",
              "campoId": "rsc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al final del curso el alumno contará con conocimientos suficientes para analizar y diseñar sistemas en tiempo real, tomando en cuenta el desempeño y el estricto apego al manejo de tiempo del sistema de cómputo.",
              "objetivosEspecificos": [],
              "units": [
                {
                  "id": "u-sistemas-en-tiempo-real-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Manejo de tiempo real."
                    },
                    {
                      "num": "1.2",
                      "text": "Diferencias entre sistemas de alto desempeño y tiempo real."
                    },
                    {
                      "num": "1.3",
                      "text": "Manejo de la concurrencia para conseguir tiempo Real."
                    },
                    {
                      "num": "1.4",
                      "text": "Manejo de tiempo real duro/ Manejo de tiempo Real Suave Representación Formal de sistemas en Tiempo Re al"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-en-tiempo-real-2",
                  "num": 2,
                  "title": "Representación Formal de sistemas en Tiempo Real",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Algebra de procesos en tiempo real"
                    },
                    {
                      "num": "2.2",
                      "text": "Máquinas de estado Finito en Tiempo Real."
                    },
                    {
                      "num": "2.3",
                      "text": "Redes de Petri en tiempo real."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-en-tiempo-real-3",
                  "num": 3,
                  "title": "Manejo de diversos planificadores",
                  "hoursT": 10,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Planificadores Heurísticos"
                    },
                    {
                      "num": "3.2",
                      "text": "Planificadores Estátitcos"
                    },
                    {
                      "num": "3.3",
                      "text": "Planificadores Dinámicos"
                    },
                    {
                      "num": "3.4",
                      "text": "Planificadores Casi Dinámicos"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-en-tiempo-real-4",
                  "num": 4,
                  "title": "Estudio de la Planificabilidad",
                  "hoursT": 10,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Análisis de la Planificación"
                    },
                    {
                      "num": "4.2",
                      "text": "Prueba de Planificación para distinto algoritmos."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-en-tiempo-real-5",
                  "num": 5,
                  "title": "Estudio de la Planificabilidad en sistemas Multiprocesador",
                  "hoursT": 10,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Análisis y Diseño de Planificadores en el contexto distribuido."
                    },
                    {
                      "num": "5.2",
                      "text": "Manejo de los retardos debido a la red de comunicación"
                    },
                    {
                      "num": "5.3",
                      "text": "Manejo de métricas de desempeño para ver el efecto del tiempo real en el contexto distribuido."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-sistemas-en-tiempo-real-6",
                  "num": 6,
                  "title": "Implementación",
                  "hoursT": 10,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Manejo de Planificadores en un Sistema Operativo."
                    },
                    {
                      "num": "6.2",
                      "text": "Manejo de Planificadores en sistemas Concurrentes."
                    },
                    {
                      "num": "6.3",
                      "text": "Manejo de redes comunicación a partir de planificadores multiproceso."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Cheng, Albert M. K, Real-Time Systems: Scheduling, Analysis, And Verification, Wiley-Interscience, New Jersey, 2002.",
                "Rick Grehan, Robert Moote, Ingo Cyliax, Real-Time Programming: A Guide To 32-Bit Embedded Development , Addison- Wesley, New york, 1998.",
                "Jane W S Liu, Real-Time Systems , Prentice Hall, New Jersey, 2000.",
                "G. Butazzo, Real-Time Systems , Wiley, New Jersey, 2006.",
                "Bibliografía Comp lementaría: Ben-Ari, M., Principles Of Concurrent And Distributed Programming , Addison-Wesley, New York, 2006."
              ],
              "bibliografiaComplementariaRaw": [],
              "sourcePages": [
                125,
                126
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b325",
                "b326",
                "b327",
                "b328",
                "b329"
              ],
              "bibliografiaComplementariaRefs": []
            },
            {
              "id": "prog-temas-selectos-de-redes-y-seguridad-en-computo",
              "slug": "temas-selectos-de-redes-y-seguridad-en-computo",
              "name": "TEMAS SELECTOS DE REDES Y SEGURIDAD EN CÓMPUTO",
              "nameRaw": "TEMAS SELECTOS DE REDES Y SEGURIDAD EN CÓMPUTO",
              "sectionId": "optativas",
              "campoId": "rsc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al concluir el curso el alumno será capaz de aplicar las técnicas y conocimientos de un tema especializado y avanzado de las redes y seguridad en cómputo.",
              "objetivosEspecificos": [
                "Al concluir un curso de temas selectos el alumno:",
                "Presentará y analizará los fundamentos teóricos del mismo",
                "Aplicara las técnicas de algún tema avanzado y actual de las redes y seguridad en cómputo"
              ],
              "units": [
                {
                  "id": "u-temas-selectos-de-redes-y-seguridad-en-computo-1",
                  "num": 1,
                  "title": "Fundamentos teóricos",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-temas-selectos-de-redes-y-seguridad-en-computo-2",
                  "num": 2,
                  "title": "Métodos y técnicas de aplicación",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [],
              "bibliografiaComplementariaRaw": [],
              "sourcePages": [
                127,
                129
              ],
              "anomalies": [
                "unidad-1-sin-subtemas-en-contenido",
                "unidad-2-sin-subtemas-en-contenido",
                "bibliografia-basica-vacia"
              ],
              "bibliografiaBasicaRefs": [],
              "bibliografiaComplementariaRefs": []
            }
          ]
        },
        {
          "id": "siav",
          "name": "Señales, imágenes y ambientes virtuales",
          "programs": [
            {
              "id": "prog-animacion-por-computadora",
              "slug": "animacion-por-computadora",
              "name": "ANIMACIÓN POR COMPUTADORA",
              "nameRaw": "ANIMACIÓN POR COMPUTADORA",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno comprenderá los conceptos avanzados de la Animación por Computadora. El curso esta orientado para estudiantes interesados en la Animación por Computadora con énfasis en los algoritmos y en la programación. Se enfoca en muchos desarrollos recientes en la tecnología de la animación, incluso animación de la figura humana, y la animación de objetos suaves. Otros temas como cuaterniones,, animación facial, y la cinemática inversas. Se incluye discusiones sobre scripting Maya y el API de C++ Maya, programación 3D en tiempo real, colisiones, y el proceso de captura de movimiento.",
              "objetivosEspecificos": [
                "Describir los antecedentes y la introducción de la animación por computadora.",
                "Aplicar aspectos de espacios y transformaciones.",
                "Apliicar las técnicas básicas de la interpolación.",
                "Realizar el planeado y animado de figuras articuladas.",
                "Programar la animación de comportamiento de humanos virtuales.",
                "Programar algoritomos avanzados en la animación por computadora."
              ],
              "units": [
                {
                  "id": "u-animacion-por-computadora-1",
                  "num": 1,
                  "title": "Introducción.",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Antecedentes"
                    },
                    {
                      "num": "1.2",
                      "text": "Producción de una Animación"
                    },
                    {
                      "num": "1.3",
                      "text": "Animación por cuadro y en Tiempo Real."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-animacion-por-computadora-2",
                  "num": 2,
                  "title": "Espacios y Transformaciones",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-animacion-por-computadora-3",
                  "num": 3,
                  "title": "Interpolación y Técnicas Básicas",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Interpolación"
                    },
                    {
                      "num": "3.2",
                      "text": "Control de Movimiento a lo largo de una Curva"
                    },
                    {
                      "num": "3.3",
                      "text": "Interpolación de Rotaciones representada por Cuaterniones"
                    },
                    {
                      "num": "3.4",
                      "text": "Seguimiento sobre Trayectorias."
                    },
                    {
                      "num": "3.5",
                      "text": "Sistemas con Key-Frames."
                    },
                    {
                      "num": "3.6",
                      "text": "Lenguajes de de Animación."
                    },
                    {
                      "num": "3.7",
                      "text": "Objetos Deformados"
                    },
                    {
                      "num": "3.8",
                      "text": "Morphing (2D)"
                    },
                    {
                      "num": "3.9",
                      "text": "Interpolación en 3D"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-animacion-por-computadora-4",
                  "num": 4,
                  "title": "Planeando y Animando Figuras Articuladas",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Alcanzando y Asiendo (Reaching and Grasping)"
                    },
                    {
                      "num": "4.2",
                      "text": "Andando (Walking)"
                    },
                    {
                      "num": "4.3",
                      "text": "Animación Facial"
                    },
                    {
                      "num": "4.4",
                      "text": "Representación de la Figura Humana Virtual"
                    },
                    {
                      "num": "4.5",
                      "text": "Captura de Movimiento"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-animacion-por-computadora-5",
                  "num": 5,
                  "title": "Animación de Comportamiento de Humanos Virtuales.",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Animación de Comportamiento de Humanos Virtuales."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-animacion-por-computadora-6",
                  "num": 6,
                  "title": "Algoritmos avanzados",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Control Automática de Cámara"
                    },
                    {
                      "num": "6.2",
                      "text": "Cinemática para Objetos Jerárquicos"
                    },
                    {
                      "num": "6.3",
                      "text": "Simulación de Cuerpos rígidos"
                    },
                    {
                      "num": "6.4",
                      "text": "Controlando Grupos de Objetos"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Rick Parent, Computer Animation: Algorithms and Techniques, Elsevier Science & Technology Books, Octubre 2007.",
                "Alan Watt, Fabio Policarpo, 3D Games: Animation and Advanced Real Time Rendering, Addison- Wesley"
              ],
              "bibliografiaComplementariaRaw": [
                "J. Lasseter. \"Principles of Traditional Animation Applied to 3D Computer Animation\". SIGGRAPH 87. ver HyperGraph Controllable Morphing of Compatible Planar Triangulations, Surazhsky and Gotsman, ACM TOG, Oct 2001, V20, Num 4.",
                "Dynamic Surfaces, Ray, Qin, Graphics Interface 2001, pg 47-54.",
                "Composable Controllers for Physics-Based Character Animation, Faloutsos, van de Panne, Terzopoulos, SIGGRAPH 2001, 251-260.",
                "Geometry-based Muscle Modeling for Facial Animation, Kahler, Haber, Seidel, GI 2001, pg 37-46.",
                "Robust Treatment of Collisions, Contact and Friction for Cloth Animation Bridson, Fedkiw, Anderson SIGGRAPH 2002 Josh Lessard Computer Puppetry: An Importance-Based Approach, Shin, Lee, Shin, Gleicher, ACM TOG, April 2001, Vol 20, No 2, pg 67-94."
              ],
              "sourcePages": [
                130,
                131
              ],
              "anomalies": [
                "unidad-2-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b330",
                "b331"
              ],
              "bibliografiaComplementariaRefs": [
                "b332",
                "b333",
                "b334",
                "b335",
                "b336"
              ]
            },
            {
              "id": "prog-graficacion-avanzada",
              "slug": "graficacion-avanzada",
              "name": "GRAFICACIÓN AVANZADA",
              "nameRaw": "GRAFICACIÓN AVANZADA",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno dominará los principales conceptos y técnicas de la graficación avanzada por computadora",
              "objetivosEspecificos": [
                "Aplicar las transformacions especiales: Cuaterniones",
                "Aplicar el procesamiento de mallas",
                "Aplicar las transformaciones para esqueletos",
                "Programar shaders con TenderMan",
                "Describir los métodos procedurales para simulación de fenómenos naturales",
                "Describir los antecedentes del GPU, GLSL Y HLSL",
                "Aplicar Vertex Shader y Pixel Shader",
                "Utilizar Open GL Shader Programming",
                "Desarrollar Ray Tracing ( mas el desarrollo de un Ray Tracer básico)",
                "Aplicar texturing avanzado (mulltilayers, alpha-compositing, etc.)",
                "Aplicar las técnicas de Iluminación Global: Radiosidad",
                "Aplicar volume rendering",
                "Aplicar rendering avanzado: NPR, IBR",
                "Utilizar los algoritmos de aceleración: Estructura de Datos Espaciales, LOD",
                "Utilizar la detección de colisiones",
                "Aplicar los algoritmos para Rendering de Terreno"
              ],
              "units": [
                {
                  "id": "u-graficacion-avanzada-1",
                  "num": 1,
                  "title": "Transformaciones Especiales: Cuaterniones.",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-2",
                  "num": 2,
                  "title": "Procesamiento de mallas",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Procesamiento de mallas (Mesh Processing): Iluminación Phong,"
                    },
                    {
                      "num": "2.2",
                      "text": "BRDF, Cook- Torrance. Algoritmos de Iluminación Local Avanzados."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-3",
                  "num": 3,
                  "title": "Transformaciones para Esqueletos",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Transformaciones para Esqueletos (Skeletal Animation): Vertex Blending, Cinemática."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-4",
                  "num": 4,
                  "title": "Programación de shaders con RenderMan",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-5",
                  "num": 5,
                  "title": "Métodos procedurales para simulación de fenómenos naturales",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-6",
                  "num": 6,
                  "title": "Antecedentes del GPU.GLSL y HLSL",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-7",
                  "num": 7,
                  "title": "Vertex Shader y Píxel Shader.",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-8",
                  "num": 8,
                  "title": "OpenGL Shader Programming",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-9",
                  "num": 9,
                  "title": "Ray Tracing ( mas el desarrollo de un Ray Tracer básico)",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-10",
                  "num": 10,
                  "title": "Texturing avanzado (mulltilayers, alpha- 131 compositing, etc.)",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-11",
                  "num": 11,
                  "title": "Técnicas de Iluminación Global: Radiosidad",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-12",
                  "num": 12,
                  "title": "Volume Rendering.",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-13",
                  "num": 13,
                  "title": "Rendering Avanzado: NPR, IBR",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-14",
                  "num": 14,
                  "title": "Algoritmos de Aceleración: Estructura de Datos Espaciales, LOD",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-15",
                  "num": 15,
                  "title": "Detección de Colisiones",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-avanzada-16",
                  "num": 16,
                  "title": "Algoritmos para Rendering de Terreno",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Tomas Akenine - Moller, Eric Haines, Naty Hoffman, “ Real - Time Rendering”, 3 Edition AK Peters, 2008. th Edward Angel, Interactive Computer Graphics: A Top-Down Approach with Shader-Based OpenGL, 6 Edition, Addison- Wesley, 2011 th David, S. Ebert, “Texturing & Modeling: A Procedural Approach”, 3 Edition (The Morgan Kaufmann Series in Computer Graphics), 2002 Wolfgang Engel, “GPU Pro: Advanced Rendering Technique”, A K Peters,2010 132 Saty Raghavachary ,”Rendering for Beginners: Image Synthesis using RenderMan”, Focal Press, 2004"
              ],
              "bibliografiaComplementariaRaw": [
                "Randi J. Rost, Bill Licea-Ken , Dan Ginsburg, John M. Kessenich ,OpenGL Shading Language, 3 Edition, Addison-Wesley, 2009 Matt Pharr, Greg Humphreys, “Physically Based Rendering : From Theory to Implementation “(The Morgan Kaufmann nd Series in Interactive 3D Technology), 2 Edition, 2010 David Wolf, OpenGL 4.0 Shading Language Cook Book, Packt Publishing, 2011"
              ],
              "sourcePages": [
                132,
                134
              ],
              "anomalies": [
                "unidad-1-sin-subtemas-en-contenido",
                "unidad-4-sin-subtemas-en-contenido",
                "unidad-5-sin-subtemas-en-contenido",
                "unidad-6-sin-subtemas-en-contenido",
                "unidad-7-sin-subtemas-en-contenido",
                "unidad-8-sin-subtemas-en-contenido",
                "unidad-9-sin-subtemas-en-contenido",
                "unidad-10-sin-subtemas-en-contenido",
                "unidad-11-sin-subtemas-en-contenido",
                "unidad-12-sin-subtemas-en-contenido",
                "unidad-13-sin-subtemas-en-contenido",
                "unidad-14-sin-subtemas-en-contenido",
                "unidad-15-sin-subtemas-en-contenido",
                "unidad-16-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b337"
              ],
              "bibliografiaComplementariaRefs": [
                "b338"
              ]
            },
            {
              "id": "prog-graficacion-por-computadora",
              "slug": "graficacion-por-computadora",
              "name": "GRAFICACIÓN POR COMPUTADORA",
              "nameRaw": "GRAFICACION POR COMPUTADORA",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno conocerá los conceptos básicos y métodos para modelar los objetos gráficos, transformarlos y darles aspectos realistas. También conocerá cómo evolucionan las formas con el tiempo y explicará los principios de Realidad Virtual. Al final del curso, los estudiantes podrán desarrollar software gráfico y software de animación en plataformas graficas avanzadas. Este curso es antecedente de los cursos de Graficación Avanzada, Animación por Computadora y Realidad Virtual.",
              "objetivosEspecificos": [
                "Describir los antecedentes de la graficación por computadora.",
                "Aplicar el modelado geométrico.",
                "Aplicar las transformaciones geométricas",
                "Aplicar las transformacions de visión",
                "Aplicar las proyecciones geométricas planas",
                "Aplicar el manejo del realismo.",
                "Aplicar la iluminación sintética.",
                "Aplicar el mapeo de texturas.",
                "Aplicar la animación por computadora.",
                "Describir los aspectos principales de realidad virtual."
              ],
              "units": [
                {
                  "id": "u-graficacion-por-computadora-1",
                  "num": 1,
                  "title": "Introducción.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Antecedentes históricos."
                    },
                    {
                      "num": "1.2",
                      "text": "Hardware gráfico"
                    },
                    {
                      "num": "1.3",
                      "text": "Modelos gráficos."
                    },
                    {
                      "num": "1.4",
                      "text": "Transformaciones visuales"
                    },
                    {
                      "num": "1.5",
                      "text": "Transformaciones de imagen"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-por-computadora-2",
                  "num": 2,
                  "title": "Modelado geométrico.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Curvas y superficies paramétricas."
                    },
                    {
                      "num": "2.2",
                      "text": "Superficies de tipo swept."
                    },
                    {
                      "num": "2.3",
                      "text": "Superficies implícitas"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-por-computadora-3",
                  "num": 3,
                  "title": "Transformaciones geométricas.",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Introducción."
                    },
                    {
                      "num": "3.2",
                      "text": "Coordenadas homogéneas y su representación matricial"
                    },
                    {
                      "num": "3.3",
                      "text": "Transformaciones sobre objetos jerárquicos"
                    },
                    {
                      "num": "3.4",
                      "text": "Transformaciones en 3D"
                    },
                    {
                      "num": "3.5",
                      "text": "Composición de transformaciones."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-por-computadora-4",
                  "num": 4,
                  "title": "Transformaciones de visión",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Modelando una cámara virtual. Posicionando la Cámara en OpenGL"
                    },
                    {
                      "num": "4.2",
                      "text": "Definición de la cámara a través de otras aproximaciones."
                    },
                    {
                      "num": "4.3",
                      "text": "Definición de trayectorias para el manejo de cámara."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-por-computadora-5",
                  "num": 5,
                  "title": "Proyecciones geométricas planas.",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Clasificación de las Proyecciones Geométricas Planas"
                    },
                    {
                      "num": "5.2",
                      "text": "Proyecciones Ortográficas"
                    },
                    {
                      "num": "5.3",
                      "text": "Proyecciones Axonométricas"
                    },
                    {
                      "num": "5.4",
                      "text": "Vista en Perspectiva"
                    },
                    {
                      "num": "5.5",
                      "text": "Proyección Estéreopar"
                    },
                    {
                      "num": "5.7",
                      "text": "Proyecciones en OpenGL"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-por-computadora-6",
                  "num": 6,
                  "title": "Realismo.",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Color"
                    },
                    {
                      "num": "6.2",
                      "text": "Superficies Visibles"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-por-computadora-7",
                  "num": 7,
                  "title": "Iluminación sintética.",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Modelo de Iluminación básico."
                    },
                    {
                      "num": "7.2",
                      "text": "Sombreado Poligonal"
                    },
                    {
                      "num": "7.3",
                      "text": "Ray Tracing"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-por-computadora-8",
                  "num": 8,
                  "title": "Mapeo de texturas.",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "8.1",
                      "text": "Mapeo de texturas 2D en objetos poligonales."
                    },
                    {
                      "num": "8.2",
                      "text": "Mapeo Inverso por interpolación bilineal."
                    },
                    {
                      "num": "8.3",
                      "text": "Mapeo Inverso utilizando superficies intermedias."
                    },
                    {
                      "num": "8.4",
                      "text": "Bump Mapping."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-por-computadora-9",
                  "num": 9,
                  "title": "Animación por computadora.",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "9.1",
                      "text": "Principios básicos"
                    },
                    {
                      "num": "9.2",
                      "text": "Animación basada en cuadros claves (key-frame animation),"
                    },
                    {
                      "num": "9.3",
                      "text": "Morphing,"
                    },
                    {
                      "num": "9.4",
                      "text": "Animación procedural."
                    },
                    {
                      "num": "9.5",
                      "text": "Animación de cuerpos articulados."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-graficacion-por-computadora-10",
                  "num": 10,
                  "title": "Realidad virtual.",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "10.1",
                      "text": "Dispositivos de Realidad Virtual"
                    },
                    {
                      "num": "10.2",
                      "text": "Sistemas de Realidad Virtual"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "John F. Hughes , Andries van Dam, Morgan McGuire , David Sklar , James D. Foley , Steven K. Feiner , Kurt Akeley , “Computer Graphics: Principles and Practice” (3rd Edition) , Addison-Wesley Professional; 3 edition 2012 Watt, Alan, “3D Computer Graphics”, Addison Wesley, 1999 Edward Angel, Dave Shreiner, “ Interactive Computer Graphics: A Top Down Approach with Shader-Base OpenGL (6th Edition), Addison-Wesley,2011 Dave Shreiner , \"OpenGL Programming Guide: The Official Guide to Learning OpenGL\", Addison-Wesley, (7th edition), 2009"
              ],
              "bibliografiaComplementariaRaw": [
                "Guha, Sumanta, Computer Graphics Through OpenGL: From Theory to Experiments. CRC Press,2010 Mike Bailey, Steve Cunningham, “Graphics Shaders: Theory and Practice”, Second Edition, A K Peters/CRC Press, 2011 Kelvin Sung (Author), Peter Shirley (Author), Steven Baer (Author), “Essentials of Interactive Computer Graphics” , A K Peters Ltd,2008"
              ],
              "sourcePages": [
                135,
                137
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b339"
              ],
              "bibliografiaComplementariaRefs": [
                "b340"
              ]
            },
            {
              "id": "prog-introduccion-a-onduletas-wavelets",
              "slug": "introduccion-a-onduletas-wavelets",
              "name": "INTRODUCCIÓN A ONDULETAS (WAVELETS)",
              "nameRaw": "INTRODUCCIÓN A ONDULETAS (WAVELETS)",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno comprenderá la teoría necesaria para la construcción y aplicación de las onduletas (wavelets), en particular comprenderá la estructura lógica para el desarrollo de los algoritmos.",
              "objetivosEspecificos": [
                "Aplicar el álgebra lineal",
                "Aplicar y analizar la transformada de Fourier",
                "Aplicar el análisis tiempo-escala",
                "Crear aplicaciones de procesamiento de señales"
              ],
              "units": [
                {
                  "id": "u-introduccion-a-onduletas-wavelets-1",
                  "num": 1,
                  "title": "Álgebra Lineal",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Espacios Vectoriales y Bases"
                    },
                    {
                      "num": "1.2",
                      "text": "Transformaciones Lineales, Matrices y Cambios de Bases"
                    },
                    {
                      "num": "1.3",
                      "text": "Productos Internos, Bases Ortonormales"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-introduccion-a-onduletas-wavelets-2",
                  "num": 2,
                  "title": "Transformada de Fourier",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Propiedades básicas de la transformada de Fourier"
                    },
                    {
                      "num": "2.2",
                      "text": "Transformada de Fourier de la Convolución"
                    },
                    {
                      "num": "2.3",
                      "text": "Transformada Corta de Fourier"
                    },
                    {
                      "num": "2.4",
                      "text": "Teorema del Muestreo"
                    },
                    {
                      "num": "2.5",
                      "text": "Principio de Incertidumbre"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-introduccion-a-onduletas-wavelets-3",
                  "num": 3,
                  "title": "Análisis Tiempo - escala",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Introducción"
                    },
                    {
                      "num": "3.1.1",
                      "text": "Localización tiempo-frecuencia"
                    },
                    {
                      "num": "3.1.2",
                      "text": "Cajas de Heisenberg"
                    },
                    {
                      "num": "3.1.3",
                      "text": "Escala y escalamiento"
                    },
                    {
                      "num": "3.1.4",
                      "text": "Resolución, anchos de banda y grados de libertad"
                    },
                    {
                      "num": "3.1.5",
                      "text": "Bases ortonormales y su estructura tiempo- frecuencia"
                    },
                    {
                      "num": "3.2",
                      "text": "Oduletas Continuas y Discretas"
                    },
                    {
                      "num": "3.2.1",
                      "text": "Definición"
                    },
                    {
                      "num": "3.2.2",
                      "text": "Inversibilidad"
                    },
                    {
                      "num": "3.2.3",
                      "text": "Conservación de la Energía"
                    },
                    {
                      "num": "3.2.4",
                      "text": "Invarianza en desplazamiento y escala"
                    },
                    {
                      "num": "3.2.5",
                      "text": "Caracterización de singularidades de singularidades"
                    },
                    {
                      "num": "3.3",
                      "text": "Análisis Multirresolución"
                    },
                    {
                      "num": "3.3.1",
                      "text": "Escalamiento"
                    },
                    {
                      "num": "3.3.2",
                      "text": "Espacios Onduleta"
                    },
                    {
                      "num": "3.3.3",
                      "text": "Fórmulas de Descomposición y reconstrucción"
                    },
                    {
                      "num": "3.4",
                      "text": "Onduleta Mexican Hat"
                    },
                    {
                      "num": "3.5",
                      "text": "Onduleta Haar"
                    },
                    {
                      "num": "3.6",
                      "text": "Onduleta Daubechies"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-introduccion-a-onduletas-wavelets-4",
                  "num": 4,
                  "title": "Aplicaciones",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Compresión de señales e imágenes"
                    },
                    {
                      "num": "4.2",
                      "text": "Filtrado de señales e imágenes"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Boggess A., A First Course in Wavelets with Fourier Analysis , Prentice-Hall, Inc., 2001",
                "Frazier M. W., An Introduction to Wavelets through Linear Algebra , Springer-Verlag, New York, 1999.",
                "Kaiser G, A Friendly Guide to Wavelets , Birkhäuser Boston, 1994.",
                "Vetterli M., Kocacevic J., Goyal V. K., The World of Fourier and Wavelets: Theory, Algorithms and Applications , Martin Vetterli, Jelena Kova cevi c, and Vivek K Goyal, 2008."
              ],
              "bibliografiaComplementariaRaw": [
                "Burke Hubbard B., The World according to Wavelets: The story of a Mathematical Technique in the Making, 2ed. , A. K.",
                "Peters, Massachusetts, USA, 1998."
              ],
              "sourcePages": [
                138,
                139
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b341",
                "b342",
                "b343",
                "b344"
              ],
              "bibliografiaComplementariaRefs": [
                "b345",
                "b346"
              ]
            },
            {
              "id": "prog-introduccion-al-analisis-de-imagenes-medicas-y-cirugia-asist",
              "slug": "introduccion-al-analisis-de-imagenes-medicas-y-cirugia-asist",
              "name": "INTRODUCCIÓN AL ANÁLISIS DE IMÁGENES MÉDICAS Y CIRUGÍA ASISTIDA POR COMPUTADORA",
              "nameRaw": "INTRODUCCIÓN AL ANÁLISIS DE IMÁGENES MÉDICAS Y CIRUGÍA ASISTIDA POR COMPUTADORA",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno dominará los principios básicos de los sistemas computarizados para cirugía, así como algunas de las técnicas más importantes de análisis de imágenes médicas utilizadas en sistemas quirúrgicos.",
              "objetivosEspecificos": [
                "Al finalizar el curso, el alumno será capaz de:",
                "Explicar con sus propias palabras los principios básicos de los sistemas computarizados para cirugía",
                "Aplicar algunas de as técnicas de análisis de imágenes médicas más importantes para los sistemas quirúrgicos"
              ],
              "units": [
                {
                  "id": "u-introduccion-al-analisis-de-imagenes-medicas-y-cirugia-asist-1",
                  "num": 1,
                  "title": "Cirugía Asistida por Computadora",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Introducción a la cirugía asistida por computadora"
                    },
                    {
                      "num": "3.2",
                      "text": "Visualización"
                    },
                    {
                      "num": "3.3",
                      "text": "Caso de estudio: colonoscopia virtual"
                    },
                    {
                      "num": "3.4",
                      "text": "Seguimiento (tracking) en tiempo real"
                    },
                    {
                      "num": "1.5",
                      "text": "Pricipios de Registro"
                    },
                    {
                      "num": "1.5.1",
                      "text": "Principios y métodos para registro rígido y deformable"
                    },
                    {
                      "num": "1.5.2",
                      "text": "Caso de estudio: 2D/3D rayos-X/TAC registro rígido Caso de estudio: Cirugía ortopédica asistida por computadora (CAOS)"
                    },
                    {
                      "num": "1.7",
                      "text": "Robótica Médica"
                    },
                    {
                      "num": "1.7.1",
                      "text": "Introducción"
                    },
                    {
                      "num": "1.7.2",
                      "text": "Caso de estudio: Radio cirugía"
                    },
                    {
                      "num": "1.7.3",
                      "text": "Caso de estudio: Robot miniatura montado en hueso (MARS: Miniature bone-mounted robot)"
                    },
                    {
                      "num": "1.8",
                      "text": "Entrenamiento y simulación"
                    },
                    {
                      "num": "1.8.1",
                      "text": "Caso de estudio simulador de cirugía de pr óstata"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-introduccion-al-analisis-de-imagenes-medicas-y-cirugia-asist-2",
                  "num": 2,
                  "title": "Análisis de imágenes médicas",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Tipos de imágenes médicas: Rayos-X (Fluoroscopia, TAC), Ultrasonido, RMN, PET, SPECT"
                    },
                    {
                      "num": "2.1.1",
                      "text": "Imágenes digitales DICOM"
                    },
                    {
                      "num": "2.2",
                      "text": "Análisis manual de imágenes médicas: ROC (Receiver Operating Characteristic)"
                    },
                    {
                      "num": "2.3",
                      "text": "Retoque ( enhancement ) de imágenes médicas"
                    },
                    {
                      "num": "2.3.1",
                      "text": "Operaciones sobre pixeles"
                    },
                    {
                      "num": "2.3.2",
                      "text": "Operaciones locales (aplicadas sobre una ventana)"
                    },
                    {
                      "num": "2.3.3",
                      "text": "Operaciones sobre varias imágenes: promedio, sustracción"
                    },
                    {
                      "num": "2.3.4",
                      "text": "Filtrado en el dominio de frecuencia"
                    },
                    {
                      "num": "2.4",
                      "text": "Segmentación de imágenes médicas"
                    },
                    {
                      "num": "2.4.1",
                      "text": "Clasificación de pixeles: cálculo y selección de características, clasificadores"
                    },
                    {
                      "num": "2.4.2",
                      "text": "Segmentación de contornos: Modelos activos de forma (Active Shape Models)"
                    },
                    {
                      "num": "2.4.3",
                      "text": "Caso de estudio: Segmentación de la próstata en imágenes de ultrasonido"
                    },
                    {
                      "num": "2.5",
                      "text": "Registro de imágenes médicas"
                    },
                    {
                      "num": "2.5.1",
                      "text": "Transformaciones geométricas"
                    },
                    {
                      "num": "2.5.2",
                      "text": "Registro de puntos correspondientes"
                    },
                    {
                      "num": "2.5.3",
                      "text": "Registro de superficies"
                    },
                    {
                      "num": "2.5.4",
                      "text": "Registro basado en intensidad (de pixeles o voxeles)"
                    },
                    {
                      "num": "2.6",
                      "text": "Validación de técnicas de análisis de imágenes médicas"
                    },
                    {
                      "num": "2.6.1",
                      "text": "Métricas"
                    },
                    {
                      "num": "2.6.2",
                      "text": "Métodos de entrenamiento y validación"
                    },
                    {
                      "num": "2.6.3",
                      "text": "Aspectos prácticos"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "M. Sonka, J.M. Fitzpatrick (Eds) (2000), Handbook of medical imaging (vols.1 y 2), SPIE Press.",
                "I.N. Bankman (Ed.) (2000), Handbook of medical imaging: processing and analysis, Academic Press",
                "T.F. Cootes, C.J. Taylor (1995), Active shape models: Their Training and application, Computer vision and image understanding, vol.61, No.1, pp.38-59."
              ],
              "bibliografiaComplementariaRaw": [
                "F. Arámbula Cosío (2008), Automatic initialization of an active shape model of the prostate, Medical Image Analysis, vol.12, 4, pp.469-483.",
                "Medical Image Analysis",
                "The International Journal of Medical Robotics and Computer Assisted Surgery",
                "Ultrasound in medicine and biology"
              ],
              "sourcePages": [
                140,
                142
              ],
              "anomalies": [
                "subtema-con-prefijo-ajeno:3.1->u1",
                "subtema-con-prefijo-ajeno:3.2->u1",
                "subtema-con-prefijo-ajeno:3.3->u1",
                "subtema-con-prefijo-ajeno:3.4->u1"
              ],
              "bibliografiaBasicaRefs": [
                "b347",
                "b348",
                "b349"
              ],
              "bibliografiaComplementariaRefs": [
                "b350",
                "b351",
                "b352",
                "b353"
              ]
            },
            {
              "id": "prog-introduccion-al-tratamiento-digital-de-imagenes",
              "slug": "introduccion-al-tratamiento-digital-de-imagenes",
              "name": "INTRODUCCIÓN AL TRATAMIENTO DIGITAL DE IMÁGENES",
              "nameRaw": "INTRODUCCIÓN AL TRATAMIENTO DIGITAL DE IMÁGENES",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al finalizar el curso, el alumno conocerá en detalle los elementos que componen una imagen digital multiespectral y los modelos para formalizarla matemáticamente. También conocerá los procesos y transformaciones mas empleadas para el análisis y comprensión de la imagen.",
              "objetivosEspecificos": [
                "Introducir los procesos de generación de imágenes digitales multi-espectrales y los elementos básicos que las componen",
                "Aplicar los modelos matemáticos para caracterizar imágenes digitales",
                "Aplicar las transformaciones más importantes en imágenes",
                "Aplicar los filtros a imágenes, tanto en el dominio de la imagen como en el de frecuencias",
                "Aplicar los modelos de restauración de imágenes"
              ],
              "units": [
                {
                  "id": "u-introduccion-al-tratamiento-digital-de-imagenes-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Aspectos generales"
                    },
                    {
                      "num": "1.2",
                      "text": "Generación y elementos de una imagen digital"
                    },
                    {
                      "num": "1.3",
                      "text": "Estructura de una imagen"
                    },
                    {
                      "num": "1.4",
                      "text": "Elementos de análisis"
                    },
                    {
                      "num": "1.5",
                      "text": "Aplicaciones"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-introduccion-al-tratamiento-digital-de-imagenes-2",
                  "num": 2,
                  "title": "Caracterización Matemática de una Imagen",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Medida sobre un campo instantáneo de vista"
                    },
                    {
                      "num": "2.2",
                      "text": "Teorema de muestreo"
                    },
                    {
                      "num": "2.3",
                      "text": "Operadores en captura de una escena"
                    },
                    {
                      "num": "2.4",
                      "text": "Caracterización estocástica de una imagen"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-introduccion-al-tratamiento-digital-de-imagenes-3",
                  "num": 3,
                  "title": "Transformaciones Reversibles",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Modificaciones al histograma"
                    },
                    {
                      "num": "3.2",
                      "text": "Operadores diferenciales"
                    },
                    {
                      "num": "3.3",
                      "text": "Transformadas de frecuencias"
                    },
                    {
                      "num": "3.4",
                      "text": "Descomposición en componentes principales"
                    },
                    {
                      "num": "3.5",
                      "text": "Análisis canónico"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-introduccion-al-tratamiento-digital-de-imagenes-4",
                  "num": 4,
                  "title": "Filtros",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Filtros en el dominio de frecuencias"
                    },
                    {
                      "num": "4.2",
                      "text": "Filtros en el dominio de la imagen"
                    },
                    {
                      "num": "4.3",
                      "text": "Generalización de filtros por templetes"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-introduccion-al-tratamiento-digital-de-imagenes-5",
                  "num": 5,
                  "title": "Restauración",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Técnicas algebraicas de restauración de imágenes"
                    },
                    {
                      "num": "5.2",
                      "text": "Filtro inverso"
                    },
                    {
                      "num": "5.3",
                      "text": "Filtro de máxima entropía"
                    },
                    {
                      "num": "5.4",
                      "text": "Filtro de Wiener"
                    },
                    {
                      "num": "5.4",
                      "text": "Restauración adaptativa"
                    },
                    {
                      "num": "5.5",
                      "text": "Estimación de la función de modulación"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "E.R. Dougherty (editor) (1994). Digital Image Processing Methods, Marcel Dekker, Inc.",
                "R.C. Gonzalez and R.E. Woods (2002). Digital Image Processing, Prentice Hall.",
                "B. Jähne (1993). Digital Image Processing, Springer-Verlag.",
                "J. Lira (2002). Introducción al Tratamiento Digital de Imágenes, FCE-UNAM-IPN.",
                "A. Rosenfeld and A.C. Kak (1982). Digital Picture Processing, Academic Press."
              ],
              "bibliografiaComplementariaRaw": [
                "J. Serra (1982). Image Analysis and Mathematical Morphology, Academic Press.",
                "F.M. Wahl (1987). Digital Image Signal Processing, Artech House."
              ],
              "sourcePages": [
                143,
                144
              ],
              "anomalies": [
                "subtema-duplicado-en-u5:5.4"
              ],
              "bibliografiaBasicaRefs": [
                "b354",
                "b355",
                "b356",
                "b357",
                "b358"
              ],
              "bibliografiaComplementariaRefs": [
                "b359",
                "b360"
              ]
            },
            {
              "id": "prog-procesamiento-digital-de-audio",
              "slug": "procesamiento-digital-de-audio",
              "name": "PROCESAMIENTO DIGITAL DE AUDIO",
              "nameRaw": "PROCESAMIENTO DIGITAL DE AUDIO",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno será capaz de aplicar conocimientos y habilidades técnicas avanzadas en Procesamiento Digital de Audio.",
              "objetivosEspecificos": [
                "Describir aspectos relevantes de los métodos de Fourier",
                "Aplicar los conceptos básicos sobre la generación y percepción de sonidos y voz.",
                "Aplicar los conceptos relacionados con el análisis del procesamiento digital de audio.",
                "Aplicar los conceptos de codificación del procesamiento digital de audio.",
                "Aplicar los conceptos de síntesis del procesamiento digital de audio.",
                "Aplicar los conceptos de reconocimiento del procesamiento digital de audio.",
                "Aplicar los conceptos de ensanchamiento del procesamiento digital de audio."
              ],
              "units": [
                {
                  "id": "u-procesamiento-digital-de-audio-1",
                  "num": 1,
                  "title": "Revisión de métodos de fourier",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Métodos sobre señales continuas."
                    },
                    {
                      "num": "1.2",
                      "text": "Métodos sobre señales discretas."
                    },
                    {
                      "num": "1.3",
                      "text": "Transformada rápida de Fourier."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-digital-de-audio-2",
                  "num": 2,
                  "title": "Aspectos básicos sobre sonidos y voz",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Generación de sonidos."
                    },
                    {
                      "num": "2.2",
                      "text": "Generación de sonidos"
                    },
                    {
                      "num": "2.3",
                      "text": "Percepción de sonidos."
                    },
                    {
                      "num": "2.4",
                      "text": "Fonética acústica."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-digital-de-audio-3",
                  "num": 3,
                  "title": "Análisis",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Aplicación de filtrado digital y de preénfasis."
                    },
                    {
                      "num": "3.2",
                      "text": "Muestreo, submuestreo y sobremuestreo."
                    },
                    {
                      "num": "3.3",
                      "text": "Ventanas rectangulares, de Hamming, Bartlett, de Hanning y Blackman."
                    },
                    {
                      "num": "3.4",
                      "text": "Parámetros en el dominio del tiempo: Cruces por cero, energía y correlación en tiempo corto."
                    },
                    {
                      "num": "3.5",
                      "text": "Parámetros en el dominio de la frecuencia: Transformada corta de Fourier, espectogramas."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-digital-de-audio-4",
                  "num": 4,
                  "title": "Codificación",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Codificación escalar uniforme, logarítmica&#61472; y adaptable."
                    },
                    {
                      "num": "4.2",
                      "text": "Técnicas de codificación DM, DPCM, ADM y ADPCM."
                    },
                    {
                      "num": "4.3",
                      "text": "Predicción lineal, métodos LPC, Coeficientes PARCOR, LPC cepstral y mel cepstral."
                    },
                    {
                      "num": "4.4",
                      "text": "Cuantización vectorial (VQ), métodos de agrupamiento: k-medias, LBG e Isodata."
                    },
                    {
                      "num": "4.5",
                      "text": "Codificaciones tipo MP3."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-digital-de-audio-5",
                  "num": 5,
                  "title": "Síntesis",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Técnicas actuales de síntesis de voy audio"
                    },
                    {
                      "num": "5.2",
                      "text": "Técnicas de síntesis basadas en difonemas."
                    },
                    {
                      "num": "5.3",
                      "text": "Sintetizadores musicales."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-digital-de-audio-6",
                  "num": 6,
                  "title": "Reconocimiento",
                  "hoursT": 9,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Ajuste dinámico en el tiempo (DTW) en el"
                    },
                    {
                      "num": "6.2",
                      "text": "Aplicación de VQ multiseccionada en tiempo al"
                    },
                    {
                      "num": "6.3",
                      "text": "Modelos ocultos de Markov (HMM) en elreconocimiento de palabras aisladas."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-digital-de-audio-7",
                  "num": 7,
                  "title": "Ensanchamiento",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Introducción a las técnicas actuales"
                    },
                    {
                      "num": "7.2",
                      "text": "Métodos adaptables LMS de eliminación de ruido."
                    },
                    {
                      "num": "7.3",
                      "text": "Sustracción espectral."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Abel Herrera. Notas de Procesamiento Digital de Voz.",
                "C. Huang, A. Acero, H. Hon y R. Reddy. Spoken Language Processing: A Guide to Theory, Algorithm and System Development. Prentice Hall, 2001.",
                "D. Jurafsky y J.H. Martin. Speech and Language Processing. Prentice Hall, 2000.",
                "L.R. Rabiner y R.W. Schafer. Digital Processing of Speech. Prentice-Hall, 1978.",
                "Alan V. Oppenheim y Ronald W. Schafer. Discrete-Time Signal Processing. Prentice-Hall, 1989.",
                "L.R. Rabiner y Juang. Fundamentals of Speech Recognition. Prentice Hall, 1993.",
                "F.J. Owens. Signal Processing of Speech. McGraw Hill, 1993.",
                "Douglas Shaughenessy. Speech Communication, Human and Machine. Addison Wesley, 1990."
              ],
              "bibliografiaComplementariaRaw": [
                "J.R. Deller, J.G. Proakis y J.H. Hansen. Discrete-Time Processing of Speech Signals. Macmillan, 1993.",
                "Chris Rowden: Editor. Speech Processing. McGraw Hill, 1990.",
                "B. Widrow y S.D. Stearns. Adaptive Signal Processing. Prentice-Hall, 1985"
              ],
              "sourcePages": [
                145,
                147
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b361",
                "b362",
                "b363",
                "b364",
                "b365",
                "b366",
                "b367",
                "b368"
              ],
              "bibliografiaComplementariaRefs": [
                "b369",
                "b370",
                "b371"
              ]
            },
            {
              "id": "prog-procesamiento-digital-de-imagenes",
              "slug": "procesamiento-digital-de-imagenes",
              "name": "PROCESAMIENTO DIGITAL DE IMÁGENES",
              "nameRaw": "PRO CESAMIENTO DIGITAL DE IMÁGENES",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno será capaz de explicar, con sus propias palabras, el proceso de formación de una imagen, su descripción matemática, los aspectos lógicos y morfológicos que caracterizan los patrones de la misma, los métodos más importantes para realzar y restaurar una imagen y transformarla a diferentes espacios, así como los métodos y formatos que existen para almacenarla, transmitirla, codificarla y comprimirla.",
              "objetivosEspecificos": [
                "Diseñar un sistema básico de imágenes.",
                "Caracterizar una imagen matemáticamente y modelar el proceso de formación de la misma.",
                "Aplicar las transformaciones de la imagen que le permiten analizarla en distintos dominios, por ejemplo: espacial, frecuencial.",
                "Diseñar técnicas básicas de realce de la imagen en los dominios espacial y frecuencial.",
                "Diseñar técnicas de restauración óptima de acuerdo a un modelo de degradación de la imagen.",
                "Diseñar y aplicar técnicas de segmentación y clasificación de imágenes.",
                "Dominar los principios básicos de la teoría de la información que permiten diseñar técnicas de codificación y compresión de señales y que conozca los estándares actuales de compresión de imágenes y video, así como las tendencias futuras."
              ],
              "units": [
                {
                  "id": "u-procesamiento-digital-de-imagenes-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 2,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Sistemas de imágenes: Médicos, Percepción Remota, Video, etc"
                    },
                    {
                      "num": "1.2",
                      "text": "Unidad de adquisición de datos: Principios y limitaciones: resolución espacial y ruido"
                    },
                    {
                      "num": "1.3",
                      "text": "Unidad de procesamiento de señal e imagen. Princ ipios y consideraciones de diseño."
                    },
                    {
                      "num": "1.4",
                      "text": "Unidad de despliegue de la imagen: Presentación de la información visual."
                    },
                    {
                      "num": "1.5",
                      "text": "Elementos de percepción visual"
                    },
                    {
                      "num": "1.4",
                      "text": "Filtrado no lineal"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-digital-de-imagenes-2",
                  "num": 2,
                  "title": "Fundamentos de la imagen digital",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Caracterización matemática de imágenes"
                    },
                    {
                      "num": "2.2",
                      "text": "Muestreo y cuantización"
                    },
                    {
                      "num": "2.3",
                      "text": "Sistemas bidimensionales lineales e invariantes"
                    },
                    {
                      "num": "2.4",
                      "text": "Convolución bidimensional"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-digital-de-imagenes-3",
                  "num": 3,
                  "title": "Transformaciones de la imagen",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Tranformada de Fourier"
                    },
                    {
                      "num": "3.2",
                      "text": "Transformada wavelet"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-digital-de-imagenes-4",
                  "num": 4,
                  "title": "Realce de la imagen",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Realce punto a punto"
                    },
                    {
                      "num": "4.1.1",
                      "text": "Histograma"
                    },
                    {
                      "num": "4.1.2",
                      "text": "Ecualización del histograma"
                    },
                    {
                      "num": "4.1.3",
                      "text": "Especificación del histograma"
                    },
                    {
                      "num": "4.2",
                      "text": "Filtrado espacial"
                    },
                    {
                      "num": "4.2.1",
                      "text": "Suavizado"
                    },
                    {
                      "num": "4.2.2",
                      "text": "Mejoramiento de la nitidez"
                    },
                    {
                      "num": "4.2.3",
                      "text": "Filtros basados en derivadas de la función gaussiana"
                    },
                    {
                      "num": "4.3",
                      "text": "Filtrado en frecuencia"
                    },
                    {
                      "num": "4.3.1",
                      "text": "Filtros paso-bajas"
                    },
                    {
                      "num": "4.3.2",
                      "text": "Filtros paso-altas"
                    },
                    {
                      "num": "4.3.3",
                      "text": "Filtrado homomórfico"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-digital-de-imagenes-5",
                  "num": 5,
                  "title": "Restauración óptima",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Modelos de degradación"
                    },
                    {
                      "num": "5.2",
                      "text": "Matrices circulantes"
                    },
                    {
                      "num": "5.3",
                      "text": "Planteamiento algebraico del problema de restauración"
                    },
                    {
                      "num": "5.4",
                      "text": "Filtro de Wiener"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-digital-de-imagenes-6",
                  "num": 6,
                  "title": "Segmentación y clasificación",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Detección de discontinuidades"
                    },
                    {
                      "num": "6.2",
                      "text": "Umbrales"
                    },
                    {
                      "num": "6.3",
                      "text": "Segmentación orientada a regiones"
                    },
                    {
                      "num": "6.4",
                      "text": "Segmentación contextual"
                    },
                    {
                      "num": "6.5",
                      "text": "El proceso de clasificación: extracción de parámetros, entrenamiento, asignación de clases"
                    },
                    {
                      "num": "6.6",
                      "text": "Clasificación supervisada"
                    },
                    {
                      "num": "6.7",
                      "text": "Clasificación no supervisada"
                    },
                    {
                      "num": "6.8",
                      "text": "Clasificación paramétrica"
                    },
                    {
                      "num": "6.9",
                      "text": "Clasificación no paramétrica"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-digital-de-imagenes-7",
                  "num": 7,
                  "title": "Codificación y compresión",
                  "hoursT": 16,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Teoría de la información"
                    },
                    {
                      "num": "7.2",
                      "text": "Compresión libre de errores"
                    },
                    {
                      "num": "7.3",
                      "text": "Compresión con pérdida numérica"
                    },
                    {
                      "num": "7.4",
                      "text": "Estándares de codificación y compresión para imágenes médicas"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "González, R. C. and P. Woods, Digital Image Processing , 2nd ed., Addison - Wesley, 2002 Pratt, W. D., Digital Image Processing , Wiley Interscience, Second Edition, 1991 Jain, A. K., Fundamentals of Digital Image Processing , Prentice Hall, 1989 Lira, J., Introducción al Tratamiento Digital de Imágenes, Fondo de Cultura Económica, 2002 Wahl, F. W., Digital Image Signal Processing, Artech House, 1987"
              ],
              "bibliografiaComplementariaRaw": [
                "148 Bow, S. T., Pattern Recognition and Image Processing , Marcel Dekker, Inc., 1992 Macovski, A., Medical imaging systems , Prentice Hall, 1985 Ronsefeld, A. and A. C. Kak, Digital Picture Processing , Academic Press, 1982"
              ],
              "sourcePages": [
                148,
                150
              ],
              "anomalies": [
                "subtema-duplicado-en-u1:1.4"
              ],
              "bibliografiaBasicaRefs": [
                "b372"
              ],
              "bibliografiaComplementariaRefs": [
                "b373"
              ]
            },
            {
              "id": "prog-procesamiento-y-analisis-de-imagenes",
              "slug": "procesamiento-y-analisis-de-imagenes",
              "name": "PROCESAMIENTO Y ANÁLISIS DE IMÁGENES",
              "nameRaw": "PROCESAMIENTO Y ANÁLISIS DE IMÁGENES",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al final del curso el estudiante formulará y abordará problemas en el estudio de imágenes de diversos campos científicos, técnicos, biomédicas en particular, proporcionadas por un sistema de adquisición típico: representación de información, filtrado, realce de imagen, segmentación, reconocimiento, extracción, análisis, detección y conteo de objetos, relaciones espaciales, morfometría y visualización. Algunas técnicas modernas de reconocimiento de patrones, discriminación de textura y reconstrucción tridimensional complementan el curso, así como una breve introducción a algunos sistemas de adquisición (microscopía, stereovisión, tomografía, resonancia magnética y ultrasonido, principalmente",
              "objetivosEspecificos": [
                "Presentar con sus propias palabras los conceptos básicos de las imágenes analógicas, digitales y binarias",
                "Aplicar las matemáticas para el procesamiento y análisis de sistemas bidimensionales",
                "Explicar el sistema visual humano",
                "Aplicar las técnicas básicas de realce y análisis",
                "Aplicar técnicas de restauración y filtrado",
                "Realizar detección de bordes y extracción de contornos",
                "Definir y detectar texturas",
                "Explicar la forma y morfometría",
                "Explicar los principios de visualización científica",
                "Explicar las características de las imágenes, volúmenes, escenas y objetos en tres dimensiones",
                "Diseñar un sistema de adquisición, procesamiento y análisis de imágenes"
              ],
              "units": [
                {
                  "id": "u-procesamiento-y-analisis-de-imagenes-1",
                  "num": 1,
                  "title": "Introducción: imágenes analógicas, digitales y binarias",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Áreas y tópicos del Procesamiento y Análisis de Imágenes."
                    },
                    {
                      "num": "1.2",
                      "text": "Modelos y representación de sistemas bidimensionales continuos y discretos."
                    },
                    {
                      "num": "1.3",
                      "text": "Adquisición, formación y producción de imágenes."
                    },
                    {
                      "num": "1.4",
                      "text": "Realce, restauración, transformaciones y correcciones geométricas y radiométricas."
                    },
                    {
                      "num": "1.5",
                      "text": "Ejemplos de aplicación y problemas representativos."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-y-analisis-de-imagenes-2",
                  "num": 2,
                  "title": "Matemáticas para el procesamiento y análisis de sistemas bidimensionales",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Teoría de sistemas lineales."
                    },
                    {
                      "num": "2.2",
                      "text": "Resolución analógica y discreta, errores de cuantización y discretización."
                    },
                    {
                      "num": "2.3",
                      "text": "Transformada de Fourier en 2D, filtrado espacial, convolución y filtros separables."
                    },
                    {
                      "num": "2.4",
                      "text": "Funciones de dispersión puntual (PSF). Concepto de “apertura finita”."
                    },
                    {
                      "num": "2.5",
                      "text": "Funciones de Transferencia Optica (OTF) y de Modulación (MTF)."
                    },
                    {
                      "num": "2.6",
                      "text": "Función de Densidad Espectral (SDF)."
                    },
                    {
                      "num": "2.7",
                      "text": "SDF en modelos de texturas en tejido humano."
                    },
                    {
                      "num": "2.8",
                      "text": "Fundamentos de Topología Discreta (conectividad y fronteras"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-y-analisis-de-imagenes-3",
                  "num": 3,
                  "title": "El Sistema visual humano",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Sistema y cortex visual en mamíferos superiores."
                    },
                    {
                      "num": "3.2",
                      "text": "Percepción contextual."
                    },
                    {
                      "num": "3.3",
                      "text": "MTF del sistema visual humano."
                    },
                    {
                      "num": "3.4",
                      "text": "Espacios de representación del color y aplicaciones."
                    },
                    {
                      "num": "3.5",
                      "text": "Filtrado dirigido por geometría local, filtrado anisotrópico."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-y-analisis-de-imagenes-4",
                  "num": 4,
                  "title": "Técnicas básicas de realce y análisis",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Vecindades y regiones"
                    },
                    {
                      "num": "4.2",
                      "text": "Operadores puntuales"
                    },
                    {
                      "num": "4.3",
                      "text": "Corrección Gamma, contraste y tablas de búsqueda o LUT"
                    },
                    {
                      "num": "4.4",
                      "text": "Histogramas: interpretación y modificación."
                    },
                    {
                      "num": "4.5",
                      "text": "Histogramas como Funciones de Densidad"
                    },
                    {
                      "num": "4.6",
                      "text": "Probabilística y parámetros característicos."
                    },
                    {
                      "num": "4.7",
                      "text": "Operadores vecinales"
                    },
                    {
                      "num": "4.8",
                      "text": "Manipulación de imágenes."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-y-analisis-de-imagenes-5",
                  "num": 5,
                  "title": "Restauración y filtrado",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Filtrado de ruido aditivo y homogeneización de fondo en dominio espacial"
                    },
                    {
                      "num": "5.2",
                      "text": "Técnicas en dominio de frecuencia espacial."
                    },
                    {
                      "num": "5.3",
                      "text": "Suavizamiento y de-convolución."
                    },
                    {
                      "num": "5.4",
                      "text": "Introducción a los espacios de escala."
                    },
                    {
                      "num": "5.5",
                      "text": "Corrección Fotométrica y Radiométrica"
                    },
                    {
                      "num": "5.6",
                      "text": "Corrección Geométrica (Distorsión)."
                    },
                    {
                      "num": "5.7",
                      "text": "Ruido multiplicativo (speckle ) y corrección."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-y-analisis-de-imagenes-6",
                  "num": 6,
                  "title": "Detección de bordes y extracción de contornos",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Operadores que imitan el sistema visual humano."
                    },
                    {
                      "num": "6.2",
                      "text": "Técnicas de segmentación por umbralaje local y por histograma."
                    },
                    {
                      "num": "6.2.1",
                      "text": "Gradientes orientados."
                    },
                    {
                      "num": "6.2.2",
                      "text": "Segmentación probabilística"
                    },
                    {
                      "num": "6.3",
                      "text": "Crecimiento de regiones."
                    },
                    {
                      "num": "6.4",
                      "text": "Coalescencia y separación."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-y-analisis-de-imagenes-7",
                  "num": 7,
                  "title": "Texturas",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Enfoque estructural. Operadores clásicos, síntesis y análisis espectral."
                    },
                    {
                      "num": "7.2",
                      "text": "Enfoque estadístico."
                    },
                    {
                      "num": "7.3",
                      "text": "Enfoque funcional. Caracterización en dominio de frecuencia espacial."
                    },
                    {
                      "num": "7.4",
                      "text": "Dependencia Espacial y Atributos Mediante Matrices de Coocurrencia."
                    },
                    {
                      "num": "7.5",
                      "text": "Vectores, espacios de atributos y Análisis de Componentes Principales"
                    },
                    {
                      "num": "7.6",
                      "text": "Isotropía y Coherencia. Tensor de inercia. Realce por difusión anisotrópica."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-y-analisis-de-imagenes-8",
                  "num": 8,
                  "title": "Forma y morfometría",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "8.1",
                      "text": "Principios de Morfología Matemática."
                    },
                    {
                      "num": "8.2",
                      "text": "Problemas de análisis de forma."
                    },
                    {
                      "num": "8.3",
                      "text": "Vecindades discretas en 1, 2 y 3 dimensiones y elementos estructurantes."
                    },
                    {
                      "num": "8.4",
                      "text": "Operadores básicos de erosión, dilatación y combinaciones básicas."
                    },
                    {
                      "num": "8.5",
                      "text": "Filtrado Morfológico y Granulometría."
                    },
                    {
                      "num": "8.6",
                      "text": "Segmentación de regiones de baja conectividad por separación de vertientes."
                    },
                    {
                      "num": "8.7",
                      "text": "Transformada del Eje Medio (esqueleto morfológico) y zona de influencia (SKIZ)."
                    },
                    {
                      "num": "8.8",
                      "text": "Fractales, uso e interpretaciones de las dimensiones fraccionarias."
                    },
                    {
                      "num": "8.9",
                      "text": "Introducción al reconocimiento de patrones; clasificador linear y Bayesiano."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-y-analisis-de-imagenes-9",
                  "num": 9,
                  "title": "Principios de visualización científica",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "9.1",
                      "text": "Imágenes paramétricas."
                    },
                    {
                      "num": "9.2",
                      "text": "Escalas de color y funciones de transferencia."
                    },
                    {
                      "num": "9.3",
                      "text": "Modalidades de despliegue gráfico. Imágenes, volúmenes, escenas y objetos en tres dimensiones."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-y-analisis-de-imagenes-10",
                  "num": 10,
                  "title": "Imágenes, volúmenes, escenas y objetos en tres dimensiones 150",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "10.1",
                      "text": "Representación, procesamiento, análisis y visualización,"
                    },
                    {
                      "num": "10.2",
                      "text": "Enfoque regional y estructural."
                    },
                    {
                      "num": "10.3",
                      "text": "Enfoque por fronteras discretas."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-procesamiento-y-analisis-de-imagenes-11",
                  "num": 11,
                  "title": "Sistemas de adquisición, procesamiento y análisis de imágenes",
                  "hoursT": 2,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "11.1",
                      "text": "Sensores ópticos y CCD"
                    },
                    {
                      "num": "11.2",
                      "text": "Instrumentación de adquisición, procesamiento y transmisión."
                    },
                    {
                      "num": "11.3",
                      "text": "Formatos de imágenes; especificación del formato DICOM"
                    },
                    {
                      "num": "11.4",
                      "text": "Formatos de graficación 3D. Lenguaje de Modelado de Realidad Virtual (VRML)."
                    },
                    {
                      "num": "11.5",
                      "text": "Discusión sobre paquetes comerciales y de dominio público: ImageJ, Osiris, ImagePro, Cantata-Khoros, IDL, Visilog. Eikona3D, Voxelab, Tivoli, IPCYL, VrWave, etc."
                    },
                    {
                      "num": "11.6",
                      "text": "Imágenes multiespectrales y fusión de imágenes multimodales."
                    },
                    {
                      "num": "11.7",
                      "text": "Técnicas de microscopia óptica, confocal y electrónica."
                    },
                    {
                      "num": "11.8",
                      "text": "Imagenología en Medicina Nuclear, imágenes anatómicas e imágenes funcionales."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Avinash, C. Kak. (Chief editior). Biomedical Image Analysis (special issue). Computer Vision and Image Understanding .",
                "Vol. 66, No. 2, may 1997.",
                "Bankman, Isaac (Chief editor). Handbook of Medical Imaging: Processing and Analysis . Academic Press, 2000.",
                "Beutel, J., Kundel, H. and Van Metter, Richard, editors. Handbook of Medical Imaging . Volume 1. Physics and Psychophysics. SPIE press, 2000.",
                "Bookstein, F., Morphometric Tools for Landmark Data . Geometry and Biology. Cambridge University Press. 1997.",
                "Brown, B., Smallwood, R., Barber, D. and Lawford, P. Medical Physics and Biomedical Engineering, Institute of Physics Publishing. 1999.",
                "Carpenter, R. and Robson, J.G., editors. Vision Research: A practical Guide to Laboratory Methods . Oxford University Press, 1999.",
                "Corkidi, G., Márquez, J., García, M., Díaz, S. y Graue, E., Cartographic System for Spatial Distribution Analysis of Corneal Endothelial Cells , Medical and Biological Engineering and Computing, 421-426, November 1994.",
                "Corkidi, G., Vega, L., Márquez, J., Rojas, E., Ostrovsky-Wegman, P. A Roughness Feature of Metaphase Chromosome Spreads and Nuclei for Automated Cell Proliferation Analysis . Medical and Biological Engineering and Computing. No. 38, November, 1998, pp. 679-685.",
                "Gonzalez, R. C. and Richard E. Wood. Digital Image Processing . Addison-Wesley, 1992.",
                "Goutsias, J. Lecture Notes on Image Processing and Analysis . John Hopkings University, 2001.",
                "Haralick, R. and L. Shaphiro. Computer and Robot Vision . Vol. I. Addison Wesley, 1992.",
                "Gabor, H. Geometry of Digital Spaces . Birkhäuser, 1998.",
                "Bernd, J. Digital Image Processing . Concepts, Algorithms and Scientific Appplications . Springer Verlag. 1999.",
                "Anil, J. Fundamentals of Digital Image Processing . Prentice Hall. 1996.",
                "Yongmin, K. and Horii Steven C., editors. Handbook of Medical Imaging . Volume 3. Display and PACS (Picture Archiving and Communication Systems). SPIE press, 2000.",
                "Reinhard, K. and Zamperoni Piero. Handbook of Image Processing Operators . Wiley and Sons, 1996.",
                "Kriete Andres (Edt.) Visualization in Biomedical Microscopies . Verlagsgesellschaft mhH, Germany, 1992.",
                "Kunt Murat, Granlund Goesta, Kocher Michel (edt.). Traitement numérique des images . Presses Polytechniques et Unievrsitaires Romandes. 1993.",
                "Lang Rlrich, Grave Michel. Data Structures in Scientific Visualization . En Hagen H., Müller H., Nelson G. (Edts.) Focus on Scientific Visualization, Springer Verlag, 1993, pp. 85-101.",
                "Maes Frederik. Segmentation and Registration of Multimodal Medical Images: from Theory, Implementation and Validation to a Useful Tool in Clinical Practice . PhD Thesis. Katholieke Universiteit Leuven, Belgium. 1998.",
                "López-Velázquez G, Márquez J., Ubaldo E., Corkidi G., Echeverría O., Vázquez-Nin G. Three-Dimensional Analysis of the Arrangement of Compact Chromatin in the Nucleus of G0 Rat Lymphocytes . Histochemistry and Cell Biology, 105:153-161, Springer Verlag, 1996.",
                "Márquez J., Bousquet T., Bloch I., Schmitt, F. and Grangeat, C. Construction of Human Head Models for Anthropometry and Dosimetry Studies of Hand-Held Phones . Revista de la Sociedad Mexicana de Ingeniería Biomédica. Vol. XXI, Diciembre, 2001.",
                "Márquez, J. y Schmitt, Francis. Radiometric Homogenization of the Color Images from the Visible-Human-Project Lungs for 3-D Segmentation of Blood Vessels . Computerized Medical Imaging and Graphics, - VHP Special Issue, Vol. 23, No. 3, Elsevier, June, 2000. pp. 181-191 Márquez, J. Analysis and Visualization of Three Dimensional Complex Structures: a Boundary Based Approach . PhD Thesis - Thèse doctorale (texto en inglés, 277 páginas). Dept. TSI, ENST, June 1999.",
                "Márquez, J. Développement d´un système d´analyse d´images 3D pour la microscopie électronique: Application à l´étude des noyaux des neurones dopaminergiques de la substantia nigra dans la maladie de parkinson . Mémoire de stage au Laboratoire de Médecine Expérimentale - INSERM U289, Université Créteil-Paris XII, Diplôme d´Etudes Approfondies.",
                "Pommert Andreas, Bomans Michael, Riemer Martin, Tiede Ulf, Heinz Karl, Höhne Karl Heinz. Volume Visualization in Medicine Techniques and Application. En Hagen H., Müller H., Nelson G. (Edts.) Focus on Scientific Visualization , Springer Verlag, 1993, pp. 41-71.",
                "Russ C. John. The Image Processing Handbook . Fourth Ed. CRC Press, 2002.",
                "Sonka Milan and Fitzpatrick J. Michael, editors. Handbook of Medical Imaging . Volume 2. Medical Image Processing and Image Analysis. SPIE press, 2000."
              ],
              "bibliografiaComplementariaRaw": [
                "Ewald Stoyan. Stereological Methods , Vol. 1. Practical Methods or Biological Morphometry. Academic Press 1979.",
                "Selección de artículos de revistas como: IEEE Medical Imaging, Medical & Biological Engineering & Computing Transactions on Image Processing Pattern Analysis and Machine Intelligence International Journal on Vision Neuroimaging."
              ],
              "sourcePages": [
                151,
                155
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b374",
                "b375",
                "b376",
                "b377",
                "b378",
                "b379",
                "b380",
                "b381",
                "b382",
                "b383",
                "b384",
                "b385",
                "b386",
                "b387",
                "b388",
                "b389",
                "b390",
                "b391",
                "b392",
                "b393",
                "b394",
                "b395",
                "b396",
                "b397",
                "b398",
                "b399",
                "b400",
                "b401"
              ],
              "bibliografiaComplementariaRefs": [
                "b402",
                "b403"
              ]
            },
            {
              "id": "prog-realidad-virtual",
              "slug": "realidad-virtual",
              "name": "REALIDAD VIRTUAL",
              "nameRaw": "REALIDAD VIRTUA L",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno aplicará los conceptos y métodos para desarrollar ambientes virtuales complejos y distribuidos, así como los fundamentos de los conceptos principales de realidad aumentada (RA), con un énfasis particular en las interfaces de usuario, diseño, y técnicas de la RA. Dominará conceptos avanzados para interacción en 3D, el reconocimiento de gestos, interfaces hapticas, sonido espacial, comunicación facial, reconocimiento y síntesis del habla.",
              "objetivosEspecificos": [
                "Presentar los temas básicos de realidad virtual.",
                "Crear ambientes virtuales.",
                "Realizar interaccion multimodal.",
                "Desarrollar ambientes virtuales distribuidos, asi como avatares y sistemas de comunicación facial.",
                "Dominar el concepto de vida artificial en ambientes virtuales.",
                "Manejar realidad aumentada.",
                "Desarrollar aplicaciones de la realidad virtual."
              ],
              "units": [
                {
                  "id": "u-realidad-virtual-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Conceptos básicos de ambientes virtuales"
                    },
                    {
                      "num": "1.2",
                      "text": "Hardware"
                    },
                    {
                      "num": "1.3",
                      "text": "Software"
                    },
                    {
                      "num": "1.4",
                      "text": "Aplicaciones"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-realidad-virtual-2",
                  "num": 2,
                  "title": "Creación de ambientes virtuales",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Creación de ambientes virtuales"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-realidad-virtual-3",
                  "num": 3,
                  "title": "Interacción Mulimodal",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Interacción Mulimodal"
                    },
                    {
                      "num": "3.2",
                      "text": "Captura de Movimiento"
                    },
                    {
                      "num": "3.3",
                      "text": "Reconocimiento de Gestos."
                    },
                    {
                      "num": "3.4",
                      "text": "Reconocimiento y síntesis del habla"
                    },
                    {
                      "num": "3.5",
                      "text": "Sonido Espacial"
                    },
                    {
                      "num": "3.6",
                      "text": "Dispositivos Hapticos."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-realidad-virtual-4",
                  "num": 4,
                  "title": "Ambientes Virtuales Distribuidos",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Ambientes Virtuales Distribuidos 4.2Avatares y comunicación facial."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-realidad-virtual-5",
                  "num": 5,
                  "title": "Vida Artificial en Ambientes Virtuales",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Vida Artificial en Ambientes Virtuales"
                    },
                    {
                      "num": "5.2",
                      "text": "Sensores virtuales"
                    },
                    {
                      "num": "5.3",
                      "text": "Percepción-acción"
                    },
                    {
                      "num": "5.4",
                      "text": "Autonomía"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-realidad-virtual-6",
                  "num": 6,
                  "title": "Realidad Aumentada",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Realidad Aumentada"
                    },
                    {
                      "num": "6.2",
                      "text": "Mixed Reality"
                    },
                    {
                      "num": "6.3",
                      "text": "Tracking"
                    },
                    {
                      "num": "6.4",
                      "text": "Calibración de cámara"
                    },
                    {
                      "num": "6.5",
                      "text": "Desarrollo de Ambientes de AR"
                    },
                    {
                      "num": "6.6",
                      "text": "Diseño de Interfaces."
                    },
                    {
                      "num": "6.7",
                      "text": "Evaluación de aplicaciones"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-realidad-virtual-7",
                  "num": 7,
                  "title": "Aplicaciones",
                  "hoursT": 7,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Aplicaciones"
                    },
                    {
                      "num": "7.2",
                      "text": "Teleconferencia 3D"
                    },
                    {
                      "num": "7.3",
                      "text": "Telecirugia"
                    },
                    {
                      "num": "7.4",
                      "text": "Videojuegos 3D"
                    },
                    {
                      "num": "7.5",
                      "text": "Sistemas de entrenamiento"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Mario Gutierrez, F. Vexo, Daniel Thalmann, “Stepping into Virtual Reality”, Spinger Verlag, 2008.",
                "Michael Haller,Mark Billinghurst, Bruce Thomas (Editores). “Emerging Technologies of Augmented Reality: Interfaces and Design”, IGI Global, 2006 Grigore Burdea, Philippe Coiffet, “Virtual Reality Technology”, Wiley-Interscience, 2003 Gerard Jounghyun Kim, “Designing Virtual Reality Systems:The Structured Approach”, Springer, 2005 Dengzhe Ma , Jürgen Gausemeier , Xiumin Fan , Michael Grafe , “ Virtual Reality & Augmented Reality in Industry, Springer, 2011 Doug A. Bowman , Ernst Kruijff , Joseph J. LaViola , Ivan Poupyrev, “ 3D User Interfaces: Theory and Practice”, Addison- Wesley Professional; 2004"
              ],
              "bibliografiaComplementariaRaw": [
                "Peter Mihai Antoniac, “ New User Interfaces for Mobile Devices Using Augmented Reality: Expanding the Interaction by Intuitive Gesture Recognition”, VDM Verlag Dr. Müller, 2008 Brian C. Nelson, Benjamin E. Erlandson, “Design for Learning in Virtual Worlds”, Routledge; 2012 Maiga Chang , Wu-Yuin Hwang, Ming-Puu Chen, Wolfgang Mueller, “Edutainment Technologies. Educational Games and Virtual Reality/Augmented Reality Applications: 6th International Conference on E-learning and Games, Applications, incl.",
                "Internet/Web, and HCI”, Springer 2011 Ralph Schroeder (Editor), Ann-Sofie Axelsson (Editor), “Avatars at Work and Play: Collaboration and Interaction in Shared Virtual Environments”, Springer 2010 Nadia Magnenat-Thalmann (Editor), N. Ichalkaranje (Editor),”New Advances in Virtual Humans: Artificial Intelligence Environment”, Springer, 2010"
              ],
              "sourcePages": [
                156,
                158
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b404",
                "b405"
              ],
              "bibliografiaComplementariaRefs": [
                "b406",
                "b407"
              ]
            },
            {
              "id": "prog-reconocimiento-de-patrones",
              "slug": "reconocimiento-de-patrones",
              "name": "RECONOCIMIENTO DE PATRONES",
              "nameRaw": "RECONOCIMIENTO DE PATRONES",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno será capaz de aplicar los fundamentos del reconocimiento y clasificación de patrones en general, y en la solución de problemas en procesamiento de señales e imágenes, abordando los enfoques estadístico, estructural y neuronal. Objetivos especí ficos: Al término del curso el alumno será capaz de: 1. Presentar los conceptos básicos del reconocimiento de patrones 2. Analizar el concepto de similitud 3. Definir los patrones 4. Aplicar la teoría de la decisión 5. Aplicar la máxima verosimilitud y la estimación bayesiana de parámetros 6. Construir funciones de discriminación lineal 7. Programar y analizar redes neuronales multicapas. 8. Aplicar aprendizaje no-supervisado y agrupamiento (clustering).",
              "objetivosEspecificos": [],
              "units": [
                {
                  "id": "u-reconocimiento-de-patrones-1",
                  "num": 1,
                  "title": "Introducción.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-reconocimiento-de-patrones-2",
                  "num": 2,
                  "title": "Similitud",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-reconocimiento-de-patrones-3",
                  "num": 3,
                  "title": "Patrones",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-reconocimiento-de-patrones-4",
                  "num": 4,
                  "title": "Teoría de la decisión.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-reconocimiento-de-patrones-5",
                  "num": 5,
                  "title": "Máxima verosimilitud y estimación bayesiana de parámetros",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-reconocimiento-de-patrones-6",
                  "num": 6,
                  "title": "Funciones de discriminación lineal",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-reconocimiento-de-patrones-7",
                  "num": 7,
                  "title": "Redes neuronales multicapas.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-reconocimiento-de-patrones-8",
                  "num": 8,
                  "title": "Aprendizaje no-supervisado y agrupamiento (clustering).",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Richard O. Duda, Peter E. Hart, Stork G. David. Pattern Classification . 2 Ed. John Wiley and Sons, 2001. ISBN 0–471– 05669–3. nd David G. Stork , Elad Yom-Tov . Computer Manual in MATLAB to Accompany Pattern Classification. 2 Ed. Wiley- Interscience, 2004, ISBN-10: 0471429775.",
                "Sergios Theodoridis & Konstantinos Koutroumba. Pattern Recognition, Fourth Edition, Academic Press, 2008. ISBN-10: 1597492728 Keinosuke Fukunaga, Introduction to Statistical Pattern Recognition , Second Edition, Academic Press, 1990. ISBN 0122698517 James C. Bezdek, James Keller, Raghu Krisnapuram, Nikhil Pal. Fuzzy Models and Algorithms for Pattern Recognition and nd Image Processing . Springer, 2 . edition, 2009. ISBN-10: 0387245154 Menahem Friedman & Abraham Kandel. Introduction to Pattern Recognition : Statistical, Structural, Neural and Fuzzy Logic Approaches (Series in Machine Perception and Artificial Intelligence). World Scientific Pub Co Inc., 1999. ISBN-10: 9810233124.",
                "Christopher M. Bishop, Pattern Recognition and Machine Learning (Information Science and Statistics) , Springer; 1st ed.",
                "2006. Correcc. 2nd printing edition, 2007. ISBN-10: 0387310738.",
                "Christopher M. Bishop, Neural Networks for Pattern Recognition , Oxford University Press, Oxford, 1995, ISBN 0198538642.",
                "Trevor Hastie, Robert Tibshirani, and Jerome Friedman, The Elements of Statistical Learning: Data Mining, Inference, and Prediction , Springer-Verlag, New York, 2001, ISBN-10: 0387848576.",
                "TzayY. Young & King-Sun Fu (editors). Handbook of Pattern Recognition and Image Processing, Volume 1, Academic Press, 1th edition, 1986. ISBN-10: 0127745602.",
                "TzayY. Young. Handbook of Pattern Recognition and Image Processing: Computer Vision, Volume 2 , Academic Press, 1th edition, 1994. ISBN-10: 0127745610.",
                "Luc Devroye, Lazlo Gyorfi, and Gabor Lugosi, A Probabilistic Theory of Pattern Recognition , Springer-Verlag, New York, 1996. ISBN 0387946187.",
                "Brian D. Ripley, Pattern Recognition and Neural Networks , Cambridge University Press, 1996. ISBN 0521460867."
              ],
              "bibliografiaComplementariaRaw": [
                "Rafael.C.Gonzalez and M.G.Thomason. Syntactic Pattern Recognition : An introduction . (Applied mathematics and computation ; no. 14), Addison-Wesley, 1978. ISBN-10: 0201029308.",
                "Pierre.A. Devijver and Josef. Kittler. Pattern Recognition: A Statistical Approach . Prentice Hall; First Edition, 1982. ISBN- 10: 0136542360.",
                "Richard.O. Duda and Peter.E. Hart. Pattern Classification and Scene Analysis . John Wiley & Sons; 1 edition, 1973. ISBN- 10: 0471223611.",
                "160 Robert.J Schalkoff. Pat tern Recognition Statistical, Structural and Neural Approaches , John Wiley & Sons NY. 1th edition, 1991. ISBN-10: 0471529745.",
                "Publicaciones periódicas ( revistas arbitradas, mesnuales o bimestrales ):",
                "IEEE Transactions on Pattern Analysis and Machine Intelligence. Accessible vía http://ieeexplore.ieee.org ). IEEE Computer Society, ISSN: 0162-8828.",
                "Pattern Recognition (The Journal of the Pattern Recognition Society). Accesible vía: http://www.journals.elsevier.com/pattern-recognition , Elsevier & Pergamon Press, ISSN: 0031-3203",
                "Pattern Recognition Letters ,. Accesible vía: http://www.journals.elsevier.com/pattern-recognition-letters/ , Elsevier & North- Holland. ISSN: 0167-8655",
                "IEEE International Conference on Pattern Recognition – proceedings del congreso annual (ICPRyyyy), accessible vía http://ieeexplore.ieee.org ). Pub. IEEE Computer Society (ISBN/ISSN dependen del año)."
              ],
              "sourcePages": [
                159,
                162
              ],
              "anomalies": [
                "unidad-1-sin-subtemas-en-contenido",
                "unidad-2-sin-subtemas-en-contenido",
                "unidad-3-sin-subtemas-en-contenido",
                "unidad-4-sin-subtemas-en-contenido",
                "unidad-5-sin-subtemas-en-contenido",
                "unidad-6-sin-subtemas-en-contenido",
                "unidad-7-sin-subtemas-en-contenido",
                "unidad-8-sin-subtemas-en-contenido"
              ],
              "bibliografiaBasicaRefs": [
                "b408",
                "b409",
                "b410",
                "b411",
                "b412",
                "b413",
                "b414",
                "b415",
                "b416",
                "b417"
              ],
              "bibliografiaComplementariaRefs": [
                "b418",
                "b419",
                "b420",
                "b421",
                "b422",
                "b423",
                "b424",
                "b425",
                "b426"
              ]
            },
            {
              "id": "prog-reconstruccion-tridimensional-morfo-analisis-y-visualizacion",
              "slug": "reconstruccion-tridimensional-morfo-analisis-y-visualizacion",
              "name": "RECONSTRUCCIÓN TRIDIMENSIONAL, MORFO - ANÁLISIS Y VISUALIZACIÓN CIENTÍFICA",
              "nameRaw": "RECONSTRUCCIÓN TRIDIMENSIONAL, MORFO - ANALISIS Y VISUALIZACIÓN CIENTÍFICA",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno podrá elaborar modelos computacionales, en 3d, a partir de imágenes, especialmente de técnicas de imagenologia tanto biológica y medica, como científica e industrial. También podrá emplear técnicas computacionales de visualización (despliegue) de información compleja, así como su análisis desde un punto de vista científico.",
              "objetivosEspecificos": [
                "Presentar los elementos relevantes al curso e introducir conceptos y herramientas matemáticas y Computacionales de la reconstrucción 3D y el morfo-analisis",
                "Utilizar algunos de los formatos más usados para visualización y modelos 3D, así como los sistemas comerciales y de dominio público más comunes",
                "Presentar las diferentes modalidades de imágenes en 2 y 3 dimensiones, sus características y relación con técnicas de reconstrucción y visualización",
                "Dominar los elementos del procesamiento y análisis de imágenes tridimensionales discretas y de objetos individuales en Z 3",
                "Aplicar las técnicas de reconstrucción tanto 2D como 3D a partir de proyecciones",
                "Aplicar las herramientas teóricas y computacionales para la representación, características topológicas y manejo de primitivas y objetos 3D en R 3 y en Z 3 , y cómo se emplean para procesamiento, análisis y visualización",
                "Aplicar las formas de representación visual de información y sus atributos",
                "Aplicar las técnicas de despliegue visual, navegación e iluminación",
                "Aplicar las técnicas de análisis visual, cualitativo y cuantitativo",
                "Aplicar las técnicas de alineación, corrección de distorsiones y el proceso asociado de interpolación necesario al trabajar entre espacios discretos. Aspectos morfológicos asociados y su relación con la construcción de atlas 3D."
              ],
              "units": [
                {
                  "id": "u-reconstruccion-tridimensional-morfo-analisis-y-visualizacion-1",
                  "num": 1,
                  "title": "Introducción: Información Científica y Visión Humana",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Información científica"
                    },
                    {
                      "num": "1.1.1",
                      "text": "Datos, señales, imágenes e información multidimensional"
                    },
                    {
                      "num": "1.1.2",
                      "text": "Teoría de sistemas lineales en 2D y en 3D"
                    },
                    {
                      "num": "1.1.3",
                      "text": "Error y precisión en 3D, efecto de volumen parcial"
                    },
                    {
                      "num": "1.2",
                      "text": "Visión Humana"
                    },
                    {
                      "num": "1.2.1",
                      "text": "Sistema Visual Humano"
                    },
                    {
                      "num": "1.2.2",
                      "text": "Visión en estéreo"
                    },
                    {
                      "num": "1.2.3",
                      "text": "Ciencia del Color"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-reconstruccion-tridimensional-morfo-analisis-y-visualizacion-2",
                  "num": 2,
                  "title": "Formatos y sistemas de análisis y visualización en 3D",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Formatos"
                    },
                    {
                      "num": "2.1.1",
                      "text": "Norma DICOM para datos en R n"
                    },
                    {
                      "num": "2.1.2",
                      "text": "Formato VRML 2.0 y visualizadores o browsers 3D"
                    },
                    {
                      "num": "2.2",
                      "text": "Sistemas de análisis y visualización en 3D"
                    },
                    {
                      "num": "2.2.1",
                      "text": "Sistema ImageJ del NIH de los National Institute of Health"
                    },
                    {
                      "num": "2.2.2",
                      "text": "Herramientas y Lenguajes ITK, VTK, IDL y VSL"
                    },
                    {
                      "num": "2.2.3",
                      "text": "Lenguajes y librerías avanzadas de OpenGL"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-reconstruccion-tridimensional-morfo-analisis-y-visualizacion-3",
                  "num": 3,
                  "title": "Técnicas de producción de imágenes 2D y 3D",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Técnicas"
                    },
                    {
                      "num": "3.1.1",
                      "text": "Microscopia electrónica de transmisión: cortes ultrafinos."
                    },
                    {
                      "num": "3.1.2",
                      "text": "Microscopia confocal, óptica y de fluorescencia: cortes seriados"
                    },
                    {
                      "num": "3.1.3",
                      "text": "Sistemas de percepción remota: información 3D"
                    },
                    {
                      "num": "3.1.4",
                      "text": "Imágenes de profundidad (scanner láser)"
                    },
                    {
                      "num": "3.1.5",
                      "text": "Técnicas radiográficas y de mamografía (reconstrucción pseudo-3D)"
                    },
                    {
                      "num": "3.1.6",
                      "text": "Tomografía Computarizada"
                    },
                    {
                      "num": "3.1.7",
                      "text": "Resonancia Magnética Nuclear"
                    },
                    {
                      "num": "3.1.8",
                      "text": "Imágenes de Medicina Nuclear"
                    },
                    {
                      "num": "3.1.9",
                      "text": "Volúmenes sintetizados por simulación numérica"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-reconstruccion-tridimensional-morfo-analisis-y-visualizacion-4",
                  "num": 4,
                  "title": "Procesamiento y análisis de espacios digitales en Z3",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Representaciones discretas y segmentación tridimensional en Z"
                    },
                    {
                      "num": "4.1.1",
                      "text": "Elementos de topología discreta"
                    },
                    {
                      "num": "4.1.2",
                      "text": "Voxeles, Facetas y fronteras discretas"
                    },
                    {
                      "num": "4.1.3",
                      "text": "Detección y travesía de superficies; travesía de interiores"
                    },
                    {
                      "num": "4.1.4",
                      "text": "Teorema de Oströgadsky-Gauss: aplicaciones morfométricas"
                    },
                    {
                      "num": "4.2",
                      "text": "Análisis y procesamiento morfológico tridimensional en Z"
                    },
                    {
                      "num": "4.2.1",
                      "text": "Morfometría mediante representaciones de frontera"
                    },
                    {
                      "num": "4.2.2",
                      "text": "Introducción al filtrado morfológico en 3D"
                    },
                    {
                      "num": "4.2.3",
                      "text": "Campos 3D de distancia euclidianos y aplicaciones morfológicas."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-reconstruccion-tridimensional-morfo-analisis-y-visualizacion-5",
                  "num": 5,
                  "title": "Reconstrucción 2D y 3D",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Técnicas de reconstrucción a partir de proyecciones."
                    },
                    {
                      "num": "5.1.1",
                      "text": "Reconstrucción a partir de proyecciones"
                    },
                    {
                      "num": "5.1.2",
                      "text": "Transformada de Radon"
                    },
                    {
                      "num": "5.1.3",
                      "text": "Operador de retro-proyección"
                    },
                    {
                      "num": "5.1.4",
                      "text": "Teorema de proyección"
                    },
                    {
                      "num": "5.1.5",
                      "text": "Transformada Inversa de Radón"
                    },
                    {
                      "num": "5.1.6",
                      "text": "Reconstrucción de proyecciones con ruido y dispersión puntual"
                    },
                    {
                      "num": "5.1.7",
                      "text": "Reconstrucción de Fourier"
                    },
                    {
                      "num": "5.1.8",
                      "text": "Tomografía computarizada 2D y 3D"
                    },
                    {
                      "num": "5.2",
                      "text": "Técnicas de reconstrucción mediante extracciópn de superficies"
                    },
                    {
                      "num": "5.2.1",
                      "text": "Extracción implícita de isosuperficies mediante Marching-cubes"
                    },
                    {
                      "num": "5.2.2",
                      "text": "Extracción explícita de isosuperficies mediante fronteras discretas Clase 15-16: (reposición de clase) y examen de medio semestre"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-reconstruccion-tridimensional-morfo-analisis-y-visualizacion-6",
                  "num": 6,
                  "title": "Objetos discretos",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Primitivas de representación y topología discreta"
                    },
                    {
                      "num": "6.2",
                      "text": "Poliominos, tri-voxeles, partículas, parches, membranas y capas"
                    },
                    {
                      "num": "6.3",
                      "text": "Relaciones de adyacencia en Z"
                    },
                    {
                      "num": "6.4",
                      "text": "Vecindades Euclidianas"
                    },
                    {
                      "num": "6.5",
                      "text": "Vecindades geodésicas"
                    },
                    {
                      "num": "6.6",
                      "text": "Conectividad débil"
                    },
                    {
                      "num": "6.7",
                      "text": "Complejos celulares"
                    },
                    {
                      "num": "6.8",
                      "text": "Conversiones entre R 3 y Z"
                    },
                    {
                      "num": "6.9",
                      "text": "Voxelización"
                    },
                    {
                      "num": "6.10",
                      "text": "Triangularización"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-reconstruccion-tridimensional-morfo-analisis-y-visualizacion-7",
                  "num": 7,
                  "title": "Fundamentos de la visualización científica I: Representaciones",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Representaciones por frontera"
                    },
                    {
                      "num": "7.2",
                      "text": "Representaciones por fronteras discretas (facetas y voxeles)"
                    },
                    {
                      "num": "7.3",
                      "text": "Mallados triangulares y reducción de redundancia"
                    },
                    {
                      "num": "7.4",
                      "text": "Parches superficiales, spline de Coons, splines bicúbicos, NURBS"
                    },
                    {
                      "num": "7.5",
                      "text": "Representaciones regionales"
                    },
                    {
                      "num": "7.6",
                      "text": "Transformada del Eje Medio 3D"
                    },
                    {
                      "num": "7.7",
                      "text": "Grafos atribuidos"
                    },
                    {
                      "num": "7.8",
                      "text": "Representaciones estructurales de sólidos"
                    },
                    {
                      "num": "7.9",
                      "text": "Tetrahedrización"
                    },
                    {
                      "num": "7.10",
                      "text": "Método de diferencias finitas"
                    },
                    {
                      "num": "7.11",
                      "text": "Método de elementos de frontera"
                    },
                    {
                      "num": "7.12",
                      "text": "Octrees"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-reconstruccion-tridimensional-morfo-analisis-y-visualizacion-8",
                  "num": 8,
                  "title": "Fundamentos de la visualización científica II: Despliegue",
                  "hoursT": 5,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "8.1",
                      "text": "Geometría computacional y navegación 3D"
                    },
                    {
                      "num": "8.2",
                      "text": "Transformaciones 3D y cuaternios"
                    },
                    {
                      "num": "8.3",
                      "text": "Métodos de despliegue 3D elementales,"
                    },
                    {
                      "num": "8.4",
                      "text": "Algoritmo de Bresenham 3D generalizado"
                    },
                    {
                      "num": "8.5",
                      "text": "Buffer Z, buffer A"
                    },
                    {
                      "num": "8.6",
                      "text": "Ray-tracing y ray-casting"
                    },
                    {
                      "num": "8.7",
                      "text": "Curvas paramétricas para navegación 3D"
                    },
                    {
                      "num": "8.8",
                      "text": "Modelos de iluminación y componentes"
                    },
                    {
                      "num": "8.9",
                      "text": "Métodos de radiancia"
                    },
                    {
                      "num": "8.10",
                      "text": "Pistas de tridimensionalidad, estéreo y texturas 3D"
                    },
                    {
                      "num": "8.11",
                      "text": "Primitivas de visualización Fundamentos de la visualización científica III: Análisis visual"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-reconstruccion-tridimensional-morfo-analisis-y-visualizacion-9",
                  "num": 9,
                  "title": "Fundamentos de la 162 visualización científica III: Análisis visual",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "9.1",
                      "text": "Técnicas de Análisis visual"
                    },
                    {
                      "num": "9.2",
                      "text": "Geometría computacional y navegación 3D"
                    },
                    {
                      "num": "9.3",
                      "text": "Imágenes paramétricas, escalas de color y mapeos."
                    },
                    {
                      "num": "9.4",
                      "text": "Imágenes de profundidad"
                    },
                    {
                      "num": "9.5",
                      "text": "Imágenes diferenciales y visualización de discrepancias"
                    },
                    {
                      "num": "9.6",
                      "text": "Visualización guiada por información del vector normal"
                    },
                    {
                      "num": "9.7",
                      "text": "Histogramas de coocurencia e histogramas tridimensionales"
                    },
                    {
                      "num": "9.8",
                      "text": "Imágenes de flujos y campos vectoriales"
                    },
                    {
                      "num": "9.9",
                      "text": "Imágenes tensoriales: haces nerviosos y flujos hidrodinámicos"
                    },
                    {
                      "num": "9.10",
                      "text": "Visualización de espacios paramétricos y de transiciones de fase"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-reconstruccion-tridimensional-morfo-analisis-y-visualizacion-10",
                  "num": 10,
                  "title": "Interpolación y Registro en Z3.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "10.1",
                      "text": "Técnicas de Interpolación"
                    },
                    {
                      "num": "10.2",
                      "text": "Interpolación tri-lineal e interpolación tri-cúbica."
                    },
                    {
                      "num": "10.3",
                      "text": "Interpolación morfológica y promedios morfológicos"
                    },
                    {
                      "num": "10.4",
                      "text": "Técnicas de Registro"
                    },
                    {
                      "num": "10.5",
                      "text": "Correspondencia de Puntos de Referencia y Curvas"
                    },
                    {
                      "num": "10.6",
                      "text": "Fiduciarias"
                    },
                    {
                      "num": "10.7",
                      "text": "Algoritmo ICP (Iterated Centered Points)"
                    },
                    {
                      "num": "10.8",
                      "text": "Métodos mediante campos de distancia"
                    },
                    {
                      "num": "10.9",
                      "text": "Métodos de minimización de energía y de gradiente"
                    },
                    {
                      "num": "10.10",
                      "text": "Métodos mediante invariantes geométricos"
                    },
                    {
                      "num": "10.11",
                      "text": "Métodos de corrección de deformación geométrica"
                    },
                    {
                      "num": "10.12",
                      "text": "Construcción de atlas anatómicos en medicina"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Ackerman, M.J. - - - . The Visible Human Project, National Library of Medicine, Bethesda, USA, URL: \"http://www.nlm.nih.gov\", 1995.",
                "Ehud Artzy, Gideon Frieder and Gabor T. Herman. The theory, design, implementation and evaluation of a three- dimensional surface detection algorithm. Computer Vision, Graphics and Image Processing, Vol. 15, No. 1, pp. 1-24, January, 1981.",
                "Arvo James (editor). Graphics Gems II. Academic Press, 1992.",
                "Bankman Isaac (Chief editor). Handbook of Medical Imaging: Processing and Analysis. Academic Press, 2000.",
                "Beeteson John Stuart. Visualising Magnetic Fields: Numerical Equation Solvers in Action. Academic Press, 2001.",
                "Gilles Bertrand. Simple points, topological numbers and geodesic neihgbourhoods in cubic grids. Pattern Recognition Letters, Vol. 15, pp. 1003-1011, October 1994.",
                "Beutel Jacob, Kundel Harold and Van Metter Richard, editors. Handbook of Medical Imaging. Volume 1. Physics and Psychophysics. SPIE press, 2000.",
                "Fred Bookstein. Morphometric Tools for Landmark Data. Geometry and Biology. Cambridge University Press. 1997.",
                "Dhawan, Atam P. Medical Image Analysis. Engineering in Medicine and Biology Society, IEEE Press, Wiley Interscience, 2003.",
                "Foley James, van Dam Andries, Feiner Steven, John Hughes. Computer Graphics: Principles and Practice, 3th edition C.",
                "Addison Wesley, 2003.",
                "Glassner Andrew (editor). Graphics Gems I. Academic Press, 1992.",
                "Subspace Models for the Visualization of Multidimensional Data Sets. Chapter Visualizing Large Data Sets, in Scientific Visualization - Advances and Challenges, Academic Press, pp 171-186, 1994.",
                "165 Heckbert Paul (editor). Graphics Gems IV. Academic Press, 1994.",
                "Herman Gabor. Geometry of Digital Spaces. Birkhäuser, 1998.",
                "Jain Anil. Fundamentals of Digital Image Processing. Prentice Hall. 1996.",
                "Peter R. Keller and Mary M. Keller. Visual Cues - Practical Data Visualization. IEEE Computer Society Press. 1993.",
                "Kim Yongmin and Horii Steven C., editors. Handbook of Medical Imaging. Volume 3. Display and PACS (Picture Archiving and Communication Systems). SPIE press, 2000.",
                "Kirk David (editor). Graphics Gems III. Academic Press, 1993.",
                "Klette Reinhard, Rosenfeld Azriel, Sloboda Fridrich, editors. Advances in Digital and Computational Geometry. Springer, 1998.",
                "T. Y. Kong and A. Rosenfeld. Digital topology: Introduction and survey. Computer Vision, Graphics and Image Processing, Vol. 48, No. 3, pp. 357-393, December, 1989.",
                "Kriete Andres (Edt.) Visualization in Biomedical Microscopies. VCH Verlagsgesellschaft mhH, Germany, 1992.",
                "Lang Rlrich, Grave Michel. Data Structures in Scientific Visualization. En Hagen H., Müller H., Nelson G. (Edts.) Focus on Scientific Visualization, Springer Verlag, 1993, pp. 85-101.",
                "J. Márquez, T. Bousquet, I. Bloch, F. Schmitt and C. Grangeat. Construction of Human Head Models for Anthropometry and Dosimetry Studies of Hand-Held Phones. Revista de la Sociedad Mexicana de Ingeniería Biomédica. Vol. XXI, Diciembre, 2001.",
                "Márquez J. Analysis and Visualization of Three Dimensional Complex Structures: a Boundary Based Approach. PhD Thesis",
                "Thèse doctorale (texto en inglés, 277 páginas). Dept. TSI, ENST, June 1999.",
                "Nikolaidis Nikos and Ioannis Pitas. 3-D Image Processing Algorithms. John Wiley and Sons, 2001.",
                "Paeth Alan (editor). Graphics Gems V. Academic Press, 1995.",
                "B. A. Payne and A. W. Toga. Distance field manipulation of surface models. IEEE Computer Graphics Applications, Volume 12, No. 1, pp. 65-71, 1992.",
                "Pommert Andreas, Bomans Michael, Riemer Martin, Tiede Ulf, Heinz Karl, Höhne Karl Heinz. Volume Visualization in Medicine Techniques and Application. En Hagen H., Müller H., Nelson G. (Edts.) Focus on Scientific Visualization, Springer Verlag, 1993, pp. 41-71.",
                "J.A. Sethian. Level Set Methods: Evolving Interfaces in Geometry, Fluid Mechanics, Computer Vision, and Materials Science. Cambridge University Press, 1996.",
                "Sonka Milan and Fitzpatrick J. Michael, editors. Handbook of Medical Imaging. Volume 2. Medical Image Processing and Image Analysis. SPIE press, 2000.",
                "V. Spitzer, M.J. Ackerman, A.L. Scherzinger and D. Whitlock. The Visible Human Male: A Technical Report. Journal of American Medicine Inf. Ass. Vol. 3, No. 2, pp. 118-130, 1996."
              ],
              "bibliografiaComplementariaRaw": [
                "Shreiner, David (Editor) OpenGL: Reference Manual, OpenGL: Programming Manual. 4th ed. Vers. 1.4, Addison-Wesley, NY, 2004.",
                "Toga, Arthur (Editor) Three-Dimensional Neuroimaging. Raven Press, NY, 1990.",
                "Visualization and Computer Graphics, IEEE Transactions on, (journal), 1984 - Klauss Voss. Discrete Images, Objets and Functions in Zn. Springer Verlag, Algorithmics and Combinatorics II. 1993."
              ],
              "sourcePages": [
                163,
                168
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b427",
                "b428",
                "b429",
                "b376",
                "b430",
                "b431",
                "b432",
                "b433",
                "b434",
                "b435",
                "b436",
                "b437",
                "b438",
                "b439",
                "b440",
                "b441",
                "b442",
                "b443",
                "b444",
                "b445",
                "b446",
                "b447",
                "b393",
                "b448",
                "b449",
                "b450",
                "b451",
                "b452",
                "b453",
                "b399",
                "b454",
                "b401",
                "b455"
              ],
              "bibliografiaComplementariaRefs": [
                "b456",
                "b457",
                "b458"
              ]
            },
            {
              "id": "prog-representacion-analisis-y-reconocimiento-de-forma",
              "slug": "representacion-analisis-y-reconocimiento-de-forma",
              "name": "REPRESENTACIÓN, ANÁLISIS Y RECONOCIMIENTO DE FORMA",
              "nameRaw": "REPRESENTACIÓN, ANÁLISIS Y RECONOCIMIENTO DE FORMA",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno manejará con efectividad conocimientos y habilidades técnicas avanzadas, en Representación, Análisis y Reconocimiento de Forma.",
              "objetivosEspecificos": [
                "Representar formas bidimensionales",
                "Realizar análisis de forma en 2D",
                "Realizar reconocimiento de formas 2D y medidas de similitud",
                "Representar formas 3D y medidas de similitud"
              ],
              "units": [
                {
                  "id": "u-representacion-analisis-y-reconocimiento-de-forma-1",
                  "num": 1,
                  "title": "Representación de Formas Bidimensionales",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Representación de contornos"
                    },
                    {
                      "num": "1.1.1",
                      "text": "Coordenadas cartesianas"
                    },
                    {
                      "num": "1.1.2",
                      "text": "Coordenadas polares"
                    },
                    {
                      "num": "1.1.3",
                      "text": "Polilíneas"
                    },
                    {
                      "num": "1.1.4",
                      "text": "Códigos de cadenas"
                    },
                    {
                      "num": "1.1.4.1",
                      "text": "Cadenas de Freeman"
                    },
                    {
                      "num": "1.1.4.2",
                      "text": "Cadenas de cambio de pendiente"
                    },
                    {
                      "num": "1.1.4.3",
                      "text": "Vertex Chain Code"
                    },
                    {
                      "num": "1.2",
                      "text": "Representación de regiones"
                    },
                    {
                      "num": "1.2.1",
                      "text": "Arreglos de ocupancia espacial"
                    },
                    {
                      "num": "1.2.2",
                      "text": "Quadtrees"
                    },
                    {
                      "num": "1.2.3",
                      "text": "Transformada del eje medio"
                    },
                    {
                      "num": "1.2.4",
                      "text": "Descomposición de regiones complejas"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-representacion-analisis-y-reconocimiento-de-forma-2",
                  "num": 2,
                  "title": "Análisis de Forma en 2D",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Propiedades de forma"
                    },
                    {
                      "num": "2.1.1",
                      "text": "Perímetro"
                    },
                    {
                      "num": "2.1.2",
                      "text": "Área"
                    },
                    {
                      "num": "2.1.3",
                      "text": "Excentricidad"
                    },
                    {
                      "num": "2.1.4",
                      "text": "Número de Euler"
                    },
                    {
                      "num": "2.1.5",
                      "text": "Compacidad"
                    },
                    {
                      "num": "2.1.6",
                      "text": "Compacidad discreta"
                    },
                    {
                      "num": "2.1.7",
                      "text": "Función de densidad de pendiente"
                    },
                    {
                      "num": "2.1.8",
                      "text": "Árbol de concavidad"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-representacion-analisis-y-reconocimiento-de-forma-3",
                  "num": 3,
                  "title": "Reconocimiento de formas 2D y medidas de similitud",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Máxima correlación"
                    },
                    {
                      "num": "3.2",
                      "text": "Números de forma"
                    },
                    {
                      "num": "3.3",
                      "text": "Medidas de similitud"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-representacion-analisis-y-reconocimiento-de-forma-4",
                  "num": 4,
                  "title": "Representación de formas 3D y medidas de similitud",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Representación de curvas en el espacio"
                    },
                    {
                      "num": "4.1.1",
                      "text": "Polilíneas en 3D"
                    },
                    {
                      "num": "4.1.2",
                      "text": "Código de cadenas de Freeman en 3D"
                    },
                    {
                      "num": "4.1.3",
                      "text": "Código de cadenas de cambio de dirección ortogonal"
                    },
                    {
                      "num": "4.2",
                      "text": "Representación de superficies en el espacio"
                    },
                    {
                      "num": "4.2.1",
                      "text": "3D meshes"
                    },
                    {
                      "num": "4.3",
                      "text": "Representaciones de sólidos por cilindros"
                    },
                    {
                      "num": "4.4",
                      "text": "Representaciones volumétricas"
                    },
                    {
                      "num": "4.5",
                      "text": "Medidas de similitud"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Ballard, D. H. and Brown, C. M., Computer Vision , Prentice Hall, Englewood, New Jersey, 1982.",
                "Levine, M. D., Vision in Man and Machine , McGraw-Hill Publishing Company, printed in the United States of America, 1985.",
                "González, R. C. and Wintz, P., Digital Image Processing , Addison-Wesley Publishing Company, printed in the United States of America, 1987. van Otterloo, Peter J., A Contour-Oriented Approach to Shape Analysis , Prentice Hall, New York, 1991.",
                "González, R. and Woods, R.E., Digital Image Processing , second edition, Prentice Hall, Upper Saddle River, New Jersey, 2002.",
                "Klette, R. and Rosenfeld, A., Digital Geometry , Morgan Kaufmann, San Francisco, 2004."
              ],
              "bibliografiaComplementariaRaw": [
                "González, R. C., Woods, Richard E. y Eddins, Steven L., Digital Image Processing using MATLAB , Prentice Hall, Upper Saddle River, New Jersey 07458, 2004.",
                "Revistas: Pattern Recognition Pattern Recognition Letters Image and Vision Computing Computers & Mathematics with Applications Mathematical and Computer Modelling IEEE Transactions on Pattern Analysis and Machine Intelligence"
              ],
              "sourcePages": [
                169,
                171
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b459",
                "b460",
                "b461",
                "b462",
                "b463"
              ],
              "bibliografiaComplementariaRefs": [
                "b464",
                "b465"
              ]
            },
            {
              "id": "prog-temas-selectos-de-senales-imagenes-y-ambientes-virtuales",
              "slug": "temas-selectos-de-senales-imagenes-y-ambientes-virtuales",
              "name": "TEMAS SELECTOS DE SEÑALES IMÁGENES Y AMBIENTES VIRTUALES",
              "nameRaw": "TEMAS SELECTOS DE SE Ñ ALES IMÁGENES Y AMBIENTES VIRTUALES",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Señales, Imágenes y Ambientes Virtuales"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al concluir el curso el alumno será capaz de aplicar las técnicas y conocimientos de un tema especializado y avanzado del procesamiento digital de señales, imágenes y ambientes virtuales en computadora.",
              "objetivosEspecificos": [
                "Al concluir un curso de temas selectos el alumno:",
                "Presentará y analizará los fundamentos teóricos del mismo.",
                "Aplicara las técnicas de algún tema avanzado y actual del procesamiento digital de señales, imágenes y ambientes virtuales en computadora."
              ],
              "units": [
                {
                  "id": "u-temas-selectos-de-senales-imagenes-y-ambientes-virtuales-1",
                  "num": 1,
                  "title": "Fundamentos teóricos",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-temas-selectos-de-senales-imagenes-y-ambientes-virtuales-2",
                  "num": 2,
                  "title": "Métodos y técnicas de 24 aplicación",
                  "hoursT": null,
                  "hoursP": null,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [],
              "bibliografiaComplementariaRaw": [],
              "sourcePages": [
                172,
                173
              ],
              "anomalies": [
                "unidad-1-sin-subtemas-en-contenido",
                "unidad-2-sin-subtemas-en-contenido",
                "bibliografia-basica-vacia"
              ],
              "bibliografiaBasicaRefs": [],
              "bibliografiaComplementariaRefs": []
            },
            {
              "id": "prog-teoria-de-la-informacion",
              "slug": "teoria-de-la-informacion",
              "name": "TEORÍA DE LA INFORMACIÓN",
              "nameRaw": "TEORÍA DE LA INFORMACIÓN",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno manejará con efectividad las herramientas teóricas para analizar y diseñar los canales de comunicaciones y la codificación de señales, para la transmisión de la información.",
              "objetivosEspecificos": [
                "Al termino del curso el alumno será capaz de:",
                "Dominar definiciones y fundamentos de la teoría de la información para codificación de señales.",
                "Dominar las fuentes y canales de información.",
                "Dominar la codificación de la información.",
                "Dominar la transmisión de mensajes confiables a través de canales no confiables."
              ],
              "units": [
                {
                  "id": "u-teoria-de-la-informacion-1",
                  "num": 1,
                  "title": "Información y su medida",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Nociones básicas de información. Transmisión de la información."
                    },
                    {
                      "num": "1.1.1",
                      "text": "Origen de la teoría de la información."
                    },
                    {
                      "num": "1.1.2",
                      "text": "Postulados en torno a la información."
                    },
                    {
                      "num": "1.1.3",
                      "text": "Representación de la información mediante lenguajes usuales."
                    },
                    {
                      "num": "1.1.4",
                      "text": "Representación alfabética."
                    },
                    {
                      "num": "1.1.5",
                      "text": "Transmisión de la información: terminología."
                    },
                    {
                      "num": "1.1.6",
                      "text": "Modelo de un sistema de transmisión de la información."
                    },
                    {
                      "num": "1.2",
                      "text": "Medida de la cantidad de información en el caso discreto"
                    },
                    {
                      "num": "1.2.1",
                      "text": "Propiedades de la entropía."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-teoria-de-la-informacion-2",
                  "num": 2,
                  "title": "Fuentes y canales de información",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Fuentes de información discretas de memoria nula."
                    },
                    {
                      "num": "2.1.1",
                      "text": "Introducción: terminología."
                    },
                    {
                      "num": "2.1.2",
                      "text": "Concepto de fuente de información."
                    },
                    {
                      "num": "2.1.3",
                      "text": "Fuentes discretas de memoria nula, descripción y suministro de información y redundancia de una fuente."
                    },
                    {
                      "num": "2.2",
                      "text": "Fuentes de información discretas con memoria."
                    },
                    {
                      "num": "2.2.1",
                      "text": "Fuentes discretas con memoria: fuentes de Markov."
                    },
                    {
                      "num": "2.2.2",
                      "text": "Cadenas o procesos de Markov."
                    },
                    {
                      "num": "2.2.3",
                      "text": "Ergodicidad."
                    },
                    {
                      "num": "2.2.4",
                      "text": "Redundancia de una fuente con memoria."
                    },
                    {
                      "num": "2.3",
                      "text": "Canales de información discretos."
                    },
                    {
                      "num": "2.3.1",
                      "text": "Introducción."
                    },
                    {
                      "num": "2.3.2",
                      "text": "Definición de un canal."
                    },
                    {
                      "num": "2.3.3",
                      "text": "Canal discreto sin memoria."
                    },
                    {
                      "num": "2.3.4",
                      "text": "Canal discreto con memoria."
                    },
                    {
                      "num": "2.3.5",
                      "text": "Representación probabilística de un canal."
                    },
                    {
                      "num": "2.3.6",
                      "text": "Extensión de un canal."
                    },
                    {
                      "num": "2.3.7",
                      "text": "Propiedades de la información mutua."
                    },
                    {
                      "num": "2.4",
                      "text": "Parámetros asociados a un canal discreto."
                    },
                    {
                      "num": "2.4.1",
                      "text": "Capacidad de un canal discreto sin perturbaciones, transmisión de la información y capacidad."
                    },
                    {
                      "num": "2.4.2",
                      "text": "Canales sin ruido."
                    },
                    {
                      "num": "2.4.3",
                      "text": "Teorema fundamental de los canales sin ruido."
                    },
                    {
                      "num": "2.4.4",
                      "text": "Capacidad de un canal discreto perturbado, tipos de canales, capacidad de un canal uniforme, canal binario simétrico y canal binario con anulaciones."
                    },
                    {
                      "num": "2.4.5",
                      "text": "Cálculo general de la capacidad del canal."
                    },
                    {
                      "num": "2.4.6",
                      "text": "Redundancia y rendimiento de un canal discreto."
                    },
                    {
                      "num": "2.4.7",
                      "text": "Teorema fundamental de la codificación de los canales perturbados."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-teoria-de-la-informacion-3",
                  "num": 3,
                  "title": "Codificación de la información",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Propiedades de los códigos."
                    },
                    {
                      "num": "3.1.1",
                      "text": "Definición y terminología."
                    },
                    {
                      "num": "3.1.2",
                      "text": "Clasificación de los códigos."
                    },
                    {
                      "num": "3.1.3",
                      "text": "Códigos de decodificación única."
                    },
                    {
                      "num": "3.2",
                      "text": "Codificación de la información para canales sin perturbaciones"
                    },
                    {
                      "num": "3.2.1",
                      "text": "Longitud media de una palabra código, límite inferior de la longitud media de una palabra código, capacidad, eficiencia y redundancia de un código y códigos óptimos."
                    },
                    {
                      "num": "3.2.2",
                      "text": "Teorema de codificación de los canales sin ruidos: primer teorema de Shannon."
                    },
                    {
                      "num": "3.2.3",
                      "text": "Código binario de Huffman."
                    },
                    {
                      "num": "3.3",
                      "text": "Codificación de la información para canales con perturbaciones, códigos detectores y correctores de errores."
                    },
                    {
                      "num": "3.3.1",
                      "text": "Códigos detectores y correctores de errores."
                    },
                    {
                      "num": "3.3.2",
                      "text": "Clasificación de los códigos."
                    },
                    {
                      "num": "3.3.3",
                      "text": "Códigos bloque."
                    },
                    {
                      "num": "3.3.4",
                      "text": "Representación matricial de las palabras de código."
                    },
                    {
                      "num": "3.3.5",
                      "text": "Matriz generatriz."
                    },
                    {
                      "num": "3.3.6",
                      "text": "Matriz de control."
                    },
                    {
                      "num": "3.3.7",
                      "text": "Codificación de los códigos bloque."
                    },
                    {
                      "num": "3.3.8",
                      "text": "Decodificación de los códigos bloque."
                    },
                    {
                      "num": "3.3.9",
                      "text": "Probabilidad de error de los códigos bloque."
                    },
                    {
                      "num": "3.3.10",
                      "text": "Códigos geométricos o de control generalizado de paridad: código de Hamming."
                    },
                    {
                      "num": "3.3.11",
                      "text": "Código de Hamming corrector de un error."
                    },
                    {
                      "num": "3.3.12",
                      "text": "Código de Hamming corrector de un error y detector de errores dobles."
                    },
                    {
                      "num": "3.3.13",
                      "text": "Estudio del código (7,4)."
                    },
                    {
                      "num": "3.3.14",
                      "text": "Formulación del caso general."
                    },
                    {
                      "num": "3.4",
                      "text": "Códigos cíclicos"
                    },
                    {
                      "num": "3.4.1",
                      "text": "Palabras código de un código cíclico"
                    },
                    {
                      "num": "3.4.2",
                      "text": "Generación de las palabras código."
                    },
                    {
                      "num": "3.4.3",
                      "text": "Formación de los correctores."
                    },
                    {
                      "num": "3.4.4",
                      "text": "Especificación de las palabras código por las raíces del polinomio generador."
                    },
                    {
                      "num": "3.4.5",
                      "text": "Polinomio minimal."
                    },
                    {
                      "num": "3.4.6",
                      "text": "Polinomio generador de un código cíclico."
                    },
                    {
                      "num": "3.4.7",
                      "text": "Polemonio ortogonal de un código cíclico."
                    },
                    {
                      "num": "3.4.8",
                      "text": "Raíces del polinomio generador."
                    },
                    {
                      "num": "3.4.9",
                      "text": "Matriz de control."
                    },
                    {
                      "num": "3.4.10",
                      "text": "Corrección de errores."
                    },
                    {
                      "num": "3.4.11",
                      "text": "Propiedades de la matriz de control."
                    },
                    {
                      "num": "3.4.12",
                      "text": "Los códigos B.C.H. y de Reed-Solomon."
                    },
                    {
                      "num": "3.4.13",
                      "text": "Circuitos codificadores y decodificadores polinomios."
                    },
                    {
                      "num": "3.4.14",
                      "text": "Codificación por circuitos de división."
                    },
                    {
                      "num": "3.5",
                      "text": "Códigos convolucionales"
                    },
                    {
                      "num": "3.5.1",
                      "text": "Definición de parámetros y propiedades"
                    },
                    {
                      "num": "3.5.2",
                      "text": "Construcción del codificador, circuito"
                    },
                    {
                      "num": "3.5.3",
                      "text": "Árbol y enrejado ?trellis? asociados"
                    },
                    {
                      "num": "3.5.4",
                      "text": "Función de transferencia"
                    },
                    {
                      "num": "3.5.5",
                      "text": "Algoritmo de decodificación de Viterbi"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-teoria-de-la-informacion-4",
                  "num": 4,
                  "title": "Mensajes confiables y canales no confiables",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Mensajes confiables transmitidos por canales no confiables."
                    },
                    {
                      "num": "4.1.1",
                      "text": "Introducción."
                    },
                    {
                      "num": "4.1.2",
                      "text": "Principios generales de la codificación y decodificación."
                    },
                    {
                      "num": "4.1.3",
                      "text": "Mensajes confiables y canales no confiables."
                    },
                    {
                      "num": "4.1.4",
                      "text": "Relación entre la probabilidad de error y la equivocación."
                    },
                    {
                      "num": "4.1.5",
                      "text": "Regla óptima y regla de verosimilitud."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Morelos - Zaragoza, Robert H., The Art of Error Correcting Coding , J. Wiley & Sons, c2006.",
                "Blahut, Richard E., Principles and practice of information theory, Reading , Massachusetts: Addison-Wesley, c1987.",
                "Blahut, Richard E., Theory and practice of error control codes , Reading, Massachusetts: Addison-Wesley, c1983."
              ],
              "bibliografiaComplementariaRaw": [
                "Hamming, Richard, Coding and Information Theory , Englewood Cliffs, New Jersey: Prentice Hall, 1986 Michelson, Arnold M., Error-control techniques for digital communication , New York: J. Wiley & Sons, c1985"
              ],
              "sourcePages": [
                174,
                177
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b466",
                "b467",
                "b468"
              ],
              "bibliografiaComplementariaRefs": [
                "b469"
              ]
            },
            {
              "id": "prog-teoria-de-la-informacion-y-la-codificacion",
              "slug": "teoria-de-la-informacion-y-la-codificacion",
              "name": "TEORÍA DE LA INFORMACIÓN Y LA CODIFICACIÓN",
              "nameRaw": "TEORIA DE LA INFORMACIÓN Y LA CODIFICACIÓN",
              "sectionId": "optativas",
              "campoId": "siav",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Redes y Seguridad en Cómputo"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno será capaz de analizar y aplicar conocimientos y habilidades técnicas avanzadas en Teoría de la Información y la Codificación.",
              "objetivosEspecificos": [
                "Analizar los códigos lineales por bloque",
                "Analizar los códigos duales y su distribución de pesos",
                "Analizar los códigos cíclicos",
                "Presentar los conceptos de criptografía",
                "Analizar y aplicar DES e IDEA como un algoritomo de cifrado por bloques"
              ],
              "units": [
                {
                  "id": "u-teoria-de-la-informacion-y-la-codificacion-1",
                  "num": 1,
                  "title": "Códigos lineales por bloque",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Introducción"
                    },
                    {
                      "num": "1.2",
                      "text": "La estructura de los códigos lineales por bloques"
                    },
                    {
                      "num": "1.3",
                      "text": "Descripción matricial de los códigos lineales por bloque"
                    },
                    {
                      "num": "1.4",
                      "text": "Códigos de Hamming"
                    },
                    {
                      "num": "1.5",
                      "text": "Códigos perfectos y quasi-perfectos"
                    },
                    {
                      "num": "1.6",
                      "text": "Códigos de Reed-Muller"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-teoria-de-la-informacion-y-la-codificacion-2",
                  "num": 2,
                  "title": "Códigos duales y su distribución de pesos",
                  "hoursT": 10,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Códigos no-lineales: códigos de Hadamard"
                    },
                    {
                      "num": "2.2",
                      "text": "Distribución de pesos de un código"
                    },
                    {
                      "num": "2.3",
                      "text": "Identidades y teoremas de MacWilliams"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-teoria-de-la-informacion-y-la-codificacion-3",
                  "num": 3,
                  "title": "Códigos cíclicos",
                  "hoursT": 10,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Un poco sobre estructuras algebraicas (anillos y campos)"
                    },
                    {
                      "num": "3.2",
                      "text": "Descripción po linomial de los códigos cíclicos"
                    },
                    {
                      "num": "3.3",
                      "text": "Descripción matricial de los códigos cíclicos"
                    },
                    {
                      "num": "3.4",
                      "text": "Códigos de Hamming como códigos cíclicos"
                    },
                    {
                      "num": "3.5",
                      "text": "Códigos cíclicos correctores de doble error"
                    },
                    {
                      "num": "3.6",
                      "text": "Códigos de Golay y BCH"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-teoria-de-la-informacion-y-la-codificacion-4",
                  "num": 4,
                  "title": "Criptografía",
                  "hoursT": 10,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Sistemas de cifrado de llave secreta y pública"
                    },
                    {
                      "num": "4.2",
                      "text": "Conceptos generales"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-teoria-de-la-informacion-y-la-codificacion-5",
                  "num": 5,
                  "title": "DES e IDEA como un algoritmos de cifrado por bloques",
                  "hoursT": 10,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "El Data Encryption Standard (DES)"
                    },
                    {
                      "num": "5.2",
                      "text": "Secuencia de generación de llaves"
                    },
                    {
                      "num": "5.3",
                      "text": "Cifrado y descifrado"
                    },
                    {
                      "num": "5.4",
                      "text": "El International Data Encryption Algorithm (IDEA)"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "The Theory of Error - Correcting Codes, F.J. MacWilliams, N.J.A. Sloane. North - Holland, Amsterdam, The Netherlands, 1977.",
                "A First Course in Coding Theory, Raymond Hill. Oxford University Press, 1991.",
                "Coding and Information Theory, Richard W. Hamming. Prentice Hall, 1986 ."
              ],
              "bibliografiaComplementariaRaw": [
                "Theory and practice of error control codes, Richard E. Blahut. Addison-Wesley, 1983.",
                "Foundations of coding - theory and applications of error-correcting codes with an introduction to cryptography and information theory, Jiri Adamek. John Wiley and sons, 1991.",
                "Finite Fiels, Lidl R. Niederreiter H. Cambridge Univ. Press, 1983."
              ],
              "sourcePages": [
                178,
                180
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b470",
                "b471",
                "b472"
              ],
              "bibliografiaComplementariaRefs": [
                "b473",
                "b474",
                "b291"
              ]
            }
          ]
        },
        {
          "id": "tc",
          "name": "Teoría de la computación",
          "programs": [
            {
              "id": "prog-campos-finitos",
              "slug": "campos-finitos",
              "name": "CAMPOS FINITOS",
              "nameRaw": "CAMPOS FINITOS",
              "sectionId": "optativas",
              "campoId": "tc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Teoría de la Computación"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno conocerá la estructura de los campos finitos y podrá resolver los problemas relacionados a la codificación con corrector de errores de señales en canales con ruido aleatorio.",
              "objetivosEspecificos": [
                "Aplicar los métodos de construcción de los campos",
                "Describir la estructura del campo finito",
                "Aplicar los métodos básicos de teoría de polinomios",
                "Describir algunas aplicaciones de la teoría de campos finitos a la teoría de códigos"
              ],
              "units": [
                {
                  "id": "u-campos-finitos-1",
                  "num": 1,
                  "title": "Construcción de los campos",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Algoritmo de Euclides"
                    },
                    {
                      "num": "1.2",
                      "text": "Elementos invertible y elementos no reducibles"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-campos-finitos-2",
                  "num": 2,
                  "title": "Estructura del campo finito",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Raíces de polinomios"
                    },
                    {
                      "num": "2.2",
                      "text": "Elementos primitivos"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-campos-finitos-3",
                  "num": 3,
                  "title": "Polinomios sobre un campo finito",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Polinomios de una variable"
                    },
                    {
                      "num": "3.1.1",
                      "text": "División con resto"
                    },
                    {
                      "num": "3.1.2",
                      "text": "Polinomios no reducibles"
                    },
                    {
                      "num": "3.2",
                      "text": "Polinomios de dos variables"
                    },
                    {
                      "num": "3.2.1",
                      "text": "División con resto"
                    },
                    {
                      "num": "3.2.2",
                      "text": "Nociones básicas de geometría algebraica."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-campos-finitos-4",
                  "num": 4,
                  "title": "Aplicaciones a la teoría de códigos",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Códigos - BCH como subcódigos de Hamming"
                    },
                    {
                      "num": "4.2",
                      "text": "Códigos-BCH como códigos polinomiales"
                    },
                    {
                      "num": "4.3",
                      "text": "Corrección de errores-BCH (ecuación fundamental)"
                    },
                    {
                      "num": "4.4",
                      "text": "Corrección de errores-BCH (un algoritmo)"
                    },
                    {
                      "num": "4.5",
                      "text": "Códigos de Reed-Solomon"
                    },
                    {
                      "num": "4.6",
                      "text": "Límites de códigos"
                    },
                    {
                      "num": "4.7",
                      "text": "Códigos de Goppa clásicos."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Pretzel, O., Error-correcting codes and finite fields , Clarendon Press, Oxford, 1998.",
                "San Ling, Chaoping Xing, Coding theory: a first course , Cambridge University, Cambridge, 2004.",
                "Rudolf Lidl, Harald, Introduction to finite fields and their applications , Cambridge University, Cambridge, 1986.",
                "Rudolf Lidl, Harald Niederreiter, Finite fields , Cambridge University, New York, 1983.",
                "San Ling, Chaoping Xing, Coding Theory (a first course) , Cambridge University Press, Cambridge, 2004.",
                "R. Lidl, H. Niederreiter, Introduction to finite fields and their applications (revised edition) , Cambridge University Press, Cambridge, 1994.",
                "R. Lidl, H. Niederreiter, Finite fields , Cambridge University Press, Cambridge, 1997."
              ],
              "bibliografiaComplementariaRaw": [
                "Moreno, Carlos J., Algebraic curves over finite fields , Cambridge University, Cambridge, 1991."
              ],
              "sourcePages": [
                181,
                182
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b475",
                "b476",
                "b477",
                "b478",
                "b479",
                "b480",
                "b481"
              ],
              "bibliografiaComplementariaRefs": [
                "b482"
              ]
            },
            {
              "id": "prog-geometria-computacional",
              "slug": "geometria-computacional",
              "name": "GEOMETRÍA COMPUTACIONAL",
              "nameRaw": "GEOMETRIA COMPUTACIONAL",
              "sectionId": "optativas",
              "campoId": "tc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Teoría de la Computación"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno manejará con efectividad conocimientos y habilidades técnicas avanzadas en Geometría Computacional.",
              "objetivosEspecificos": [
                "Presentar los conceptos básicos de la geometría computacional",
                "Analizar el cierre convexo de un conjunto de puntos en R2",
                "Analizar las intersecciones entre segmentos de rectas",
                "Analizar la triangulación de polígonos",
                "Aplicar la programación lineal",
                "Analizar la búsqueda de rangos ortogonales",
                "Analizar la localización de puntos",
                "Construir y analizar los diagramas de Voronoi",
                "Dominar los conceptos de proximidad: variantes y generalizaciones",
                "Presentar algunos resultados importantes de geometría discreta"
              ],
              "units": [
                {
                  "id": "u-geometria-computacional-1",
                  "num": 1,
                  "title": "Introducción",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Definiciones Generales."
                    },
                    {
                      "num": "1.2",
                      "text": "Estructuras de datos."
                    },
                    {
                      "num": "1.3",
                      "text": "Preliminares Geométricos."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-geometria-computacional-2",
                  "num": 2,
                  "title": "Cierre Convexo de un conjunto de puntos en R2",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Cota mínima."
                    },
                    {
                      "num": "2.2",
                      "text": "Algoritmo de Graham."
                    },
                    {
                      "num": "2.3",
                      "text": "Algoritmo de Jarvis."
                    },
                    {
                      "num": "2.4",
                      "text": "Algoritmos usando divide y venceras."
                    },
                    {
                      "num": "2.5",
                      "text": "Algoritmos dinámicos."
                    },
                    {
                      "num": "2.6",
                      "text": "Extensiones y variantes."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-geometria-computacional-3",
                  "num": 3,
                  "title": "Intersecciones entre segmentos de rectas.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Detección."
                    },
                    {
                      "num": "3.2",
                      "text": "Lista doblemente conexa de aristas."
                    },
                    {
                      "num": "3.3",
                      "text": "Calculando el traslape de dos subdivisiones."
                    },
                    {
                      "num": "3.4",
                      "text": "Barrido Topológico."
                    },
                    {
                      "num": "3.5",
                      "text": "Ordenando pendientes en 0(n 2)."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-geometria-computacional-4",
                  "num": 4,
                  "title": "Triangulación de polígonos.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Vigilancia y triangulaciones."
                    },
                    {
                      "num": "4.2",
                      "text": "Dividiendo un polígono en piezas monótonas."
                    },
                    {
                      "num": "4.3",
                      "text": "Triangulando un polígono monótono."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-geometria-computacional-5",
                  "num": 5,
                  "title": "Programación lineal.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "La geometría de amoldado."
                    },
                    {
                      "num": "5.2",
                      "text": "Intersección de semiplanos."
                    },
                    {
                      "num": "5.3",
                      "text": "Circulo contenedor de radio mínimo."
                    },
                    {
                      "num": "5.4",
                      "text": "Programación lineal incremental"
                    },
                    {
                      "num": "5.5",
                      "text": "Programación lineal aleatoria."
                    },
                    {
                      "num": "5.6",
                      "text": "Programación lineal en dimensiones superiores."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-geometria-computacional-6",
                  "num": 6,
                  "title": "Búsqueda de rangos ortogonales.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Búsqueda en una dimensión."
                    },
                    {
                      "num": "6.2",
                      "text": "Árboles Kd"
                    },
                    {
                      "num": "6.3",
                      "text": "Árboles de rangos."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-geometria-computacional-7",
                  "num": 7,
                  "title": "Localización de puntos.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Localización de un punto en una subdivisión plana."
                    },
                    {
                      "num": "7.2",
                      "text": "Método de bandas."
                    },
                    {
                      "num": "7.3",
                      "text": "Método de cadena."
                    },
                    {
                      "num": "7.4",
                      "text": "Método trapezoidal."
                    },
                    {
                      "num": "7.5",
                      "text": "Algoritmo incremental aleatorio."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-geometria-computacional-8",
                  "num": 8,
                  "title": "Diagramas de Voronoi.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "8.1",
                      "text": "Definición y propiedades básicas."
                    },
                    {
                      "num": "8.2",
                      "text": "Construyendo el diagrama de Voronoi."
                    },
                    {
                      "num": "8.3",
                      "text": "Cota mínima."
                    },
                    {
                      "num": "8.4",
                      "text": "Aplicaciones."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-geometria-computacional-9",
                  "num": 9,
                  "title": "Proximidad: Variantes y Generalizaciones.",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "9.1",
                      "text": "Par de puntos más cercanos."
                    },
                    {
                      "num": "9.2",
                      "text": "Par de puntos más lejanos."
                    },
                    {
                      "num": "9.3",
                      "text": "Árboles generadores mínimos euclideanos."
                    },
                    {
                      "num": "9.4",
                      "text": "Triangulaciones planas."
                    },
                    {
                      "num": "9.5",
                      "text": "Triangulación glotona."
                    },
                    {
                      "num": "9.6",
                      "text": "Diagramas de Voronoi de orden superior."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-geometria-computacional-10",
                  "num": 10,
                  "title": "Algunos resultados importantes de geometría discreta.",
                  "hoursT": 12,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "10.1",
                      "text": "Ham Sandwich."
                    },
                    {
                      "num": "10.2",
                      "text": "Erdös - Szekers. Temas extras. Se impartirán algunos temas selectos, que cubrirán resultados rele - vantes y recientes en Geometría Computacional."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "M. de Berg, M. van Kreveld, M. Overmars, 0. Schwarzkopf. Computational Geometry (3rd ed.), Springer Verlag, Berlin, 2008.",
                "Jean-Daniel Boissonnat and Mariette Yvinec. Algorithmic Geometry Cambridge Uni¬versity Press, 1998.",
                "Herbert Edelsbrunner. Algorithms in Combinatorial Geometry, EATCS Monographs in Computer Science 10, Springer Verlag, 1987 F. P. Preparata and M. I. Shamos. Computational Geometry: An Introduction. Springer-Verlag, New York, NY, 1985."
              ],
              "bibliografiaComplementariaRaw": [
                "Joseph O’Rourke. Computational Geometry in C Cambridge University Press, second edition, 1998.",
                "Handbook of Computational Geometry. Edited by J.-R. Sack and J. Urrutia.",
                "North-Holland, Amsterdam, 2000. x+ 1027+148 pp. ISBN: 0-444-82537-1."
              ],
              "sourcePages": [
                183,
                185
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b483",
                "b484",
                "b485"
              ],
              "bibliografiaComplementariaRefs": [
                "b486",
                "b487",
                "b488"
              ]
            },
            {
              "id": "prog-logica-matematica",
              "slug": "logica-matematica",
              "name": "LÓGICA MATEMÁTICA",
              "nameRaw": "LÓGICA MATEMÁTICA",
              "sectionId": "optativas",
              "campoId": "tc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Teoría de la Computación",
                "Inteligencia Artificial"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno conocerá con profundidad una familia de lógicas no clásicas, las modales y las temporales, y su aplicación a problemas en la computación (en especial en la modelación de sistemas y la inteligencia artificial) y en la filosofía.",
              "objetivosEspecificos": [
                "Presentar los aspectos pricipales de la lógica clásica",
                "Dominar la lógica modal",
                "Dominar aspectos del tiempo lineal y el tiempo ramificado",
                "Dominar la lógica epistémica",
                "Dominar la lógica dinámica",
                "Dominar la fusión entre lógica dinámica y epistémica"
              ],
              "units": [
                {
                  "id": "u-logica-matematica-1",
                  "num": 1,
                  "title": "Lógica clásica: breve resumen",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Lenguajes formales: sintaxis y semántica."
                    },
                    {
                      "num": "1.2",
                      "text": "Cálculo de proposiciones."
                    },
                    {
                      "num": "1.3",
                      "text": "Cálculo de predicados."
                    },
                    {
                      "num": "1.4",
                      "text": "¿Por qué lógica clásica?"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-logica-matematica-2",
                  "num": 2,
                  "title": "Lógica modal",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Operadores de necesidad y posibilidad"
                    },
                    {
                      "num": "2.2",
                      "text": "Semántica de mundos posibles"
                    },
                    {
                      "num": "2.3",
                      "text": "Cálculo de predicados y lógica modal"
                    },
                    {
                      "num": "2.4",
                      "text": "Sistemas axiomáticos"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-logica-matematica-3",
                  "num": 3,
                  "title": "Tiempo lineal y tiempo ramificado",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Sintaxis de la lógica temporal"
                    },
                    {
                      "num": "3.2",
                      "text": "Semántica de la lógica temporal"
                    },
                    {
                      "num": "3.3",
                      "text": "Algunas aplicaciones"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-logica-matematica-4",
                  "num": 4,
                  "title": "Lógica epistémica",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "El conocimiento como operador modal"
                    },
                    {
                      "num": "4.2",
                      "text": "Semántica del conocimiento"
                    },
                    {
                      "num": "4.3",
                      "text": "Conocimiento común y conocimiento personal: ¿Es así en el mundo real?"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-logica-matematica-5",
                  "num": 5,
                  "title": "Lógica dinámica",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Las acciones como operadores modales"
                    },
                    {
                      "num": "5.2",
                      "text": "Las acciones como intermediarias entre estados"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-logica-matematica-6",
                  "num": 6,
                  "title": "Lógica dinámica y epistémica: fusión",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Dos tipos de operadores modales"
                    },
                    {
                      "num": "6.2",
                      "text": "Semántica de acciones y de conocimiento"
                    },
                    {
                      "num": "6.3",
                      "text": "Revisión de creencias"
                    },
                    {
                      "num": "6.4",
                      "text": "Modelos de comunicación y cognición basados en interacciones"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "S. Abramsky Dov Gabbay, and T.S.E. Maibaum, edi¬tors. Handbook of Logic in Computer Science, volume 1. Oxford University Press, 1992.",
                "Brian F. Chellas. Modal logic: An introduction. Cam¬bridge University Press, 1980.",
                "D. Harel, D. Kozen, and J. Tiuryn. Dynamic Lo¬gic. Foundations of Computing Series. The MIT Press, 2000.",
                "E. Mendelson. Introduction to Mathematical Logic. Van Nostrand, 1979"
              ],
              "bibliografiaComplementariaRaw": [
                "Colin Stirling. Modal and temporal logic. In Abramsky et al. [op. cit.].",
                "Johan van Benthem. Dynamic logic for belief revision. Journal of Applied Non-Classical Logics, 17(2), 2007."
              ],
              "sourcePages": [
                186,
                187
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b489",
                "b490",
                "b491",
                "b080"
              ],
              "bibliografiaComplementariaRefs": [
                "b492",
                "b493"
              ]
            },
            {
              "id": "prog-representacion-de-conocimientos-simbolicos-y-distribuidos",
              "slug": "representacion-de-conocimientos-simbolicos-y-distribuidos",
              "name": "REPRESENTACIÓN DE CONOCIMIENTOS SIMBÓLICOS Y DISTRIBUIDOS",
              "nameRaw": "REPRESENTACIÓN DE CONOCIMIENTOS SIMBÓLICOS Y DISTRIBUIDOS",
              "sectionId": "optativas",
              "campoId": "tc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Inteligencia Artificial"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "El alumno aplicará los posibles métodos de representación de conocimientos para sistemas de inteligencia artificial.",
              "objetivosEspecificos": [
                "Presentar los modelos de ambiente basados en conocimientos.",
                "Describir los sistemas de conocimiento simbólicos.",
                "Describir los sistemas de conocimiento distribuidos.",
                "Dominar los métodos de implementación de sistemas de conocimiento en redes neuronales.",
                "Dominar la presentación distribuida de conocimientos.",
                "Presentar el algoritmo básico del funcionamiento de la red.",
                "Aplicar ejemplos prácticos de redes neuronales multicapas."
              ],
              "units": [
                {
                  "id": "u-representacion-de-conocimientos-simbolicos-y-distribuidos-1",
                  "num": 1,
                  "title": "Sistemas de conocimiento y modelos de ambiente real",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Para que sirven modelos de ambiente real."
                    },
                    {
                      "num": "1.2",
                      "text": "Que incluyen modelos de ambiente real."
                    },
                    {
                      "num": "1.3",
                      "text": "Los tipos de conocimientos (las reglas generales, los ejemplos etc.)"
                    },
                    {
                      "num": "1.4",
                      "text": "Los métodos de adquisición de conocimientos."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-representacion-de-conocimientos-simbolicos-y-distribuidos-2",
                  "num": 2,
                  "title": "Sistemas de conocimientos simbólicos",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Representación de objetos y propiedades"
                    },
                    {
                      "num": "2.2",
                      "text": "Representación de relaciones."
                    },
                    {
                      "num": "2.3",
                      "text": "Las reglas de inferencia basadas en lógica de predicados. Problemas de contradicciones y de similitud."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-representacion-de-conocimientos-simbolicos-y-distribuidos-3",
                  "num": 3,
                  "title": "Sistemas de conocimiento distribuidos",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Representación de objetos y propiedades"
                    },
                    {
                      "num": "3.2",
                      "text": "Representación de relaciones"
                    },
                    {
                      "num": "3.3",
                      "text": "Las reglas de inferencia basadas en conjuntos"
                    },
                    {
                      "num": "3.4",
                      "text": "Contradicciones, calculación de similitud."
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-representacion-de-conocimientos-simbolicos-y-distribuidos-4",
                  "num": 4,
                  "title": "Realización de sistemas de conocimiento simbólico y distribuido en redes neuronales.",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Implementación de sistemas simbólicos en redes semánticas y en redes neuronales."
                    },
                    {
                      "num": "4.2",
                      "text": "Implementación de sistemas distribuidos en"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-representacion-de-conocimientos-simbolicos-y-distribuidos-5",
                  "num": 5,
                  "title": "Redes neuronales con organización de conjuntos",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Los elementos de teoría de los redes neuronales con organización de conjuntos"
                    },
                    {
                      "num": "5.2",
                      "text": "Estructura de campos"
                    },
                    {
                      "num": "5.3",
                      "text": "Redes neuronales multicapas"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-representacion-de-conocimientos-simbolicos-y-distribuidos-6",
                  "num": 6,
                  "title": "Implementación en software e investigación de las propiedades de redes neuronales",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Esquema general del cálculo de actividades"
                    },
                    {
                      "num": "6.2",
                      "text": "Conjuntos neuronales. Organización preliminar de la redes"
                    },
                    {
                      "num": "6.3",
                      "text": "Codificación estocástica"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-representacion-de-conocimientos-simbolicos-y-distribuidos-7",
                  "num": 7,
                  "title": "Algunos ejemplos de redes neuronales multicapas",
                  "hoursT": 8,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Control de movimiento del robot de transporte de amplio propósito"
                    },
                    {
                      "num": "7.2",
                      "text": "Robots “TAIR”, “Niño”"
                    },
                    {
                      "num": "7.3",
                      "text": "Aplicaciones en visión por computadora."
                    },
                    {
                      "num": "7.4",
                      "text": "Micro fabricas automatizadas."
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "Wasserman Philip D. Neural Computing: Theory and practice, Van Nostrand Reinhold, Inc., 1989.",
                "Amosov N.M., Baidyk T.N., Goltsev A.D., Kasatkin A.M., Kasatkina L.M., Kussul E.M., Rachkovskij D.A.",
                "Neurocomputadoras y Robots Inteligentes. Redacción de Amosov N.M., Naukova Dumka, Kiev, 1991, pp.272.",
                "Bi bliografía Complementaría: Hecht-Nielsen R. Neurocomputing. Addison-Wesley Publishing Company, 1991.",
                "Revistas: IEEE Transactions on Neural Networks Pattern Recognition Image and Vision Computing"
              ],
              "bibliografiaComplementariaRaw": [],
              "sourcePages": [
                188,
                190
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b494",
                "b495",
                "b496",
                "b497",
                "b498"
              ],
              "bibliografiaComplementariaRefs": []
            },
            {
              "id": "prog-temas-selectos-de-teoria-de-la-computacion",
              "slug": "temas-selectos-de-teoria-de-la-computacion",
              "name": "TEMAS SELECTOS DE TEORÍA DE LA COMPUTACIÓN",
              "nameRaw": "TEMAS SELECTOS DE TEORIA DE LA COMPUTACIÓN",
              "sectionId": "optativas",
              "campoId": "tc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Teoría de la Computación"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al concluir un curso de temas selectos, los alumnos serán capaces de aplicar las técnicas y conocimientos de un tema especializado y avanzado de la teoría de la computación.",
              "objetivosEspecificos": [
                "Al concluir un curso de temas selectos el alumno:",
                "Presentará y analizará los fundamentos teóricos del mismo",
                "Aplicara las técnicas de algún tema avanzado y actual de la teoría de la computación."
              ],
              "units": [
                {
                  "id": "u-temas-selectos-de-teoria-de-la-computacion-1",
                  "num": 1,
                  "title": "Fundamentos teóricos",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                },
                {
                  "id": "u-temas-selectos-de-teoria-de-la-computacion-2",
                  "num": 2,
                  "title": "Métodos y técnicas de aplicación",
                  "hoursT": 24,
                  "hoursP": 0,
                  "subtopics": [],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [],
              "bibliografiaComplementariaRaw": [],
              "sourcePages": [
                191,
                192
              ],
              "anomalies": [
                "unidad-1-sin-subtemas-en-contenido",
                "unidad-2-sin-subtemas-en-contenido",
                "bibliografia-basica-vacia"
              ],
              "bibliografiaBasicaRefs": [],
              "bibliografiaComplementariaRefs": []
            },
            {
              "id": "prog-verificacion-de-modelos",
              "slug": "verificacion-de-modelos",
              "name": "VERIFICACIÓN DE MODELOS",
              "nameRaw": "VERIFICACIÓN DE MODELOS",
              "sectionId": "optativas",
              "campoId": "tc",
              "caracter": "optativa",
              "priority": 3,
              "informativo": false,
              "campos": [
                "Teoría de la Computación"
              ],
              "credits": 6,
              "hoursWeek": 3,
              "hoursSemester": 48,
              "hoursTeoria": 3,
              "hoursPractica": 0,
              "objetivoGeneral": "Al final del curso el alumno será capaz de aplicar los conceptos fundamentales de verificación de modelos, así como temas más avanzados. La primera mitad del curso será en forma tradicional (exposición concentrada en el profesor) y la segunda será tipo seminario (exposición por parte de los alumnos). La verificación de modelos (\"model checking\") es quizás la técnica formal más importante en el diseño de sistemas discretos complejos (sus inventores ganaron el premio Turing en 2007). Actualmente, por ejemplo, es inconcebible el diseño de circuitos integrados sin la verificación de modelos. Se ha empleado también en el diseño de sistemas concurrentes, programas imperativos, modelos de redes genéticas, robots y sistemas multi-agentes.",
              "objetivosEspecificos": [
                "Analizar los conceptos básicos de la verificación de modelos.",
                "Aplicar la verificación para la lógica de tiempo ramificado (CTL).",
                "Analizar la formalización de sistemas y propiedades.",
                "Presentar temas avanzados de la verificación de modelos.",
                "Realizar la verificación de sistemas asíncronos (Reducción de orden parcial).",
                "Aplicar la verificación acotada.",
                "Aplicar la verificación para lógicas híbridas.",
                "Aplicar la verificación de sistemas multi-agentes.",
                "Aplicar la verificación probabilística."
              ],
              "units": [
                {
                  "id": "u-verificacion-de-modelos-1",
                  "num": 1,
                  "title": "Introducción a la verificación de modelos",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "1.1",
                      "text": "Lógicas temporales"
                    },
                    {
                      "num": "1.2",
                      "text": "Lógica de tiempo lineal (LTL)"
                    },
                    {
                      "num": "1.3",
                      "text": "Lógica de tiempo ramificado (CTL)"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-verificacion-de-modelos-2",
                  "num": 2,
                  "title": "Verificación para la lógica de tiempo ramificado (CTL)",
                  "hoursT": 15,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "2.1",
                      "text": "Algoritmo de etiquetamiento"
                    },
                    {
                      "num": "2.2",
                      "text": "Equidad"
                    },
                    {
                      "num": "2.3",
                      "text": "Puntos fijos"
                    },
                    {
                      "num": "2.4",
                      "text": "Cálculo mu y CTL*"
                    },
                    {
                      "num": "2.5",
                      "text": "Complejidad de verificación CTL"
                    },
                    {
                      "num": "2.6",
                      "text": "Diagramas binarios de decisión"
                    },
                    {
                      "num": "2.7",
                      "text": "Verificación simbólica"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-verificacion-de-modelos-3",
                  "num": 3,
                  "title": "Formalización de sistemas y propiedades",
                  "hoursT": 6,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "3.1",
                      "text": "Formalización de sistemas por medio de módulos"
                    },
                    {
                      "num": "3.2",
                      "text": "Formalización de propiedades"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-verificacion-de-modelos-4",
                  "num": 4,
                  "title": "Temas más avanzados",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "4.1",
                      "text": "Verificación para la lógica de tiempo lineal (LTL)"
                    },
                    {
                      "num": "4.2",
                      "text": "Autómatas sobre cadenas infinitas (de Büchi)"
                    },
                    {
                      "num": "4.3",
                      "text": "Alternancia"
                    },
                    {
                      "num": "4.4",
                      "text": "Autómatas alternantes de Büchi"
                    },
                    {
                      "num": "4.5",
                      "text": "Verificación para LTL"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-verificacion-de-modelos-5",
                  "num": 5,
                  "title": "Verificación de sistemas asíncronos (Reducción de orden parcial)",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "5.1",
                      "text": "Independencia e invisibilidad"
                    },
                    {
                      "num": "5.2",
                      "text": "Reducción de orden parcial para LTL-X"
                    },
                    {
                      "num": "5.3",
                      "text": "Conjuntos amplios"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-verificacion-de-modelos-6",
                  "num": 6,
                  "title": "Verificación acotada",
                  "hoursT": 4,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "6.1",
                      "text": "Satisfactibilidad booleana (SAT)"
                    },
                    {
                      "num": "6.2",
                      "text": "Seguridad como SAT"
                    },
                    {
                      "num": "6.3",
                      "text": "Vitalidad como SAT"
                    },
                    {
                      "num": "6.4",
                      "text": "Al - goritmo para SAT"
                    },
                    {
                      "num": "6.5",
                      "text": "Verificador"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-verificacion-de-modelos-7",
                  "num": 7,
                  "title": "Verificación para lógicas hibridas",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "7.1",
                      "text": "Lógicas hibridas"
                    },
                    {
                      "num": "7.2",
                      "text": "CTL hibrido,"
                    },
                    {
                      "num": "7.4",
                      "text": "Verificador"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-verificacion-de-modelos-8",
                  "num": 8,
                  "title": "Verificación de sistemas multi-agentes",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "8.1",
                      "text": "ATL (Alternating-time Temporal Logic)"
                    },
                    {
                      "num": "8.2",
                      "text": "Verificador"
                    }
                  ],
                  "state": "temario"
                },
                {
                  "id": "u-verificacion-de-modelos-9",
                  "num": 9,
                  "title": "Verificación probabilística",
                  "hoursT": 3,
                  "hoursP": 0,
                  "subtopics": [
                    {
                      "num": "9.1",
                      "text": "Cadenas de Markov y procesos de decisión de Markov"
                    },
                    {
                      "num": "9.2",
                      "text": "PCTL"
                    },
                    {
                      "num": "9.3",
                      "text": "Verificadores"
                    }
                  ],
                  "state": "temario"
                }
              ],
              "bibliografiaBasicaRaw": [
                "M. Huth y M. Ryan, Logic in Computer Science,2nd Edition,Cambridge, 2004.",
                "E.M. Clarke, O. Grumberg y D.A. Peled, Model Checking , MIT Press, 1999."
              ],
              "bibliografiaComplementariaRaw": [
                "B. Bérard, M. Bidoit, A. Finkel, F. Laroussinie, A Petit. L. Petrucci y Ph. Schonoebelen, Systems and Software Verification, Springer, 2001.",
                "Christel Baier y Joost-Pieter Katoen, Principles of Model Checking, MIT Press, 2008"
              ],
              "sourcePages": [
                193,
                196
              ],
              "anomalies": [],
              "bibliografiaBasicaRefs": [
                "b499",
                "b500"
              ],
              "bibliografiaComplementariaRefs": [
                "b501",
                "b502"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "investigacion",
      "name": "Actividades académicas de investigación (informativas)",
      "priority": 99,
      "informativo": true,
      "programs": [
        {
          "id": "prog-seminario-de-orientacion",
          "slug": "seminario-de-orientacion",
          "name": "SEMINARIO DE ORIENTACIÓN",
          "nameRaw": "SEMINARIO DE ORIENTACION",
          "sectionId": "investigacion",
          "campoId": null,
          "caracter": "obligatoria",
          "priority": 99,
          "informativo": true,
          "campos": [
            "Teoría de la Computación",
            "Ingeniería de Software y Bases de Datos",
            "Inteligencia Artificial",
            "Computación Científica",
            "Señales, Imágenes y Ambientes Virtuales",
            "Redes y Seguridad en Cómputo"
          ],
          "credits": 0,
          "hoursWeek": null,
          "hoursSemester": null,
          "hoursTeoria": null,
          "hoursPractica": null,
          "objetivoGeneral": "El alumno conocerá la información y aspectos generales sobre los distintos campos de conocimiento que se cultivan en el Programa. Las actividades de este seminario podrán incluir conferencias, talleres, cursos cortos, y serán impartidas por tutores, profesores invitados, profesionales y exalumnos.",
          "objetivosEspecificos": [
            "Al finalizar el seminario, el alumno será capaz de:",
            "Elegir su campo de conocimiento."
          ],
          "units": [
            {
              "id": "u-seminario-de-orientacion-1",
              "num": 1,
              "title": "Seminario de introducción a la ciencia e ingeniería de la - - computación",
              "hoursT": null,
              "hoursP": null,
              "subtopics": [
                {
                  "num": "1.1",
                  "text": "Seminario de ingeniería de software"
                },
                {
                  "num": "1.2",
                  "text": "Seminario de inteligencia artificial"
                },
                {
                  "num": "1.3",
                  "text": "Seminario de computación científica"
                },
                {
                  "num": "1.4",
                  "text": "Seminario de señales imágenes y ambientes virtuales"
                },
                {
                  "num": "1.5",
                  "text": "Seminario de redes y seguridad en cómputo"
                },
                {
                  "num": "1.6",
                  "text": "Seminario de teoría de la computación"
                }
              ],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "Específica de cada proyecto de investigación"
          ],
          "bibliografiaComplementariaRaw": [
            "Específica de cada proyecto de investigación"
          ],
          "sourcePages": [
            197,
            198
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b503"
          ],
          "bibliografiaComplementariaRefs": [
            "b503"
          ]
        },
        {
          "id": "prog-seminario-de-investigacion-i",
          "slug": "seminario-de-investigacion-i",
          "name": "SEMINARIO DE INVESTIGACIÓN I",
          "nameRaw": "SEMINARIO DE INVESTIGACION I",
          "sectionId": "investigacion",
          "campoId": null,
          "caracter": "obligatoria",
          "priority": 99,
          "informativo": true,
          "campos": [
            "Teoría de la Computación",
            "Ingeniería de Software y Bases de Datos",
            "Inteligencia Artificial",
            "Computación Científica",
            "Señales, Imágenes y Ambientes Virtuales",
            "Redes y Seguridad en Cómputo"
          ],
          "credits": 6,
          "hoursWeek": 3,
          "hoursSemester": 48,
          "hoursTeoria": 3,
          "hoursPractica": 0,
          "objetivoGeneral": "El alumno seleccionará su opción de titulación de forma razonada, entenderá la metodología de trabajo asociada a esa forma y defenderá su propuesta de graduación ante un subcomité de evaluación.",
          "objetivosEspecificos": [
            "De acuerdo a la modalidad de graduación: -Para graduación por tesis, por artículo en revista indexada, por examen general de conocimientos y por candidatura al grado de doctor. El alumno elaborará una propuesta preliminar de un tema de investigación (con el aval de su tutor), incluyendo título, objetivo, revisión bibliográfica básica, descripción de resultados esperados, y calendario de actividades (con una duración de entre 6 y 9 meses). -Para graduación por práctica profesional. El alumno elaborará (con el aval de una institución receptora y de su tutor) un documento en el que se defina el título de la actividad a desarrollar, objetivo, problema a resolver, revisión bibliográfica básica, descripción de resultados esperados, y calendario de actividades (con una duración de entre 6 y 9 meses)."
          ],
          "units": [
            {
              "id": "u-seminario-de-investigacion-i-1",
              "num": 1,
              "title": "Trabajo de investigación 48 0",
              "hoursT": null,
              "hoursP": null,
              "subtopics": [],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "Especifica de cada proyecto de investigación"
          ],
          "bibliografiaComplementariaRaw": [
            "198 Especifica de cada proyecto de investigación"
          ],
          "sourcePages": [
            199,
            200
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b503"
          ],
          "bibliografiaComplementariaRefs": [
            "b504"
          ]
        },
        {
          "id": "prog-coloquio-de-investigacion-i",
          "slug": "coloquio-de-investigacion-i",
          "name": "COLOQUIO DE INVESTIGACIÓN I",
          "nameRaw": "COLOQUIO DE INVESTIGACION I",
          "sectionId": "investigacion",
          "campoId": null,
          "caracter": "obligatoria",
          "priority": 99,
          "informativo": true,
          "campos": [
            "Teoría de la Computación",
            "Ingeniería de Software y Bases de Datos",
            "Inteligencia Artificial",
            "Computación Científica",
            "Señales, Imágenes y Ambientes Virtuales",
            "Redes y Seguridad en Cómputo"
          ],
          "credits": 0,
          "hoursWeek": null,
          "hoursSemester": null,
          "hoursTeoria": null,
          "hoursPractica": null,
          "objetivoGeneral": "El alumno presentará y defenderá en un coloquio abierto, en presencia de una comisión de tutores, una propuesta de investigación de nivel maestría.",
          "objetivosEspecificos": [
            "De acuerdo a la modalidad de graduación: -Para graduación por tesis, por artículo en revista indexada, por examen general de conocimientos y por candidatura al grado de doctor. El alumno elaborará una propuesta preliminar de un tema de investigación (con el aval de su tutor), incluyendo título, objetivo, revisión bibliográfica básica, descripción de resultados esperados, y calendario de actividades (con una duración de entre 6 y 9 meses). -Para graduación por práctica profesional. El alumno elaborará (con el aval de una institución receptora y de su tutor) un documento en el que se defina el título de la actividad a desarrollar, objetivo, problema a resolver, revisión bibliográfica básica, descripción de resultados esperados, y calendario de actividades (con una duración de entre 6 y 9 meses)."
          ],
          "units": [
            {
              "id": "u-coloquio-de-investigacion-i-1",
              "num": 1,
              "title": "Propuesta de investigación - -",
              "hoursT": null,
              "hoursP": null,
              "subtopics": [],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "Especifica de cada proyecto de investigación"
          ],
          "bibliografiaComplementariaRaw": [
            "Especifica de cada proyecto de investigación"
          ],
          "sourcePages": [
            201,
            202
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b503"
          ],
          "bibliografiaComplementariaRefs": [
            "b503"
          ]
        },
        {
          "id": "prog-seminario-de-investigacion-ii",
          "slug": "seminario-de-investigacion-ii",
          "name": "SEMINARIO DE INVESTIGACIÓN II",
          "nameRaw": "SEMIN ARIO DE INVESTIGACION II",
          "sectionId": "investigacion",
          "campoId": null,
          "caracter": "optativa",
          "priority": 99,
          "informativo": true,
          "campos": [
            "Teoría de la Computación",
            "Ingeniería de Software y Bases de Datos",
            "Inteligencia Artificial",
            "Computación Científica",
            "Señales, Imágenes y Ambientes Virtuales",
            "Redes y Seguridad en Cómputo"
          ],
          "credits": 12,
          "hoursWeek": 6,
          "hoursSemester": 96,
          "hoursTeoria": 6,
          "hoursPractica": 0,
          "objetivoGeneral": "El alumno elaborará un protocolo de investigación detallado con revisión bibliográfica completa, metodología, resultados preliminares y calendario de actividades. El alumno demostrará un entendimiento profundo del objeto de estudio.",
          "objetivosEspecificos": [
            "El alumno será capaz de proponer soluciones a su problema de estudio, y presentará resultados parciales obtenidos durante el semestre."
          ],
          "units": [
            {
              "id": "u-seminario-de-investigacion-ii-1",
              "num": 1,
              "title": "Trabajo de investigación 96 0",
              "hoursT": null,
              "hoursP": null,
              "subtopics": [],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "Especifica de cada proyecto de investigación"
          ],
          "bibliografiaComplementariaRaw": [
            "Especifica de cada proyecto de investigación"
          ],
          "sourcePages": [
            203,
            204
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b503"
          ],
          "bibliografiaComplementariaRefs": [
            "b503"
          ]
        },
        {
          "id": "prog-coloquio-de-investigacion-ii",
          "slug": "coloquio-de-investigacion-ii",
          "name": "COLOQUIO DE INVESTIGACIÓN II",
          "nameRaw": "COLOQUIO DE INVESTIGACION II",
          "sectionId": "investigacion",
          "campoId": null,
          "caracter": "optativa",
          "priority": 99,
          "informativo": true,
          "campos": [
            "Teoría de la Computación",
            "Ingeniería de Software y Bases de Datos",
            "Inteligencia Artificial",
            "Computación Científica",
            "Señales, Imágenes y Ambientes Virtuales",
            "Redes y Seguridad en Cómputo"
          ],
          "credits": 0,
          "hoursWeek": null,
          "hoursSemester": null,
          "hoursTeoria": null,
          "hoursPractica": null,
          "objetivoGeneral": "El alumno presentará y defenderá un protocolo de investigación detallado con revisión bibliográfica completa, metodología, resultados preliminares y calendario de actividades. El alumno demostrará un entendimiento profundo de su objeto de estudio.",
          "objetivosEspecificos": [
            "El alumno presentará soluciones a su problema de estudio, y defenderá su propuesta metodológica y sus resultados parciales."
          ],
          "units": [
            {
              "id": "u-coloquio-de-investigacion-ii-1",
              "num": 1,
              "title": "Coloquio de investigación - -",
              "hoursT": null,
              "hoursP": null,
              "subtopics": [],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [
            "Especifica de cada proyecto de investigación"
          ],
          "bibliografiaComplementariaRaw": [
            "Especifica de cada proyecto de investigación"
          ],
          "sourcePages": [
            205,
            206
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [
            "b503"
          ],
          "bibliografiaComplementariaRefs": [
            "b503"
          ]
        },
        {
          "id": "prog-seminario-para-la-obtencion-del-grado",
          "slug": "seminario-para-la-obtencion-del-grado",
          "name": "SEMINARIO PARA LA OBTENCIÓN DEL GRADO",
          "nameRaw": "SEMINARI O PARA LA OBTENCION DEL GRADO",
          "sectionId": "investigacion",
          "campoId": null,
          "caracter": "obligatoria",
          "priority": 99,
          "informativo": true,
          "campos": [
            "Teoría de la Computación",
            "Ingeniería de Software y Bases de Datos",
            "Inteligencia Artificial",
            "Computación Científica",
            "Señales, Imágenes y Ambientes Virtuales",
            "Redes y Seguridad en Cómputo"
          ],
          "credits": 0,
          "hoursWeek": 3,
          "hoursSemester": 48,
          "hoursTeoria": 3,
          "hoursPractica": 0,
          "objetivoGeneral": "El alumno concluirá, bajo la supervisión de su tutor principal, todas las actividades, del proyecto de investigación o práctica profesional, así como la redacción del documento correspondiente a la forma de graduación. Los alumnos que hayan solicitado el examen general de conocimientos como forma de graduación, deberán concluir el procedimiento descrito en las normas operativas del Programa.",
          "objetivosEspecificos": [
            "Al concluir el seminario el alumno:",
            "Concluirá el desarrollo de su proyecto de investigación o practica profesional aprobado para graduación.",
            "Concluirá la redacción del documento correspondiente a su forma de graduación"
          ],
          "units": [
            {
              "id": "u-seminario-para-la-obtencion-del-grado-1",
              "num": 1,
              "title": "Proyecto de graduación",
              "hoursT": 24,
              "hoursP": 0,
              "subtopics": [],
              "state": "temario"
            },
            {
              "id": "u-seminario-para-la-obtencion-del-grado-2",
              "num": 2,
              "title": "Documento de graduación",
              "hoursT": 24,
              "hoursP": 0,
              "subtopics": [],
              "state": "temario"
            }
          ],
          "bibliografiaBasicaRaw": [],
          "bibliografiaComplementariaRaw": [
            "Especifica de cada proyecto de investigación"
          ],
          "sourcePages": [
            207,
            208
          ],
          "anomalies": [],
          "bibliografiaBasicaRefs": [],
          "bibliografiaComplementariaRefs": [
            "b503"
          ]
        }
      ]
    }
  ]
};
