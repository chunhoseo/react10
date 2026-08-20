
import { useState } from 'react';
import { Button, Nav } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { addItem } from '../store';
// http://localhost:5173/detail/3
//                              상품ID 



const Detail = (props) => {
    let {paramId} = useParams();

//    let {id, title, content, price, imgUrl} = props.fruit[paramId];
     let item = props.fruit.find(f => f.id === parseInt(paramId));

    const { id, imgUrl, title, content, price } = item;
//    console.log("item : " , item);

    // 탭메뉴를 추가 
    let [tap, setTap] = useState(0); 

    // dispatch 정의 추가 
    let dispatch = useDispatch();

    return (
        <div className='container'>
            <div className='row'>
                <div className='col-md-6'>
                    <img src={imgUrl} alt={title} />
                </div>
                <div className='col-md-6'>
                    <h4 className='pt-5'>{title}</h4>
                    <p>{content}</p>
                    <p>{price}원</p>
                    <button onClick={()=>{
                        dispatch(addItem({
                            id: id, 
                            imgUrl: imgUrl,
                            name: title,
                            count: 1
                        }))
                    }}  className='btn btn-danger'>주문하기</button>

                    <Link to="/cart">
                    <Button variant="outline-success">주문상품 확인</Button>
                    </Link>


                </div>
            </div>
            <Nav variant='tabs' defaultActiveKey="link0">
                <Nav.Item>
                    <Nav.Link onClick={()=>setTap(0)}>버튼0</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link onClick={()=>setTap(1)}>버튼1</Nav.Link>
                </Nav.Item>
                 <Nav.Item>
                    <Nav.Link onClick={()=>setTap(2)}>버튼2</Nav.Link>
                </Nav.Item>
            </Nav>
            <TabContent tap={tap}></TabContent>
        </div>
    );
};
function TabContent({tap}){
    return [<div>내용0</div>, <div>내용1</div>,<div>내용2</div>][tap];
}


export default Detail;