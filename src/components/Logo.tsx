import React from "react";
// Exemplo: Se você tiver uma imagem PNG ou JPG
// import logo from "../assets/logo.png";

// Para SVG estático (não como componente)
import exampleLogo from "../assets/example-logo.svg";

export const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <img 
      src={exampleLogo} 
      alt="Logo" 
      className={className}
      width={100}
      height={100}
    />
  );
};
