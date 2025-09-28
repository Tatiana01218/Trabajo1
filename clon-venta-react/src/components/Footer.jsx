export default function Footer() {
  return (
    <footer style={{background: '#333', color: '#fff', padding: '20px', textAlign: 'center'}}>
      <p>&copy; {new Date().getFullYear()} Build Venta. Todos los derechos reservados.</p>
    </footer>
  );
}