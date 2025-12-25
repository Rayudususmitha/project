import { useNavigate} from 'react-router-dom';
import Addnew from './Addnew'; 
import { FaUser,FaUsers } from 'react-icons/fa';
function Dashboard(){
  const navigate = useNavigate();

  const goAdd = () => navigate("/addnew");
  const goList = () => navigate("/list");

  
return(
    
<>

<div className='dashboard-bg'>

<div className='box'>
  <h1>Visitors Management System</h1>
  

</div>
<div>
    <button onClick={goAdd} className='b11' style={{ padding: '10px 20px', fontSize: '16px' }}><FaUser size={70} style={{ marginRight: '8px' }} />
    Add New Visitor</button>
    <button onClick={goList} className='b22' style={{
            padding: '10px 20px',
            fontSize: '16px'
          
            
          }}><FaUsers size={70} style={{ marginRight: '8px' }} />Visitor List</button>

</div>
</div>
</>
)
}
export default Dashboard;