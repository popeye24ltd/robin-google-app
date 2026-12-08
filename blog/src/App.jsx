import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import PolishingSelector from './components/PolishingSelector';
import ProductTable from './components/ProductTable';
import BlogCard from './components/BlogCard';
import BlogContent from './components/BlogContent';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activePost, setActivePost] = useState(null);

  const blogPosts = [
    {
      id: 'guia-pulido-paso-a-paso',
      title: 'Guía de Pulido Paso a Paso: Elimina los Remolinos y Arañazos',
      excerpt: '¿Tu auto tiene marcas de telaraña o remolinos bajo el sol? Aprende el método definitivo de 5 pasos para pulir tu carro de forma segura con una pulidora de doble acción.',
      category: 'Pulido de Pintura',
      readTime: '8 min de lectura',
      author: 'Carlos Detallador',
      emoji: '✨',
      gradientStart: '#ff6b00',
      gradientEnd: '#ffc000',
      content: [
        { type: 'paragraph', text: 'Tener marcas de telaraña (swirl marks) o rayones ligeros en la chapa es algo sumamente común, a menudo causado por malas técnicas de lavado o secado. Por suerte, con una pulidora de doble acción moderna y los productos adecuados, puedes eliminarlos tú mismo en casa sin correr el riesgo de quemar la pintura.' },
        { type: 'heading', text: 'Paso 1: Lavado y Descontaminado Profundo' },
        { type: 'paragraph', text: 'Antes de que cualquier almohadilla de pulido toque tu pintura, el carro debe estar clínicamente limpio. Lava el auto usando el método de los dos baldes. Luego, utiliza una barra de arcilla (Clay Bar) junto con un lubricante para retirar contaminantes incrustados como savia de árboles, asfalto y lluvia ácida. Si pules sobre pintura contaminada, arrastrarás esas partículas y causarás más rayas.' },
        { type: 'amazon-card', productName: 'Meguiar\'s Smooth Surface Clay Bar Kit', productDesc: 'Kit completo de barra de arcilla de grado medio, incluye lubricante Quick Detailer y paño de microfibra.', productEmoji: '🧼', productLink: 'https://amzn.to/3EXAMPLE_CLAY' },
        { type: 'heading', text: 'Paso 2: Inspección y Enmascarado' },
        { type: 'paragraph', text: 'Lleva el carro a un lugar con buena iluminación o usa una linterna de detallado LED. Inspecciona el nivel de daño. Cubre con cinta de enmascarar (cinta azul) todos los bordes de plástico negro, gomas, emblemas y molduras para evitar que la pulidora los queme o los manche de blanco con el compuesto.' },
        { type: 'heading', text: 'Paso 3: Realizar una Prueba de Sección (Test Section)' },
        { type: 'paragraph', text: 'Este es el secreto de los profesionales. Nunca pulas todo el auto sin probar primero. Selecciona un área pequeña de 40x40 cm en el capó o maletero. Empieza con la combinación menos agresiva (por ejemplo, compuesto medio y esponja de pulido intermedia). Trabaja el producto y retíralo con microfibra. Si el resultado te satisface, esa es la combinación que usarás en el resto del carro.' },
        { type: 'amazon-card', productName: 'Meguiar\'s Ultimate Compound', productDesc: 'El compuesto de pulido definitivo para eliminar de forma segura arañazos, oxidación y marcas de remolinos.', productEmoji: '🧪', productLink: 'https://amzn.to/3EXAMPLE_UC' },
        { type: 'heading', text: 'Paso 4: El Proceso de Pulido' },
        { type: 'paragraph', text: 'Aplica 4 gotas del tamaño de un guisante sobre la esponja de pulir. Extiende el compuesto en el área de trabajo con la máquina apagada. Enciende la pulidora a velocidad baja (2) para repartir uniformemente, luego súbela a velocidad 4 o 5. Mueve la pulidora lentamente (unos 2 a 5 cm por segundo) aplicando una presión moderada y constante.' },
        { type: 'list', items: [
          'Haz 4 a 6 pasadas en patrón cruzado (vertical y luego horizontal).',
          'Limpia el área inmediatamente con una toalla de microfibra limpia de pelo corto.',
          'Limpia tu almohadilla frecuentemente para retirar el exceso de pintura muerta y compuesto seco.'
        ] },
        { type: 'heading', text: 'Paso 5: Protección de la Pintura' },
        { type: 'paragraph', text: 'El pulido retira una microcapa de laca dañada, dejando la pintura totalmente expuesta. Es obligatorio aplicar una capa de protección inmediatamente. Puedes optar por una cera de carnauba para un brillo cálido, un sellador sintético para mayor duración, o un recubrimiento cerámico para una protección extrema de hasta varios años.' }
      ]
    },
    {
      id: 'cera-vs-sellador-vs-ceramico',
      title: 'Cera vs. Sellador vs. Recubrimiento Cerámico: ¿Cuál Elegir?',
      excerpt: 'Proteger la laca de tu auto después de pulir es vital. Analizamos las ventajas, durabilidad y brillo de las tres opciones principales de protección de pintura.',
      category: 'Protección de Pintura',
      readTime: '6 min de lectura',
      author: 'Carlos Detallador',
      emoji: '🛡️',
      gradientStart: '#00f0ff',
      gradientEnd: '#0088ff',
      content: [
        { type: 'paragraph', text: 'Una vez que has invertido horas puliendo la pintura de tu carro para dejarla impecable, el siguiente paso crítico es sellar ese brillo. Existen tres opciones principales en el mercado, cada una diseñada para diferentes presupuestos, tiempos y necesidades.' },
        { type: 'heading', text: '1. Cera de Carnauba (El Brillo Clásico)' },
        { type: 'paragraph', text: 'Derivada de una palmera brasileña, la cera de carnauba ofrece el brillo más profundo y cálido conocido, ideal para autos de exposición o colores oscuros. Sin embargo, su durabilidad es baja (de 4 a 8 semanas) ya que se degrada fácilmente con el calor del motor y los lavados.' },
        { type: 'amazon-card', productName: 'Meguiar\'s Gold Class Carnauba Plus', productDesc: 'Cera líquida premium formulada con carnauba natural para un reflejo profundo y oscuro.', productEmoji: '✨', productLink: 'https://amzn.to/3EXAMPLE_GOLD' },
        { type: 'heading', text: '2. Sellador Sintético (Durabilidad y Facilidad)' },
        { type: 'paragraph', text: 'Creado en laboratorios químicos, el sellador sintético está compuesto de polímeros que se enlazan con la pintura. Ofrece una excelente repelencia al agua y una resistencia al calor muy superior a la carnauba. Su brillo es más "cristalino" o reflectivo, y dura entre 4 y 6 meses.' },
        { type: 'heading', text: '3. Recubrimiento Cerámico (Ceramic Coating)' },
        { type: 'paragraph', text: 'Hecho a base de dióxido de silicio (SiO2), el recubrimiento cerámico crea una capa de vidrio ultrafina pero extremadamente dura sobre el auto. Ofrece el máximo nivel de repelencia al agua (efecto hidrofóbico), autolimpieza y protección contra arañazos ligeros. Su instalación requiere más cuidado pero dura de 1 a 3 años.' },
        { type: 'amazon-card', productName: 'CarPro Cquartz UK 3.0 Ceramic Coating', productDesc: 'Recubrimiento cerámico profesional de alta pureza de cuarzo (SiO2) para máxima protección y brillo.', productEmoji: '💎', productLink: 'https://amzn.to/3EXAMPLE_CQUARTZ' }
      ]
    },
    {
      id: 'descontaminado-clay-bar',
      title: 'El Secreto del Descontaminado: Por Qué la Clay Bar es Esencial',
      excerpt: 'Si aplicas cera o pules tu coche sin pasar la barra de arcilla primero, estás arruinando tu pintura. Aprende a descontaminar como un pro.',
      category: 'Preparación',
      readTime: '5 min de lectura',
      author: 'Carlos Detallador',
      emoji: '🧼',
      gradientStart: '#fbbf24',
      gradientEnd: '#d97706',
      content: [
        { type: 'paragraph', text: 'Incluso después de un lavado minucioso, si pasas la mano envuelta en una bolsa plástica fina sobre la pintura de tu auto y la sientes áspera como lija, tu pintura está contaminada. Partículas de hierro de los frenos, lluvia ácida y savia se adhieren a la laca y el lavado común no las remueve.' },
        { type: 'heading', text: '¿Qué es y cómo funciona la Clay Bar?' },
        { type: 'paragraph', text: 'La Clay Bar es una resina plástica especial que literalmente atrapa y extrae los contaminantes incrustados fuera de los poros de la laca sin dañar la pintura, siempre y cuando se use con suficiente lubricación.' },
        { type: 'heading', text: 'Cómo pasar la Clay Bar de forma segura:' },
        { type: 'list', items: [
          'Divide el coche en secciones pequeñas de 50x50 cm.',
          'Rocía abundante lubricante (Clay Lube) sobre la chapa y sobre la arcilla.',
          'Desliza la arcilla en movimientos rectos, nunca circulares, sin presionar hacia abajo.',
          'Al principio sentirás resistencia, cuando la arcilla se deslice suavemente, la zona estará descontaminada.',
          'Dobla la arcilla hacia adentro para revelar una sección limpia una vez que se ensucie.'
        ] },
        { type: 'amazon-card', productName: 'Chemical Guys Clay Lube & Block Kit', productDesc: 'Kit de descontaminado rápido con lubricante sintético premium y barra de arcilla ligera.', productEmoji: '🧽', productLink: 'https://amzn.to/3EXAMPLE_CGCLAY' }
      ]
    }
  ];

  const handleReadPost = (post) => {
    setActivePost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setActivePost(null);
    setActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navigation activeTab={activePost ? '' : activeTab} setActiveTab={(tab) => {
        setActivePost(null);
        setActiveTab(tab);
      }} />

      <main style={{ flexGrow: 1 }}>
        {activePost ? (
          <BlogContent post={activePost} onBack={handleBackToHome} />
        ) : (
          <>
            {activeTab === 'home' && (
              <>
                <HeroSection setActiveTab={setActiveTab} />
                
                {/* Blog Grid section */}
                <section className="main-container" style={{ marginBottom: '60px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px' }}>
                    <div>
                      <h2 style={{ fontSize: '1.8rem', color: '#fff' }} className="text-gradient">
                        Últimos Artículos y Guías
                      </h2>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        Aprende la teoría y práctica de los expertos para cuidar tu carro.
                      </p>
                    </div>
                  </div>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '30px'
                  }}>
                    {blogPosts.map((post) => (
                      <BlogCard 
                        key={post.id} 
                        post={post} 
                        onReadMore={() => handleReadPost(post)} 
                      />
                    ))}
                  </div>
                </section>
              </>
            )}

            {activeTab === 'selector' && (
              <div className="main-container">
                <PolishingSelector />
              </div>
            )}

            {activeTab === 'products' && (
              <div className="main-container">
                <ProductTable />
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
