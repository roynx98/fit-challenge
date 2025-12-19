import styles from './Button.module.css'

export const Button = ({ children, onClick, isEnabled = true }) => {
  return (
    <div 
      className={`${styles.button} ${!isEnabled ? styles.disabled : ''}`} 
      onClick={isEnabled ? onClick : undefined}
    >
      {children}
    </div>
  )
}
