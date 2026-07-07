export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "fusion-y-saltados",
    nombre: "Fusión y Saltados",
    items: [
      {
        nombre: "Mostrito",
        descripcion: "Delicioso broaster acompañado de chaufa y papas fritas.",
        precio: "S/17.00 - S/22.00",
        imagen: ""
      },
      {
        nombre: "Chaufa (Opción 1)",
        descripcion: "Delicioso Arroz chaufa de pollo.",
        precio: "S/15.00",
        imagen: ""
      },
      {
        nombre: "Chaufa (Opción 2)",
        descripcion: "Delicioso Arroz chaufa de pollo y chancho acompañado de platanos fritos y chorizo.",
        precio: "S/20.00",
        imagen: ""
      },
      {
        nombre: "Lomo Saltado",
        descripcion: "Trozos de pollo salchipapa con chorizo y ensalada.",
        precio: "S/19.00",
        imagen: ""
      },
      {
        nombre: "Pollo Saltado",
        descripcion: "Pollo desmenusado, huevo frito, chorizo y ensalada.",
        precio: "S/17.00",
        imagen: ""
      }
    ]
  },
  {
    id: "especialidades-del-tio-chanchi",
    nombre: "Especialidades del Tío Chanchi",
    items: [
      {
        nombre: "Chanchi Alitas",
        descripcion: "Deliciosos trozos de chancho, salchipapa y alitas en salsa de tu eleccion.",
        precio: "S/32.00",
        imagen: ""
      },
      {
        nombre: "Chanchi Broaster",
        descripcion: "Delicosos trozos de chancho, salchipa y trozo de broaster en salsa BBQ O ACEVICHADA.",
        precio: "S/28.00",
        imagen: ""
      },
      {
        nombre: "Chanchi Ammm",
        descripcion: "Deliciosos trozos de cerdo acompañados de chorizo y papas.",
        precio: "S/17.00",
        imagen: ""
      }
    ]
  },
  {
    id: "piqueos-y-combos",
    nombre: "Piqueos y Combos",
    items: [
      {
        nombre: "Polli Papas",
        descripcion: "Trozos de pollo salchipapa con chorizo y ensalada.",
        precio: "S/18.00",
        imagen: ""
      },
      {
        nombre: "Super Salchiamm",
        descripcion: "Pollo desmenusado, huevo frito, chorizo y ensalada.",
        precio: "S/ 19.00",
        imagen: ""
      }
    ]
  },
  {
    id: "pollo-a-la-plancha-y-broaster",
    nombre: "Pollo a la Plancha y Broaster",
    items: [
      {
        nombre: "Pechuga a la Plancha",
        descripcion: "Deliciosa pechuga de pollo acompañada de papas y ensalada.",
        precio: "S/15.00",
        imagen: ""
      },
      {
        nombre: "Cavs",
        descripcion: "Crocantes de pollo acompañados de papa, ensalada, salsa acevichada y bbq.",
        precio: "S/18.00",
        imagen: ""
      },
      {
        nombre: "Broaster a la BBQ",
        descripcion: "Deliciosa pieza de broaster en salsa bbq acompañada de papas.",
        precio: "S/13.00",
        imagen: ""
      },
      {
        nombre: "Broaster Acevichado",
        descripcion: "Deliciosa pieza de pollo broaster en salsa acevichada acompañadas de papas.",
        precio: "S/13.00",
        imagen: ""
      },
      {
        nombre: "Broaster",
        descripcion: "1/8 de broster o 1/4 de broster.",
        precio: "S/11.00 - S/15.00",
        imagen: ""
      },
      {
        nombre: "Nuggets Crispy",
        descripcion: "Porción de nuggets de pollo y papas.",
        precio: "S/15.00",
        imagen: ""
      }
    ]
  },
  {
    id: "alitas",
    nombre: "Alitas",
    items: [
      {
        nombre: "Festival de Alitas",
        descripcion: "5 piezas de alitas bbq, 5 piezas de alitas acevichadas, 5 piezas de alitas bufalo y papas.",
        precio: "S/ 40.00",
        imagen: ""
      },
      {
        nombre: "Ammm Extremo",
        descripcion: "5 alitas bbq, 5 alitas acevichada, hamburguesa clásica y papas.",
        precio: "S/40.00",
        imagen: ""
      },
      {
        nombre: "Alitas Broaster",
        descripcion: "6 piezas de alitas acompañadas de papas.",
        precio: "S/17.00",
        imagen: ""
      },
      {
        nombre: "Alitas BBQ",
        descripcion: "6 piezas de deliciosas alitas en salsa bbq.",
        precio: "S/18.00",
        imagen: ""
      },
      {
        nombre: "Alitas Acevichadas",
        descripcion: "6 piezas de alitas en salsa acevichada acompañadas de papas.",
        precio: "S/18.00",
        imagen: ""
      },
      {
        nombre: "Alitas Bufalo",
        descripcion: "6 piezas dealitas ensalsa especial superpicante acompañada de papas.",
        precio: "S/18.00",
        imagen: ""
      }
    ]
  },
  {
    id: "hamburguesas",
    nombre: "Hamburguesas",
    items: [
      {
        nombre: "Hamburguesa Royal",
        descripcion: "Deliciosa hamburguesa artesanal con carne, huevo, queso, Lechuga tomate y papas.",
        precio: "S/11.00",
        imagen: ""
      },
      {
        nombre: "Hamburguesa Carne y Pollo",
        descripcion: "Hamburguesa con carne, broaster, queso, lechuga y tomate acompañado de papas.",
        precio: "S/14.00",
        imagen: ""
      },
      {
        nombre: "Hamburguesa Royal con Chorizo",
        descripcion: "Deliciosa hamburguesa de carne, huevo, chorizo acompañado de lechuga tomate y papas.",
        precio: "S/13.00",
        imagen: ""
      },
      {
        nombre: "Hamburguesa Ammm",
        descripcion: "Deliciosa hamburguesa de carne, broaster, queso chorizo, huevo ensalada y papas.",
        precio: "S/17.00",
        imagen: ""
      },
      {
        nombre: "Hamburguesa BBQ",
        descripcion: "Deliciosa pechuga broaster en salsa bbq acompañada de papas.",
        precio: "S/12.00",
        imagen: ""
      },
      {
        nombre: "Hamburguesa Clasica",
        descripcion: "Deliciosa hamburguesa artesanal con Lechuga tomate y papas.",
        precio: "S/9.00",
        imagen: ""
      },
      {
        nombre: "Hamburguesa Doble",
        descripcion: "Hamburguesa con todo doble, doble carne y doble queso acompañado de papas.",
        precio: "S/13.00",
        imagen: ""
      },
      {
        nombre: "Hamburguesa de Broaster",
        descripcion: "Delicioso broaster acompañado de tomate, Lechuga y papas.",
        precio: "S/10.00",
        imagen: ""
      },
      {
        nombre: "Hamburguesa Parrillera",
        descripcion: "Carne y chorizo acompañado de papas.",
        precio: "S/13.00",
        imagen: ""
      }
    ]
  },
  {
    id: "salchipapas-y-mixtos",
    nombre: "Salchipapas y Mixtos",
    items: [
      {
        nombre: "Mix Salchi Alitas",
        descripcion: "Salchipapa, 5 alitas bbq, 5 alitas acevicahdas.",
        precio: "S/30.00",
        imagen: ""
      },
      {
        nombre: "Salchipapa",
        descripcion: "Deliciosas papas acompañadas de Hot dog.",
        precio: "S/ 8.00",
        imagen: ""
      },
      {
        nombre: "Salchi a lo Pobre",
        descripcion: "Crujientes papas acompañadas de carne, Hot dog, huevo y plátanos.",
        precio: "S/ 13.00",
        imagen: ""
      },
      {
        nombre: "Salchi Alita",
        descripcion: "Crujientes papas acompañadas de Hot dog y alita.",
        precio: "S/10.00",
        imagen: ""
      },
      {
        nombre: "Salchi Broaster",
        descripcion: "Crujientes papas acompañadas de Hot dog y broaster.",
        precio: "S/ 13.00",
        imagen: ""
      },
      {
        nombre: "Salchi Ammm",
        descripcion: "Salchipapa con huevo, chorizo, trozos de broaster y chancho.",
        precio: "S/26.00",
        imagen: ""
      },
      {
        nombre: "Mix Ammm!",
        descripcion: "Hamburguesa clásica, 1/8 de broster y papas.",
        precio: "S/16.00",
        imagen: ""
      }
    ]
  }
];
