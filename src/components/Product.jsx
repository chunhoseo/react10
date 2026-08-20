
import { Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Product = (props) => {
    //console.log(props.fruit); 
    const { id, title, price, imgUrl, content} = props.fruit;
    // console.log("product : id : " + id)
    let navigate = useNavigate();
    return (
        <div className='col-md-4' style={{marginTop:"50px"}}  >
            <Nav.Link  className="c1" onClick={()=>{navigate("/detail/"+(id))}} >
                <img src={imgUrl}  width="80%" alt="" />
                <h5 style={{marginTop: "10px"}}>{title}</h5>
                <p>{content}</p>
                <span>{price}</span>
            </Nav.Link>

        </div>
    );
};

export default Product;