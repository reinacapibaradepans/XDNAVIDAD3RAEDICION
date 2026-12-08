export const diagoTarot=[
['Tu intuición sabe el chisme, pero faltan pruebas','Una conversación puede cambiar el lore','Escucha antes de activar código escalera'],
['Estás brillando, criatura','Se viene una oportunidad para lucirte','Tú eres el premio, no mendigues atención'],
['Tienes ganas de sorprender a alguien','Quizá llegue un detalle inesperado','Regala cariño sin esperar indirectas'],
['Necesitas chocolatada y cero drama','Se viene una charla con mucho potencial','Gus gus, primero descansa'],
['Estás sobrepensando un mensaje de dos palabras','Algo confuso podría aclararse','No conviertas cada historia en una indirecta'],
['Yalazaaaaa, puro desarrollo de personaje','Un plan improvisado podría ser épico','Que viva el rock, pero con responsabilidad'],
['No sabes si vas a la reunión o al chisme','Puede aparecer buena compañía','Pregunta sin inventarte señales'],
['Tu esfuerzo merece corona','Puede llegar un reconocimiento','Celebra también a tus patas'],
['Tienes ganas de hacerte notar','Quizá aparezca una invitación','Manda ese mensaje sin veinte borradores'],
['Andas en modo cariñito','Puede haber un abrazo memorable','Pregunta primero, criatura'],
['Tu grupo tiene potencial de sitcom','Una anécdota volverá al chat','Escribe a tu pata favorito'],
['Ya toca cerrar una temporada','Se abre una oportunidad distinta','No recicles dramas'],
['Hay chispa y ganas de aventura','Quizá surja un plan inesperado','Coquetea con respeto'],
['Tu humor está en modo premium','El chat puede ponerse legendario','Que el meme no humille a nadie'],
['Tienes más opciones que indirectas','Una decisión podría cambiar tu día','Elige sin depender de un visto'],
['Hoy mereces celebrar algo','Puede aparecer un pequeño logro','No minimices tu esfuerzo'],
['Hay ganas de romance, yalazaaaaa','Quizá tengas una conversación bonita','No confundas amabilidad con coqueteo'],
['Tu energía pide rock','Puede salir un plan divertido','Invita a tus patas'],
['Estás avanzando aunque no parezca','Una tarea difícil podría hacerse más llevadera','Pide ayuda, no todo es código escalera'],
['Tu casi algo ocupa demasiado espacio mental','Podría aparecer una nueva ilusión','Haz planes también para ti'],
['Tu curiosidad anda desatada','Tal vez descubras un detalle divertido','No inventes chismes sobre terceros'],
['Yalazaaaaa, estás a un mensaje de iniciar una aventura','Un plan improvisado puede ser el inicio del chisme','Lánzate con cabeza, no con quince indirectas'],
['Tienes labia de sobra, criatura','Una buena conversación puede abrir puertas','Usa tu encanto sin vender humo'],
['Estás en pausa esperando un visto','Mirar las cosas desde otro ángulo puede ayudarte','Suelta el drama, no tu dignidad'],
['Hoy toca poner límites, hasta al casi algo','Puede aparecer una oportunidad de liderar','Que viva el rock, pero organiza al equipo'],
['Gus gus, ya huele a integración','Puede haber una noche memorable','Disfruta sin presionar a nadie']];
const romance=['Yalazaaaaa, la bola ve posibilidades, no capturas de WhatsApp.','Hay química imaginaria y falta iniciativa. Habla con respeto.','Código escalera en observación: no confundas miraditas con promesas.','Tu casi algo necesita comunicación, no otra indirecta.','Gus gus… la bola no lee mentes, criatura.'];
const study=['La bola recomienda menos scroll y más repaso.','Que viva el rock, pero entrega el informe primero.','El universo no hace tu TIF, criatura.'];
const social=['Se viene potencial de anécdota, prepara la chocolatada.','Código escalera: procede con humor y respeto.','Que viva el rock y que nadie quede fuera.'];
const general=['Yalazaaaaa, hasta la bola necesita contexto.','Gus gus… respuesta misteriosa, no sentencia del destino.','Las estrellas dicen que pruebes sin sobrepensar.','El oráculo está chismoso, pero no inventa pruebas.'];
export function diagoReplies(q){return /pareja|crush|amor|beso|ex\b|gusta|ligar|enamor|extraña|escrib|novi/i.test(q)?romance:/examen|semestre|curso|nota|estudi|aprobar|tif/i.test(q)?study:/fiesta|integraci|cendii|chisme|rock|amig/i.test(q)?social:general;}
export const diagoHoroscope=[...romance,...study,...social,...general];
