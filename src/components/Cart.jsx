import { Button, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { addCount, decreaseCount, deleteItem } from "../store";
import axios from "axios";

const Cart = () => {

    // Redux 에서 전체 state 를 구조분해할당으로 가져옴
    const { user: {name, age}, cart} = useSelector((state) => state);
//  const { user: {name, age}, cart} =  state;
//  const { user: {name, age}, cart} =  {user, cart};
//  const { user: {name, age}, cart} =  {{name, age}, cart};
//  name, age, cart 3개의 변수를 사용 

    const API_URL =  'http://localhost:8080/api/v1/orders';


      const newCart = cart.map((item) => {
            return { "productName" : item.name, "quantity": item.count , 
                "total": 0, "price": 0
            }
            })
        console.log(newCart);

    const saveNewData =  async () => {

        console.log(cart);
      //  const response = await fetch(API_URL, {method: "POST", headers: {
      //      'Content-Type':'application/json'
      //    },
      //    body: JSON.stringify(newCart)
     //   })

        const response = await axios.post(API_URL, newCart);

        console.log(response);
        
    }



    // 디자인을 위한 객체 
    let textverticalAlign = {
        verticalAlign: "middle", 
        textAlign: "center"
    }

    let smallProductStyle = {
        border : "1px solid #ddd",
        width : "100px",
        height : "80px",
        cursor: "pointer"
    }
    // store 에 요청용함수
    let dispatch = useDispatch();

    // let name = "홍길동"; 
    // let age = 20;
    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-sm-12" style={{textAlign: "center"}}>
                        {/* 사용자 이름과 나이를 보여주기 */}
                        <h5 style={{padding: "50px"}}>
                             {/* {name}, {age} 의 장바구니 */}
                             {name} 의 장바구니
                        </h5>

                        <Table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>상품이미지</th>
                                    <th>상품명</th>
                                    <th>수량</th>
                                    <th>변경</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* 장바구니에 있는 상품 목록 출력 */}
                                {
                                    cart.map(({id, imgUrl, name, count}, idx) => (
                                        <tr key={idx}>
                                            <td style={textverticalAlign}>{id}</td>
                                            <td><img style={smallProductStyle} src={`img/${imgUrl}`} alt={name} /></td>
                                            <td style={textverticalAlign}>{name}</td>
                                            <td style={textverticalAlign}>{count}</td>
                                            <td>
                                                <Button onClick={()=>{dispatch(addCount(id))}} variant="outline-success" style={{marginRight: "10px"}}>+</Button>
                                                <Button onClick={()=>{dispatch(decreaseCount(id))}} variant="outline-warning" style={{marginRight: "10px"}}>-</Button>
                                                <Button onClick={()=> {dispatch(deleteItem(id))}} variant="outline-danger">상품삭제</Button>
                                            </td>
                                        </tr>
                                    ))
                                }
                                <tr>
                                    <td colSpan={5}>
                                        <Button onClick={saveNewData} variant="outline-primary">주문하기</Button>
                                    </td>
                                </tr>
                            </tbody>
                        </Table>

                    </div>
                </div>
            </div>
        </>
    );
};

export default Cart;