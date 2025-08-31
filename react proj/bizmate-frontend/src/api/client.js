import axios from "axios";

const client = axios.create({
  baseURL: "https://biz.bizmate.one",
  headers: {
    "Content-Type": "application/json",
  },
});

export default client;
