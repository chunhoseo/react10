
import { Outlet } from 'react-router-dom';

// nested route  
// about 안에 Outlet 을 넣어서 url 요청하면 element가 2개 가 보임
const About = () => {
    return (
        <div>
            회사소개
            {/* 부모 라우트 안에 자식 라우트의 컴포넌트가 
            표시될 위치를 정하는 컴포넌트 */}
            <Outlet></Outlet>
        </div>
    );
};

export default About;