import { useState } from 'react';


export default function GestorDeContactos() {
  
  return (
    <>
      <h1>Gestor de Contactos</h1>
      <Contacto 
      
     
    /> {listaContactos.map((listaContactos) => (
        <li key = {listaContactos.id}>
        </li>
      ))}
    <AgregarContacto
      />
    </>
    
    
  );
}

function Contacto({ nombre, telefono }) {
   const [contacto, setContacto] = useState({ nombre: '', telefono: ''});
  return (
    <>
      <div className="cardContacto">
        <h2>Contacto</h2>
        
        
        <p>Nombre: {contacto.nombre} </p><input
          type="text"
          placeholder="Contacto"
          onChange ={(e) => setContacto({ ...contacto, nombre: e.target.value})}
        >
        </input>
        
        <p>Teléfono: {contacto.telefono} </p><input
          type="text"
          placeholder="Teléfono"
          onChange ={(e) => setContacto({ ...contacto, telefono: e.target.value})}
        >
        </input>
      </div>
    </>
  );
}

function AgregarContacto({ contacto, setContacto, agregarContacto, listaContacto }) {
  const [listaContacto, setListaContactos] = useState ([]);
  const [id, setId] = useState (0);
return (
  <>
      <div className="cardContacto"></div>
        <input
          type="text"
          placeholder="Nombre"
          value={contacto.nombre}
          onChange ={(e) => setListaContactos([...listaContactos, { id, ...contacto }]),
                            setId([id + 1])};
        />
        <button onClick = {() => agregarContacto(listaContacto)}>Agregar Contacto</button>
        

    </>
);
}