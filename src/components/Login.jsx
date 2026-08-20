import axios from "axios";
import { use, useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { loginSuccess } from "../store";

const AUTH_API_URL = 'http://localhost:8080/api/v1/auth';

const Login = () => {
    let [errorMessage, setErrorMessage] = useState('');
    let [loginId, setLoginId] = useState('');
    let [password, setPassword] = useState('');
    const dispatch = useDispatch();

    const navigate = useNavigate();


    const handleLogin = async (e) => {
        e.preventDefault();
        console.log(e);
        setErrorMessage('');
        if (!loginId.trim() || !password.trim()) {
            setErrorMessage('아이디와 비밀번호를 입력하세요');
            return;
        }
        try {
            const response = await axios.post(`${AUTH_API_URL}/login`, { loginId, password });

            console.log(response);
            dispatch(loginSuccess(response.data))

            if (response.data.role === 'ADMIN') {
                navigate("/admin");

            } else {
                navigate("/");
            }
        }catch(error){
            console.log(error);
            if(error.response.status === 401){
                setErrorMessage("아이디 또는 비밀번호가 올바르지 않습니다")
            }else{
                setErrorMessage("로그인중 오류 발생")

            }
        }
    }
    return (
        <div className="login-page">
            <div className="login-box">
                <h2>로그인</h2>
                <p className="login-guide">
                    회원아이디와 비밀번호를 입력하세요</p>
                {errorMessage && <Alert>{errorMessage}</Alert>}
                <Form onSubmit={handleLogin}>
                    <Form.Group className="mb-3" controlId="loginId">
                        <Form.Label>아이디 </Form.Label>
                        <Form.Control type="text" value={loginId}
                            placeholder="아이디입력" autoComplete="username"
                            onChange={e => setLoginId(e.target.value)} />

                    </Form.Group>
                    <Form.Group className="mb-4" controlId="password">
                        <Form.Label>비밀번호</Form.Label>
                        <Form.Control type="password" value={password}
                            placeholder="비밀번호입력" autoComplete="current_password"
                            onChange={e => setPassword(e.target.value)} />

                    </Form.Group>
                    <Button type="submit" variant="outline-success">로그인</Button>
                    <Button variant="outline-primary">회원가입</Button>

                </Form>

            </div>
        </div>
    );
}

export default Login;