// ============================================
// BUTTON COMPONENT
// ============================================

export function createButton({ text, onClick, variant = 'primary', disabled = false, className = '' }) {
  const button = document.createElement('button');
  button.textContent = text;
  button.className = `btn btn-${variant} ${className}`;
  button.disabled = disabled;
  
  if (onClick) {
    button.addEventListener('click', onClick);
  }
  
  return button;
}
