export default function Navbar() {
  return (
    <nav style={{background: '#fff', padding: '15px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', position: 'fixed', top: 0, width: '100%'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h1 style={{color: '#e91e63'}}>Build Venta</h1>
        <ul style={{listStyle: 'none', display: 'flex', gap: '20px', margin: 0, padding: 0}}>
          <li><a href="#hero">Inicio</a></li>
          <li><a href="#beneficios">Beneficios</a></li>
          <li><a href="#soporte">Soporte</a></li>
        </ul>
      </div>
    </nav>
  );
}