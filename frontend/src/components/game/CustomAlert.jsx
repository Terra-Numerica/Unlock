function CustomAlert({ show, message }) {
  return (
    <div className={`custom-alert-box ${show ? "slide-down" : ""}`}>
      {message}
    </div>
  );
}

export default CustomAlert;
