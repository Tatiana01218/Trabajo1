export default function Beneficios() {
  const items = [
    { title: "Fácil de usar", desc: "Interfaz intuitiva y moderna." },
    { title: "Soporte 24/7", desc: "Estamos contigo en todo momento." },
    { title: "Seguridad", desc: "Protege tus datos con confianza." }
  ];

  return (
    <section id="beneficios" style={{padding: '80px 20px', background: '#fff', textAlign: 'center'}}>
      <h2 style={{fontSize: '2rem', color: '#333'}}>Beneficios</h2>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '40px', maxWidth: '1000px', marginLeft: 'auto', marginRight: 'auto'}}>
        {items.map((item, i) => (
          <div key={i} style={{padding: '20px', background: '#fce4ec', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)'}}>
            <h3 style={{color: '#e91e63'}}>{item.title}</h3>
            <p style={{marginTop: '10px', color: '#555'}}>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}