

function Button({ title, onClick, className }) {
    return (
        <button className={` btn btn-sm ${className}`} onClick={onClick}>{title}</button>
    )
}

export default Button