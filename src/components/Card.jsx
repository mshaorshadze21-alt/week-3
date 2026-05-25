

const Card = ({title, children}) => {
  return (
    <div className="flex">
     <h3>{title}</h3>
     <div className="content">{children}</div>
    </div>
  )
}

export default Card