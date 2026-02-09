# 🥗 Diet Tracker

Una aplicación web moderna para crear y gestionar dietas personalizadas, con cálculo automático de calorías y macronutrientes.

## ✨ Características

- 📊 **Cálculo Preciso**: Usa la fórmula Mifflin-St Jeor para calcular tu tasa metabólica basal
- 👥 **Múltiples Perfiles**: Sistema de perfiles estilo Netflix para gestionar varias personas
- 🎯 **Objetivos Personalizables**: Perder peso, mantener o ganar peso
- 📈 **Visualización de Datos**: Gráficos de dona interactivos para seguir tu progreso
- 🍽️ **Planificación Completa**: Crea desayuno, comida, merienda y cena
- 💾 **Almacenamiento Local**: Todos tus datos se guardan en el navegador
- 🎨 **Diseño Minimalista Oscuro**: Interfaz moderna y elegante

## 🚀 Instalación

1. **Clona el repositorio**
   ```bash
   cd diet-tracker
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abre tu navegador**
   Navega a `http://localhost:5173`

## 📦 Tecnologías Utilizadas

- **React 18** - Librería de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool ultrarrápido
- **Redux Toolkit** - Gestión de estado
- **TailwindCSS v3** - Framework de CSS
- **Chart.js** - Gráficos interactivos
- **LocalStorage** - Persistencia de datos

## 📖 Cómo Usar

### 1. Crear un Perfil

Al abrir la aplicación, verás una pantalla estilo Netflix. Haz clic en "Nuevo Perfil" e introduce:
- Nombre
- Peso (kg)
- Altura (cm)
- Edad
- Sexo
- Actividad semanal (1-7 días)
- Objetivo (perder peso, mantener, ganar peso)

### 2. Ver tus Objetivos Diarios

Una vez creado el perfil, verás tus objetivos diarios calculados automáticamente:
- Calorías totales
- Proteína (30% de calorías)
- Grasa (30% de calorías)
- Carbohidratos (40% de calorías)
- Fibra (14g por cada 1000 kcal)

### 3. Crear una Dieta

1. Haz clic en "+ Nueva" en la sección "Mis Dietas"
2. Dale un nombre a tu dieta (ej: "Dieta Lunes")
3. La dieta se creará con 4 comidas vacías

### 4. Añadir Alimentos

1. Selecciona una comida (Desayuno, Comida, Merienda, Cena)
2. Haz clic en "+ Añadir"
3. Busca o filtra por categoría
4. Selecciona un alimento
5. Introduce la cantidad (gramos o unidades)
6. Haz clic en "Añadir a la Comida"

### 5. Seguir tu Progreso

Los gráficos de dona se actualizan automáticamente mostrando:
- Nutrientes consumidos (color)
- Nutrientes restantes (gris)

## 🎯 Fórmulas Utilizadas

### Tasa Metabólica Basal (BMR) - Mifflin-St Jeor

**Hombres:**
```
BMR = (10 × peso en kg) + (6.25 × altura en cm) - (5 × edad) + 5
```

**Mujeres:**
```
BMR = (10 × peso en kg) + (6.25 × altura en cm) - (5 × edad) - 161
```

### TDEE (Total Daily Energy Expenditure)

Se multiplica el BMR por un factor de actividad:
- 1 día: 1.2 (Sedentario)
- 2 días: 1.275
- 3 días: 1.35
- 4 días: 1.465
- 5 días: 1.55
- 6 días: 1.725
- 7 días: 1.9 (Muy activo)

### Ajuste por Objetivo

- **Perder peso**: TDEE - 500 kcal
- **Mantener peso**: TDEE
- **Ganar peso**: TDEE + 300 kcal

### Distribución de Macronutrientes

- **Proteína**: 30% de calorías totales ÷ 4 = gramos
- **Grasa**: 30% de calorías totales ÷ 9 = gramos
- **Carbohidratos**: 40% de calorías totales ÷ 4 = gramos
- **Fibra**: (Calorías totales ÷ 1000) × 14 = gramos

## 🍎 Base de Datos de Alimentos

La aplicación incluye 28 alimentos comunes organizados en categorías:

- **Proteínas**: Pollo, salmón, atún, huevos
- **Carbohidratos**: Arroz, pasta, boniato, avena, pan
- **Verduras**: Brócoli, espinacas, tomate, lechuga
- **Frutas**: Plátano, manzana, naranja, fresas
- **Lácteos**: Leche, yogur, queso
- **Grasas**: Aceite de oliva, almendras, aguacate, mantequilla de cacahuete
- **Bebidas**: Café, agua, coca cola, batido de proteína

## 🎨 Personalización

### Añadir Nuevos Alimentos

Edita el archivo `src/data/foods.json` y añade nuevos alimentos siguiendo el formato:

```json
{
  "id": "nuevo-alimento",
  "name": "Nombre del Alimento",
  "category": "proteins",
  "image": "🍗",
  "unit": "g",
  "nutritionalInfo": {
    "calories": 165,
    "protein": 31,
    "fat": 3.6,
    "carbs": 0,
    "fiber": 0
  }
}
```

### Cambiar Colores

Edita `tailwind.config.js` para personalizar los colores del tema:

```js
colors: {
  dark: {
    bg: '#0a0a0a',
    card: '#141414',
    border: '#262626',
    hover: '#1a1a1a',
  },
  accent: {
    primary: '#00ff88',
    secondary: '#00ccff',
  }
}
```

## 📱 Responsive Design

La aplicación está optimizada para:
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)

## 🔒 Privacidad

Todos los datos se guardan localmente en tu navegador usando LocalStorage. No se envía ninguna información a servidores externos.

## 🛠️ Scripts Disponibles

```bash
npm run dev      # Iniciar servidor de desarrollo
npm run build    # Crear build de producción
npm run preview  # Vista previa del build
```

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y educativo.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si quieres mejorar la aplicación:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📧 Contacto

Si tienes preguntas o sugerencias, no dudes en abrir un issue en el repositorio.

---

Hecho con ❤️ para tu portofolio
