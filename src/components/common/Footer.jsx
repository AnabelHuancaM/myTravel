
function Footer() {
  return (
   <footer className='footer'>
      <div className='container'>
        <div className='row'>
          <div className='col-md-4'>
            <h4 className='footer-title'>MyTravel</h4>
            <p className='footer-text'>Tu compañero de aventuras, donde cada ruta es una historia por descubrir.</p>
          </div>

          <div className='col-md-4'>
            <h4 className='footer-title'>Tu próximo destino podría ser...</h4>
              <ul className="list-unstyled mb-0">
                <li className="mb-2 d-flex align-items-center"><i className="bi bi-check-circle-fill text-success me-2"></i>Europa</li>
                <li className="mb-2 d-flex align-items-center"><i className="bi bi-check-circle-fill text-success me-2"></i>Asia</li>
                <li className="mb-2 d-flex align-items-center"><i className="bi bi-check-circle-fill text-success me-2"></i>Andes</li>
                <li className="mb-2 d-flex align-items-center"><i className="bi bi-check-circle-fill text-success me-2"></i>Perú</li>
              </ul>
          </div>

          <div className='col-md-4'>
            <h4 className='footer-title'>Ubicación</h4>
            <p className='footer-text'>Av. José Pardo 801 Miraflores - Lima, Perú.</p>
          </div>

        </div>
      </div>
    </footer>
    ); 
}

export default Footer;