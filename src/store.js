import { configureStore, createSlice } from "@reduxjs/toolkit";

//여러 컴포넌트가 공유하는 데이터를 중앙(store)에 저장 
// 일정한 규칙에 따라 변경하도록하는 상태관리도구 

// user 라는 이름의 상태 만들기

// let [user, setUser] = useState({name:"홍길동", age: 20});
let user = createSlice({
    name: 'user',
    // 처음 상태 값
    initialState: { loginId: null, name: null, role: null, isLogin: null },
    reducers: {
        loginSuccess(state, action) {
            state.loginId = action.payload.loginId;
            state.name = action.payload.name;
            state.role = action.payload.role;
            state.isLogin = true;
        },
        logoutSuccess(state){
            state.loginId = null;
            state.name = null;
            state.role = null;
            state.isLogin = false;

        }
    }
});

//위에서 만든 함수를 밖에서 쓸수 있도록 내보내기
export let { loginSuccess, logoutSuccess } = user.actions;

// cart 라는 이름의 상태만들기 (장바구니)
// createSlice() : Redux Toolkit 
//     ==> Redux 의 상태(state), 상태변경함수(reducer) 
//          , 액션(action)  한번에 만들어주는함수

let cart = createSlice({
    name: 'cart',
    initialState: [
        { id: 1, imgUrl: 'fruit1.jpg', name: '수박', count: 2 },
        { id: 2, imgUrl: 'fruit2.jpg', name: '참외', count: 1 },
        { id: 3, imgUrl: 'fruit3.jpg', name: '사과', count: 1 },
    ],
    reducers: {
        //상품 1개 늘리기
        addCount(state, action) {
            console.log(action);
            let num = state.findIndex((a) => {
                return a.id === action.payload;
            })
            console.log(num);
            console.log("내가 선택한 상품 : " + action.payload);
            console.log("내가 선택한 상품 ID: " + state[num].id);
            console.log("내가 선택한 상품 갯수: " + state[num].count);
            state[num].count++;
        },
        // 상품 1개 감소시키기 
        decreaseCount(state, action) {
            let num = state.findIndex((a) => {
                return a.id === action.payload;
            })
            if (state[num].count > 1) {
                state[num].count--;
            } else {
                alert("상품이 더 이상 없습니다.");
            }
        },
        // 장바구니에서 상품 삭제하기 
        deleteItem(state, action) {
            let num = state.findIndex((a) => {
                return a.id === action.payload;
            })
            state.splice(num, 1);
        },
        // 장바구니에 상품 추가 , 이미 있으면 +1, 없으면 새로 추가 
        addItem(state, action) {
            // 상품번호가 아니라 상품  
            console.log(action);
            // { id : 6, name: "오렌지", count: 1}
            let num =
                state.findIndex((a) => a.id === action.payload.id);
            // 배열에 현재 객체가 없으면 -1 있으면 그 배열의 위치(index) 반환 

            console.log(num);
            if (num !== -1) {
                state[num].count++;
            } else {
                state.push(action.payload);
            }

        }
    }
});
export let { addCount, decreaseCount, deleteItem, addItem } = cart.actions;
// 실제로 Redux 에 등록해주는 부분
export default configureStore({
    reducer: {
        user: user.reducer,
        cart: cart.reducer
    }
});
// createSlice : 상태랑 관련함수를 한번에 만들기
// reducers : 상태를 바꿔줄 함수들
// action.payload : 함수에 보낼 값
// configureStore : 만든 상태들을 Redux에 등록하는 역할 