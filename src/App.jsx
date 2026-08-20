import { useEffect, useState } from 'react'
import './App.css'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'

import data from './db/fruits'
import data2 from './db/veggie'

import Product from './components/Product';
import { Link, Route, Routes, useNavigate } from 'react-router-dom';
import Detail from './components/Detail';
import About from './components/About';
import Location from './components/Location';
import Member from './components/Member';
import Title from './components/Title';
import Title2 from './components/Title2';
import ComVeggie from './components/ComVeggie'
import Footer from './components/Footer'
import axios from 'axios'
import Cart from './components/Cart'
import Login from './components/Login'
import { useSelector } from 'react-redux'

// React Router Dom  : React 애플리케이션에서 URL 에
//  따라 화면을 바꿔 주는 라이브러리 


// Routing  : 사용자가 요청한 URL 경로에 따라
//  알맞은 페이지나 컴포넌트를 보여주는 기능 

function App() {

  let [fruitList, setFruitList] = useState([]);
  let [veggie, setVeggie] = useState(data2);
  let [count, setCount] = useState(1);

  const API_URL = 'http://localhost:8080/api/v1/fruits';

  // let user = { id: 'test', name: '홍길동', isLogin: false, role: 'user' }
  let user = useSelector((state) => state.user);
  console.log("store: ", user);

  const loadProduct = async () => {
    //      const response =   await fetch(API_URL);
    //      const data  = await response.json(); 
    let data = [];
    try {
      const response = await axios.get(API_URL);
      // console.log(response);
      data = response.data;
    } catch (error) {
      console.error(error, "에러 발생");
    }
    setFruitList(data);
    //첫페이지 로그인시 로그인 되었는지 확인



  }


  // http://localhost:8080/api/v1/fruits : GET 

  useEffect(() => {
    // 첫번째 로딩시에 db에 상품전체조회를 수행  
    // 얻어온 데이터로 fruitList 에 초기값으로 지정 
    loadProduct();
  }, []);  //빈배열  : 초기에 1번만 
  // 매개변수없음 :  매번실행 
  // [변수] : 변수가 변경될때마다 





  let navigate = useNavigate();

  const sortByName = () => {
    let sortedFruitList =
      [...fruitList].sort((a, b) => (a.title > b.title ? 1 : -1));
    // 양수 : a 를 b보다 앞에 배치 
    // 음수 : b를 a보다 앞에 배치 
    // 0   : 두 값의 순서를 유지
    setFruitList(sortedFruitList);
    console.log(sortedFruitList);
  }
  //오름차순
  const sortByPriceLowToHigh = () => {
    let sortedFruitList = [...fruitList].sort((a, b) => a.price - b.price);
    console.log(sortedFruitList)
    setFruitList(sortedFruitList);
  }
  // 내림차순
  const sortByPriceHighToLow = () => {
    let sortedFruitList = [...fruitList].sort((a, b) => b.price - a.price);
    setFruitList(sortedFruitList);
  }

  const handleMoreVeggie = () => {
    if (count == 1) {
      // github에서 veggie2.json 를 가져와서 
      axios.get('https://raw.githubusercontent.com/samplegit/react_data/refs/heads/main/veggie2.json')
        .then((result) => {
          console.log(result);
          let newVeggieList = [...veggie, ...result.data];
          setVeggie(newVeggieList);
          setCount(count + 1); // count<==2 
        })
      // 화면에 반영 
    } else if (count == 2) {
      axios.get('https://raw.githubusercontent.com/samplegit/react_data/refs/heads/main/veggie3.json')
        .then((result) => {
          console.log(result);
          let newVeggieList = [...veggie, ...result.data];
          setVeggie(newVeggieList);
          setCount(count + 1); // count<==2 
        })
    }

    if (count === 3) {
      alert("더 이상 상품이 없습니다");
    }
  }

  return (
    <>
      <div className="App">
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand onClick={() => { navigate('/') }}>과일농장</Navbar.Brand>
            <Nav className='me-auto'>
              <Nav.Link onClick={() => { navigate("/") }}>홈으로</Nav.Link>
              <Nav.Link onClick={() => { navigate("/detail/1") }}>상세페이지</Nav.Link>
              <Nav.Link onClick={() => { navigate("/cart") }}>장바구니</Nav.Link>
              <Nav.Link onClick={() => { navigate("/about") }}>회사소개</Nav.Link>
              {user.role === 'ADMIN' && (
                <Nav.Link onClick={() => { navigate("/admin") }}>관리자</Nav.Link>
              )}
            </Nav>
            <Nav className='align-items-log-center'>
              {user.isLogin ? (
                <>
                  <Navbar.Text className='me-3'>
                    {user.name}님 ({user.role === 'ADMIN' ? '관리자' : '일반사용자'})
                  </Navbar.Text>
                  <Button variant='outline-light'>로그아웃</Button>

                </>
              ) : (
                <Nav.Link onClick={() => navigate("/login")}>로그인</Nav.Link>
              )}



            </Nav>
            {/* 
              <Nav.Link onClick={()=>{navigate(1)}}>앞으로</Nav.Link>
              <Nav.Link onClick={()=>{navigate(-1)}}>뒤로</Nav.Link> 
              */}


          </Container>
        </Navbar>

        {/* 
        <Link to={"/"}>홈</Link><br /><br />
        <Link to={"/detail"}>상세페이지</Link>
         */}


        <Routes>
          <Route path="/" element={<div>
            <div className='slider'></div>
            <Title></Title>


            <div className='container' style={{ textAlign: "center" }}>
              {/* col : 컬럼 , md : 화면너비가 768x이상, 4 : 12칸중4칸 */}
              {/* 1행당 12칸을 기준 */}
              <div className='row'>
                <div>
                  <Button variant="outline-primary" onClick={sortByName}>이름순 정렬</Button> {"  "}
                  <Button variant="outline-secondary" onClick={sortByPriceLowToHigh}>낮은 가격순 정렬</Button> {"   "}
                  <Button variant="outline-success" onClick={sortByPriceHighToLow}>높은 가격순 정렬</Button>{"   "}
                </div>

                {/* <Product fruit={fruitList[0]} ></Product> */}

                {
                  fruitList.map((item, idx) => {
                    return <Product fruit={item} key={item.id}></Product>
                  })
                }
              </div>
              <div className='container'>
                <div className="row">
                  <div style={{ textAlign: "center" }}>
                    <Title2></Title2>
                    <Button variant="outline-success" count={count}
                      onClick={handleMoreVeggie}>+ 3개 상품 더 보기</Button>
                  </div>
                </div>
              </div>
              <div className='container' style={{ marinTop: "30px" }}>
                <div className="row">
                  {
                    veggie.map((item, idx) => {
                      return <ComVeggie veggie={item} key={item.id}></ComVeggie>
                    })
                  }
                </div>
              </div>
            </div>
          </div>} />
          <Route path="detail/:paramId" element={<Detail fruit={fruitList} />} />
          <Route path='/cart' element={<Cart />} />
          <Route path="/about" element={<About />}>
            <Route path="location" element={<Location />} />
            <Route path="member" element={<Member />} />
          </Route>
          <Route path='/login' element={<Login />}></Route>
          <Route path="*" element={<div> 404 없는 페이지입니다 </div>} />
        </Routes>
        <Footer></Footer>
      </div >
    </>
  );
}

export default App
