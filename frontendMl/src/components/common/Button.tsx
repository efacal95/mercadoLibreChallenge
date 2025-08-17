interface ButtonProps {
  theme: 'primary' | 'secondary';
  text: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  theme, 
  text, 
  onClick, 
  type = 'button', 
  disabled = false,
  className = ''
}) => {
  const baseClasses = 'button';
  const themeClasses = {
    primary: 'button--primary',
    secondary: 'button--secondary',
  };

  const buttonClasses = `${baseClasses} ${themeClasses[theme]} ${className}`.trim();

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
};

export default Button;
