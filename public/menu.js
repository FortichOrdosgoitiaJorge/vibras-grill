/* ==========================================================================
   VIBRAS GRILL · CONFIGURACIÓN Y CARTA
   Este es el ÚNICO archivo que normalmente hay que editar.
   - Precios: cambia el número después de  p:   (sin puntos: 22000 = $22.000)
   - Opciones con precio distinto: v:[...] son las opciones y pr:[...] sus precios, en el mismo orden
   - Plato destacado en "Para antojarse": agrega  f:1
   - Foto de un plato: sube la imagen a la carpeta public/ y agrega  img:"nombre.jpg"
   Revisa que cada línea termine en coma y que no se borren llaves { } ni corchetes [ ].
   ========================================================================== */

window.CONFIG = {
  // WhatsApp que recibe los pedidos: 57 + celular, sin espacios ni "+"
  WHATSAPP: "573234632125",
  // Llave o número de cuenta para transferencias (se muestra junto al QR de pago)
  llavePago: "[LLAVE O NÚMERO DE LA CUENTA]",
  // true = muestra la etiqueta "Versión demo" arriba. Ponlo en false al entregar.
  demo: true
};

/* Grupos de la carta (g) y prefijo para el mensaje (pre) */
window.GROUPS = {inicio:"Para compartir", rapida:"Comida rápida", fuertes:"Platos fuertes", bebidas:"Bebidas"};
window.MENU = [
 {id:"entradas", t:"Entradas", g:"inicio", items:[
  {n:"Pincho", p:6000, d:"Papas al vapor, salsas, chorizo o butifarra.", o:{t:"Elige tu proteína", v:["Chorizo","Butifarra"]}},
  {n:"Canastica de Patacón", p:18000, d:"Canasticas de patacón con el relleno que prefieras.", o:{t:"Elige el relleno", v:["Atún","Carne","Pollo"]}}]},
 {id:"picadas", t:"Picadas", g:"inicio", items:[
  {n:"Picada", p:25000, d:"Para compartir (o no).", o:{t:"¿Para cuántos?", v:["1 persona","2 personas","4 personas"], pr:[25000,42000,65000]}},
  {n:"Picada Salvaje 2p", p:50000, d:"3 carnes, papa a la francesa, chorizo, lechuga y patacón.", f:1}]},
 {id:"salchipapa", t:"Salchipapa", g:"rapida", pre:"Salchipapa", items:[
  {n:"Sencilla", p:13000, d:"Lechuga, papa a la francesa, salchicha, ripio de papa, queso, salsas."},
  {n:"Suiza", p:20000, d:"Papa a la francesa, lechuga, cebolla, salchicha suiza, queso costeño, ripio de papa, butifarra, salsas."},
  {n:"Delirion", p:20000, d:"Papa a la francesa, pollo desmechado, maicito, salsas de la casa, queso, lechuga."},
  {n:"Free", p:20000, d:"Papa a la francesa, carne desmechada en BBQ, guacamole, salsa de la casa."},
  {n:"Ranchera", p:17000, d:"Papa a la francesa, salchichón cervecero, butifarra, salchicha ranchera, ripio de papa, lechuga, queso, salsas."},
  {n:"Papas del Amor", np:1, p:22000, d:"Papas crocantes con pollo crispy, queso fundido, tocineta y salsa especial (humo).", f:1},
  {n:"Desgranado", np:1, p:25000, d:"Papa a la francesa, pollo, cerdo, butifarra, chorizo, maíz, queso gratinado, lechuga, cebolla, ripio de papa."},
  {n:"Tenders", np:1, p:15000, d:"Tenders de pollo con salsa.", o:{t:"Elige el acompañante", v:["Papa a la francesa","Bastones de yuca"]}}]},
 {id:"hamburguesas", t:"Hamburguesas", g:"rapida", pre:"Hamburguesa", items:[
  {n:"Sencilla", p:17000, d:"Papa a la francesa, lechuga, carne, tomate, cebolla."},
  {n:"Especial", p:22000, d:"Papa a la francesa, lechuga, carne, tomate, cebolla, tocineta, jamón, chicharrón, cebolla caramelizada, pepinillo dulce.", f:1},
  {n:"Pollo Apanado", p:18000, d:"Papa a la francesa, lechuga, pollo apanado, tomate, cebolla, tocineta, queso, salsa frisby."},
  {n:"PataBurguer", np:1, p:20000, d:"Patacón, papa a la francesa, lechuga, carne, tomate, cebolla."}]},
 {id:"perros", t:"Perros", g:"rapida", pre:"Perro", items:[
  {n:"Sencillo", p:16000, d:"Salchicha, ripio de papa, salsas, lechuga, cebolla, papa a la francesa, queso."},
  {n:"Suizo", p:22000, d:"Salchicha suiza, ripio de papa, salsas, lechuga, cebolla, papa a la francesa, queso."}]},
 {id:"taco", t:"Taco Francés", g:"rapida", pre:"Taco Francés", items:[
  {n:"Pollo", p:20000, d:"Base de taco, salsa, pollo salteado con verduras, lechuga, queso rallado, ripio de papa y queso derretido."},
  {n:"Cerdo", p:20000, d:"Base de taco, salsa, cerdo salteado con verduras, lechuga, queso rallado, ripio de papa y queso derretido."},
  {n:"Mixto", p:25000, d:"Cerdo y pollo salteados con verduras."}]},
 {id:"patacones", t:"Patacones", g:"rapida", items:[
  {n:"Patacón Pizza", p:13000, d:"Patacón con queso y el topping que prefieras.", o:{t:"Elige el sabor", v:["Queso, pollo y champiñones","Queso y jamón","Queso y pepperoni"], pr:[15000,13000,13000]}},
  {n:"Patacón Remontado", p:25000, d:"Carne, pollo, ripio de papa, lechuga, cebolla salteada.", f:1},
  {n:"Madurito Costeño", p:18000, d:"Lechuga, plátano maduro, queso derretido, carne desmechada, maicitos, tocineta."}]},
 {id:"arepas", t:"Arepas", g:"rapida", items:[
  {n:"Arepa Rellena", p:12000, o:{t:"Elige el relleno", v:["Carne","Pollo","Chicharrón"]}},
  {n:"Arepa Mixta", p:16000},
  {n:"Porción", p:6000}]},
 {id:"asados", t:"Asados", g:"fuertes", items:[
  {n:"Churrasco", p:22500, d:"Con ensalada y chimichurri.", o:{t:"Elige el acompañante", v:["Papas a la francesa","Patacones","Papas al vapor"]}, f:1},
  {n:"Punta de Anca", p:22000, d:"Con ensalada y chimichurri.", o:{t:"Elige el acompañante", v:["Papas a la francesa","Patacones"]}},
  {n:"Cerdo al vapor", p:17000, d:"Papas al vapor, ensalada, chimichurri."},
  {n:"Cerdo", p:22000, d:"Con ensalada y chimichurri.", o:{t:"Elige el acompañante", v:["Papas a la francesa","Patacones"]}},
  {n:"Costillas BBQ", p:28000, d:"Papas a la francesa, ensalada.", f:1},
  {n:"Pechuga Grille", p:22000, d:"Con ensalada y chimichurri.", o:{t:"Elige el acompañante", v:["Papas a la francesa","Patacones"]}},
  {n:"Chuzo Pan", p:15000, d:"Pollo, butifarra, salchicha suiza, queso, lechuga, ripio de papa."},
  {n:"Carne Asada", p:17000, d:"Papas al vapor, ensalada, chimichurri."}]},
 {id:"pastas", t:"Pastas", g:"fuertes", items:[
  {n:"Pasta con Pollo", p:24000, d:"Pollo en julianas, salsa bechamel, queso parmesano."},
  {n:"Pasta Bolognesa", p:26000, d:"Carne bolognesa, queso parmesano."},
  {n:"Pasta Carbonara", p:27000, d:"Salsa bechamel, tocineta, queso parmesano."}]},
 {id:"lasanas", t:"Lasañas", g:"fuertes", items:[
  {n:"Lasaña de Pollo", p:24000, d:"Pollo desmechado, salsa bechamel, queso parmesano."},
  {n:"Lasaña de Carne", p:25000, d:"Carne, salsa bechamel, queso parmesano."},
  {n:"Lasaña Mixta", p:27000, d:"Pollo y carne."}]},
 {id:"carta", t:"Platos a la carta", g:"fuertes", items:[
  {n:"Pechuga Gratinada", p:24000, d:"Papa a la francesa, ensalada."},
  {n:"Pechuga en Champiñones", p:30000, d:"Papa a la francesa, ensalada."}]},
 {id:"jugos", t:"Jugos naturales", g:"bebidas", cp:1, items:[
  {n:"Jugo natural", p:7000, d:"Escribe el sabor que quieres en la nota.", o:{t:"¿En agua o en leche?", v:["En agua","En leche"], pr:[7000,7000]}}]},
 {id:"gaseosas", t:"Gaseosas y más", g:"bebidas", cp:1, items:[
  {n:"Gaseosa personal", p:4000, o:{t:"Elige la bebida", v:["Coca-Cola","Coca-Cola Zero","Quatro","Cola Román","Sprite","Soda","Ginger Schweppes"], pr:[4500,4500,4500,4500,4500,4000,4000]}},
  {n:"Gaseosa personal de vidrio", p:3500, o:{t:"Elige la bebida", v:["Coca-Cola","Quatro","Cola Román","Sprite"]}},
  {n:"Gaseosa 1.5 L", p:7000, o:{t:"Elige la bebida", v:["Coca-Cola","Quatro","Cola Román","Sprite","Del Valle"], pr:[9000,9000,9000,9000,7000]}},
  {n:"Jugo del Valle", p:4000, o:{t:"Elige", v:["Personal","Ponche","1.5 L"], pr:[4000,4000,7000]}},
  {n:"Frutal", p:3500, o:{t:"Elige el sabor", v:["Salpicón","Mango fresa","Mango"], pr:[3500,4000,4000]}},
  {n:"Agua 600 ml", p:3000, o:{t:"Elige", v:["Agua","Agua con gas","Saborizada manzana","Saborizada maracuyá","Saborizada lima limón"], pr:[3000,3000,4000,4000,4000]}}]},
 {id:"especiales", t:"Bebidas especiales", g:"bebidas", cp:1, legal:1, items:[
  {n:"Michelada", p:12000},
  {n:"Sangría", p:15000, o:{t:"Elige", v:["En copa","Jarra 4 personas"], pr:[15000,30000]}},
  {n:"Vino La Bonita", p:10000, o:{t:"Elige", v:["Copa","Botella"], pr:[10000,39900]}}]}
];
