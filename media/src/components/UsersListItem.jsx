import { GoTrash } from 'react-icons/go'
import Button from './Button';
import { removeUser } from '../removeUser';
import { useThunk } from '../hooks/use-thunk';
import ExpandablePanel from './ExpandablePanel';
import AlbumsList from './AlbumsList';

function UserListItem({ user }) {
    const [doRemoveUser, isLoading, error] = useThunk(removeUser);

    const handleClick = () => {
        doRemoveUser(user);
    };

    const header = <>
    <Button className='mr-3' loading={isLoading}  onClick={handleClick} >
         <GoTrash />
        </Button>
          { error && <div>Error deleting user.</div> }
        {user.name} 
    </>

    return(
        <div>
        <ExpandablePanel header={header}>
            <AlbumsList  user={user} />
        </ExpandablePanel>
        </div>
        );

}
export default UserListItem