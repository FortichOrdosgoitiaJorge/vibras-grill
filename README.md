# Vibras Grill · Carta digital con pedidos por WhatsApp

Carta web de **Vibras Grill**. El cliente arma su pedido desde el celular y lo envía por WhatsApp al restaurante, completo y con el total sumado.

**Sitio:** https://pedidos.vibrasgrill.workers.dev

---

## Qué hace

- Carta completa por categorías: Para compartir, Comida rápida, Platos fuertes y Bebidas.
- Buscador, platos destacados ("Para antojarse") y accesos rápidos por categoría.
- Ficha de cada plato con opciones (acompañante, relleno, tamaño), cantidad y notas.
- Carrito con total automático, botón para vaciarlo y sugerencia de bebida.
- Entrega a **domicilio** o para **recoger**.
- Pago en **efectivo** o por **transferencia**, con QR y llave para copiar.
- Envía el pedido ordenado al WhatsApp del negocio.

### Reglas de pedido

| Entrega | Pago | Qué pasa |
|---|---|---|
| Domicilio | Efectivo | Paga al recibir. |
| Domicilio | Transferencia | Paga antes y envía el comprobante por WhatsApp. |
| Recoger | Efectivo | Se prepara cuando el cliente avisa que va en camino. |
| Recoger | Transferencia | Paga antes y envía el comprobante por WhatsApp. |

La página **no guarda datos** de los clientes ni procesa pagos. Todo llega por WhatsApp al restaurante.

---

## Estructura del proyecto

```
vibras-grill/
├── public/              ← Lo que se publica en internet
│   ├── index.html       ← Diseño y funcionamiento (casi nunca se toca)
│   ├── menu.js          ← CARTA Y CONFIGURACIÓN (lo que se edita)
│   ├── pago-qr.png      ← QR de pago por transferencia
│   └── og.jpg           ← Imagen que aparece al compartir el enlace
├── marca/               ← Material de marca (no se publica)
│   ├── vibras-grill-logo.svg
│   ├── Logo_Vibras_Grill_HD.png
│   ├── QR_Vibras_Grill.png
│   └── Tarjeta_QR_mesa_Vibras_Grill.png
├── wrangler.jsonc       ← Configuración de Cloudflare
└── README.md
```

---

## Cómo hacer cambios

Casi todo se cambia en **`public/menu.js`**. Al guardar en GitHub, Cloudflare publica la nueva versión sola en uno o dos minutos.

### Cambiar un precio

Busca el plato y cambia el número después de `p:` (sin puntos ni signo de pesos):

```js
{n:"Churrasco", p:22000, ...}   // $22.000
{n:"Churrasco", p:24000, ...}   // $24.000
```

### Opciones con precios distintos

`v` son las opciones y `pr` sus precios, **en el mismo orden**:

```js
o:{t:"¿Para cuántos?", v:["1 persona","2 personas","4 personas"], pr:[25000,42000,65000]}
```

### Agregar un plato

Copia una línea parecida dentro de la categoría y cambia los datos:

```js
{n:"Nombre del plato", p:20000, d:"Ingredientes o descripción."},
```

### Quitar un plato

Borra su línea completa, la que empieza con `{n:` y termina con `},`.

### Destacar un plato en "Para antojarse"

Agrega `f:1`:

```js
{n:"Costillas BBQ", p:28000, d:"...", f:1},
```

### Poner foto a un plato

1. Sube la foto a la carpeta `public/`, por ejemplo `churrasco.jpg`. Lo ideal es una foto cuadrada y que pese poco, menos de 300 KB.
2. Agrega `img:"churrasco.jpg"` al plato:

```js
{n:"Churrasco", p:22000, d:"...", img:"churrasco.jpg"},
```

### Cambiar el WhatsApp, la llave de pago o quitar la etiqueta de demo

Al inicio de `menu.js`:

```js
window.CONFIG = {
  WHATSAPP: "573001234567",     // 57 + celular, sin espacios ni "+"
  llavePago: "@vibrasgrill",    // llave o número de cuenta
  demo: false                   // false = sin etiqueta "Versión demo"
};
```

### Cambiar el QR de pago

Reemplaza `public/pago-qr.png` por el QR real del negocio, con el **mismo nombre de archivo**.

### Antes de guardar

- Cada plato termina en `},` (con coma).
- No se borraron llaves `{ }`, corchetes `[ ]` ni comillas `" "`.
- Los precios van sin puntos: `22000`, no `22.000`.

Si algo se daña, en GitHub puedes volver a la versión anterior desde el historial del archivo (**History**).

---

## Publicación

El sitio está en **Cloudflare Workers** (plan gratis), conectado a este repositorio.

- **Automática:** cada cambio guardado en la rama principal se publica solo.
- **Manual (desde el PC):** con Node.js instalado, desde la carpeta del proyecto:
  ```
  npx wrangler deploy
  ```

### Probar antes de publicar (opcional)

```
npx wrangler dev
```

Abre la dirección local que aparece en la terminal.

---

## Pendientes antes de la entrega final

- [ ] Número de WhatsApp del negocio en `CONFIG.WHATSAPP`
- [ ] QR de pago real (`public/pago-qr.png`) y llave en `CONFIG.llavePago`
- [ ] `CONFIG.demo` en `false`
- [ ] Dirección del local y horario de atención
- [ ] Tarifas o zonas de domicilio
- [ ] Sabores de los jugos naturales
- [ ] Fotos de los platos
- [ ] Revisar textos y precios con el dueño
- [ ] Pruebas en Android, iPhone y navegador de Instagram

---

## Seguridad

- Cuentas de Cloudflare y GitHub con contraseña fuerte y **verificación en dos pasos**.
- No subir contraseñas ni datos privados a este repositorio.
- Lo ideal es que el repositorio sea **privado**.

---

Desarrollado por **Jorge Andrés Fortich Ordosgoitia**, ingeniero de sistemas.
