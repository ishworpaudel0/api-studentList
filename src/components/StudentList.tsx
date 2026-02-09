import { useEffect, useState } from 'react'
import './StudentList.css'
interface Users{
    userId: number,
    id: number,
    title: string,
    body:string
}
const UserList = () => {
    const [User, setUser] = useState<Users[]>();
    const [Loading, setLoading] = useState(false);
    const getUsers = async () => {
        try{
            setLoading(true);
            const response = await fetch ("https://jsonplaceholder.typicode.com/posts");
            const data = await response.json();
            setUser(data);
        }
        catch {
            console.log("Error")
        }
        finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        getUsers();
    }, [])
    if (Loading){
        <div className='Loading-text'>Loading...</div>
    }
    if(!User || User.length === 0){
        <div className='Error'>No Users found</div>
    }
    return(
        <div className='userlist-container'>
            {User?.map(User => (
                <div className='users' key={User.id}>
                    <p>{User.userId}</p>
                    <p>{User.title}</p>
                    <p>{User.body}</p>
                </div>
            ))}
        </div>
    )
}
export default UserList;