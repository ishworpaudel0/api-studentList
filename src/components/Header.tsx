import './Header.css'
interface HeaderProps{
    title: string,
    description: string
}
const Header = ({title, description}: HeaderProps) =>{
    return(
        <div className='header-container'>
            <h1 className='header-title'>{title}</h1>
            <p className='header-description'>{description}</p>
        </div>
    )
}
export default Header;
