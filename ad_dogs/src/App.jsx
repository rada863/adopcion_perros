import React from 'react';
import Header from './components/Header';
import MyCard from './components/MyCard';
import Footer from './components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
//importar las imagenes locales
import bartoloImg from './assets/bartolo.png';
import messiImg from './assets/messi.jpg';
import gohanImg from './assets/perro_lobo.jpg';


const App = () => {
  const perritos = [
    {
      id: 1,
      nombre: "Bartolo",
      imagen: bartoloImg,  
      descripcion: "Lleno de energía y listo para jugar. ¡Dale a Bartolo el hogar amoroso que se merece!",
      stock: 5,
      tagTexto: "Nuevo",
      tagColor: "success"
    },
    {
      id: 2,
      nombre: "Messi",
      imagen: messiImg,    
      descripcion: "Es juguetón, amigable y se lleva bien con niños y otros animales.",
      stock: 0,
      tagTexto: "¡Único!",
      tagColor: "warning"
    },
    {
      id: 3,
      nombre: "Gohan",
      imagen: gohanImg,    
      descripcion: "Un perro de tamaño mediano con un corazón gigante.",
      stock: 2,
      tagTexto: "Popular",
      tagColor: "info"
    },
   
  ];

  return (
    <div className="App">
      <Header titulo="Adopta un perrito" />
      <div className="container">
        <div className="row g-4">
          {perritos.map(perro => (
            <div key={perro.id} className="col-12 col-sm-6 col-lg-3">
              <MyCard
                imagen={perro.imagen}
                nombre={perro.nombre}
                descripcion={perro.descripcion}
                stock={perro.stock}
                tagTexto={perro.tagTexto}
                tagColor={perro.tagColor}
              />
            </div>
          ))}
        </div>
      </div>
      <Footer descripcion="Explora nuestra galería..." />
    </div>
  );
};

export default App;