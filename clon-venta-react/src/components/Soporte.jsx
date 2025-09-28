export default function Soporte() {
  return (
    <section id="soporte" style={{padding: '80px 20px', background: '#fde4ec', textAlign: 'center'}}>
      <h2 style={{fontSize: '2rem', color: '#333'}}>Soporte</h2>
      <p style={{marginTop: '15px', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto', color: '#555'}}>
        Nuestro equipo está disponible para ayudarte en cualquier momento.
      </p>
      <form style={{marginTop: '40px', maxWidth: '400px', marginLeft: 'auto', marginRight: 'auto', display: 'flex', flexDirection: 'column', gap: '15px'}}>
        <input type="text" placeholder="Tu nombre" style={{padding: '10px', borderRadius: '6px', border: '1px solid #ccc'}} />
        <input type="email" placeholder="Tu correo" style={{padding: '10px', borderRadius: '6px', border: '1px solid #ccc'}} />
        <textarea placeholder="Escribe tu mensaje" style={{padding: '10px', borderRadius: '6px', border: '1px solid #ccc'}} />
        <button style={{padding: '12px', background: '#e91e63', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer'}}>Enviar</button>
      </form>
    </section>
  );
}