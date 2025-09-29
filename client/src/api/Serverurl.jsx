import axios from "axios";

const Serverurl = axios.create({
    baseURL:"http://localhost:7080/api/ff/user/"
});

export default Serverurl;