export default function Hero() {
  return (
    <section id="hero" style={{height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#fde4ec', textAlign: 'center'}}>
      <h2 style={{fontSize: '3rem', color: '#333'}}>Bienvenido a <span style={{color: '#e91e63'}}>Build Venta</span></h2>
      <p style={{marginTop: '15px', fontSize: '1.2rem', color: '#555'}}>La mejor plataforma para gestionar tus ventas.</p>
      <button style={{marginTop: '25px', padding: '12px 24px', background: '#e91e63', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer'}}>Comenzar</button>
    </section>
  );
}