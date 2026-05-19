//김민준 작성
var express = require("express");
var bodyParser = require("body-parser")
var app = express();
app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());


let messages = []; //입력받은 메시지들을 받아둘 배열 선언
let messageId = 1; //본래 Id 값이 현재 출력되어있는 마지막Id와 다를 시에 메시지갱신을 구현하려고 했으나 실패(dummy data임)

//messages 변수 json형식으로 html로 보내기
app.get("/messages",function(request,response){
    response.type("application/json");
    response.send(messages);
});

//html에서 받아온 데이터를 message에 넣어놓기
app.post("/messages",function(request,response){
    let { user, text }= request.body; //json형식으로 받아온 user와 body 받기
    text;
    const msg = {
    id: messageId++,//마찬가지로 쓰이지 않는 더미데이터
    user,
    text,
    time: new Date().getHours() +":" +new Date().getMinutes()//현재 시간 받아온 다음 저장
    };

    messages.push(msg); //배열 안에 여러 정보를 저장해놓은 msg를 넣어놓는다
    response.status(201).json({ result: "ok" }); //201 신호가 오면 문제없음
});


app.listen(52273,function(){
    console.log("http://127.0.0.1:52273/Login.html")
});